import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { fetchProducts } from '@/features/shop/productRepository'
import { useAuth } from '@/features/auth/AuthProvider'
import { toPersianDigits } from '@/lib/utils'
import {
  deleteCartLine,
  fetchServerCart,
  mergeGuestCart,
  upsertCartLine,
  MAX_CART_QUANTITY,
} from './cartRepository'
import type { CartLine, Product } from '@/types'

const STORAGE_KEY = 'lumie-cart-v1'

const CART_SYNC_ERROR =
  'به‌روزرسانی سبد خرید روی حساب شما انجام نشد. اتصال اینترنت را بررسی کنید و دوباره تلاش کنید.'

export interface CartItem extends CartLine {
  product: Product
  lineTotal: number
}

interface CartContextValue {
  items: CartItem[]
  count: number
  subtotal: number
  isOpen: boolean
  syncing: boolean
  serverBacked: boolean
  notice: string | null
  openCart: () => void
  closeCart: () => void
  dismissNotice: () => void
  addItem: (productId: string, quantity?: number) => Promise<void>
  setQuantity: (productId: string, quantity: number) => Promise<void>
  removeItem: (productId: string) => Promise<void>
  clearCart: () => Promise<void>
  refreshCart: () => Promise<void>
}

const CartContext = createContext<CartContextValue | null>(null)

function readStoredLines(): CartLine[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as unknown
    if (!Array.isArray(parsed)) return []
    return parsed
      .filter((line): line is CartLine => Boolean(line) && typeof (line as CartLine).productId === 'string')
      .map((line) => ({
        productId: line.productId,
        quantity: Math.min(MAX_CART_QUANTITY, Math.max(1, Math.round(Number(line.quantity) || 1))),
      }))
  } catch {
    return []
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth()
  const userId = user?.id ?? null

  const [lines, setLines] = useState<CartLine[]>(() => readStoredLines())
  const [catalogue, setCatalogue] = useState<Product[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [notice, setNotice] = useState<string | null>(null)
  const [syncing, setSyncing] = useState(false)

  const linesRef = useRef<CartLine[]>(lines)
  const catalogueRef = useRef<Product[]>([])

  useEffect(() => {
    linesRef.current = lines
  }, [lines])

  useEffect(() => {
    catalogueRef.current = catalogue
  }, [catalogue])

  useEffect(() => {
    let active = true
    fetchProducts({ perPage: 100 }).then((page) => {
      if (active) setCatalogue(page.items)
    })
    return () => {
      active = false
    }
  }, [])

  // Signed-in users read their cart from Supabase; guests keep the local one.
  useEffect(() => {
    if (!userId) {
      setLines(readStoredLines())
      setSyncing(false)
      return
    }

    let cancelled = false
    const guestLines = readStoredLines()
    setSyncing(true)

    fetchServerCart(userId)
      .then(async (serverLines) => {
        let next = serverLines
        if (guestLines.length) {
          const stockById = new Map(catalogueRef.current.map((product) => [product.id, product.stock]))
          next = await mergeGuestCart(userId, serverLines, guestLines, stockById)
          window.localStorage.removeItem(STORAGE_KEY)
        }
        if (!cancelled) setLines(next)
      })
      .catch(() => {
        if (cancelled) return
        setLines(guestLines)
        setNotice(CART_SYNC_ERROR)
      })
      .finally(() => {
        if (!cancelled) setSyncing(false)
      })

    return () => {
      cancelled = true
    }
  }, [userId])

  // Guests keep their cart in the browser; signed-in carts live in Supabase.
  useEffect(() => {
    if (userId) return
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines))
    } catch {
      /* storage may be unavailable in private mode — the cart still works for the session */
    }
  }, [lines, userId])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const productsById = useMemo(() => new Map(catalogue.map((product) => [product.id, product])), [catalogue])

  const items = useMemo<CartItem[]>(
    () =>
      lines.flatMap((line) => {
        const product = productsById.get(line.productId)
        if (!product) return []
        return [{ ...line, product, lineTotal: product.price * line.quantity }]
      }),
    [lines, productsById],
  )

  const commit = useCallback(
    async (next: CartLine[]) => {
      const previous = linesRef.current
      setLines(next)
      if (!userId) return

      try {
        const nextById = new Map(next.map((line) => [line.productId, line.quantity]))
        for (const line of previous) {
          if (!nextById.has(line.productId)) await deleteCartLine(userId, line.productId)
        }
        for (const line of next) {
          const unchanged =
            previous.find((item) => item.productId === line.productId)?.quantity === line.quantity
          if (unchanged) continue
          await upsertCartLine(userId, line.productId, line.quantity)
        }
      } catch {
        setLines(previous)
        setNotice(CART_SYNC_ERROR)
      }
    },
    [userId],
  )

  const addItem = useCallback(
    async (productId: string, quantity = 1) => {
      const product = productsById.get(productId)
      if (!product) return

      if (product.stock <= 0) {
        setNotice(`${product.name} در حال حاضر موجود نیست.`)
        return
      }

      const existing = linesRef.current.find((line) => line.productId === productId)
      const current = existing?.quantity ?? 0
      const target = Math.min(current + quantity, MAX_CART_QUANTITY, product.stock)

      if (target <= current) {
        setNotice(`فقط ${toPersianDigits(product.stock)} عدد از ${product.name} در انبار موجود است.`)
        return
      }

      if (target < current + quantity) {
        setNotice(`حداکثر ${toPersianDigits(target)} عدد از ${product.name} قابل سفارش است.`)
      }

      const next = existing
        ? linesRef.current.map((line) =>
            line.productId === productId ? { ...line, quantity: target } : line,
          )
        : [...linesRef.current, { productId, quantity: target }]

      await commit(next)
      setIsOpen(true)
    },
    [commit, productsById],
  )

  const setQuantity = useCallback(
    async (productId: string, quantity: number) => {
      if (quantity <= 0) {
        await commit(linesRef.current.filter((line) => line.productId !== productId))
        return
      }

      const product = productsById.get(productId)
      const capped = Math.min(quantity, MAX_CART_QUANTITY, product?.stock ?? MAX_CART_QUANTITY)

      if (product && quantity > product.stock) {
        setNotice(`فقط ${toPersianDigits(product.stock)} عدد از ${product.name} در انبار موجود است.`)
      }

      await commit(
        linesRef.current.map((line) =>
          line.productId === productId ? { ...line, quantity: capped } : line,
        ),
      )
    },
    [commit, productsById],
  )

  const removeItem = useCallback(
    async (productId: string) => {
      await commit(linesRef.current.filter((line) => line.productId !== productId))
    },
    [commit],
  )

  const clearCart = useCallback(async () => {
    await commit([])
  }, [commit])

  const refreshCart = useCallback(async () => {
    if (!userId) {
      setLines(readStoredLines())
      return
    }
    try {
      setLines(await fetchServerCart(userId))
    } catch {
      setNotice(CART_SYNC_ERROR)
    }
  }, [userId])

  const openCart = useCallback(() => setIsOpen(true), [])
  const closeCart = useCallback(() => setIsOpen(false), [])
  const dismissNotice = useCallback(() => setNotice(null), [])

  const count = useMemo(() => items.reduce((sum, item) => sum + item.quantity, 0), [items])
  const subtotal = useMemo(() => items.reduce((sum, item) => sum + item.lineTotal, 0), [items])

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      count,
      subtotal,
      isOpen,
      syncing,
      serverBacked: Boolean(userId),
      notice,
      openCart,
      closeCart,
      dismissNotice,
      addItem,
      setQuantity,
      removeItem,
      clearCart,
      refreshCart,
    }),
    [
      items,
      count,
      subtotal,
      isOpen,
      syncing,
      notice,
      userId,
      openCart,
      closeCart,
      dismissNotice,
      addItem,
      setQuantity,
      removeItem,
      clearCart,
      refreshCart,
    ],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used inside <CartProvider>')
  return context
}

export const MAX_QUANTITY = MAX_CART_QUANTITY
