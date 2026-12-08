import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router-dom'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'gold' | 'outline' | 'ghost' | 'light' | 'dark'
type Size = 'sm' | 'md' | 'lg'

interface BaseProps {
  variant?: Variant
  size?: Size
  fullWidth?: boolean
  className?: string
  children: ReactNode
}

type ButtonAsButton = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'> & { to?: undefined; href?: undefined }
type ButtonAsRouterLink = BaseProps & Omit<LinkProps, 'className' | 'children'> & { to: string }
type ButtonAsAnchor = BaseProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'children'> & { href: string; to?: undefined }

export type ButtonProps = ButtonAsButton | ButtonAsRouterLink | ButtonAsAnchor

const base =
  'group relative inline-flex items-center justify-center gap-2.5 rounded-full font-medium transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] disabled:cursor-not-allowed disabled:opacity-55 disabled:shadow-none'

const variants: Record<Variant, string> = {
  primary:
    'bg-brown text-cream shadow-[0_10px_30px_-18px_rgba(56,41,31,0.9)] hover:bg-brown-soft hover:shadow-[0_18px_45px_-20px_rgba(56,41,31,0.85)]',
  gold: 'bg-gold-deep text-porcelain shadow-[0_10px_30px_-18px_rgba(142,111,62,0.9)] hover:bg-[#7c6136]',
  outline: 'border border-brown/25 text-brown hover:border-gold hover:bg-porcelain/70',
  ghost: 'text-brown hover:bg-brown/5',
  light: 'bg-porcelain/95 text-brown hover:bg-porcelain',
  dark: 'border border-cream/30 text-cream hover:border-gold hover:text-gold-light',
}

const sizes: Record<Size, string> = {
  sm: 'px-4 py-2 text-[0.8rem]',
  md: 'px-6 py-3 text-[0.9rem]',
  lg: 'px-8 py-4 text-[0.95rem]',
}

export function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', fullWidth, className, children } = props
  const classes = cn(base, variants[variant], sizes[size], fullWidth && 'w-full', className)

  const content = (
    <>
      <span className="relative z-10 inline-flex items-center gap-2.5">{children}</span>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: 'radial-gradient(120% 140% at 50% -20%, rgba(217,140,74,0.28), transparent 60%)' }}
      />
    </>
  )

  if ('to' in props && props.to) {
    const { to, variant: _v, size: _s, fullWidth: _f, className: _c, children: _ch, ...rest } = props as ButtonAsRouterLink
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    )
  }

  if ('href' in props && props.href) {
    const { href, variant: _v, size: _s, fullWidth: _f, className: _c, children: _ch, ...rest } = props as ButtonAsAnchor
    return (
      <a href={href} className={classes} {...rest}>
        {content}
      </a>
    )
  }

  const { variant: _v, size: _s, fullWidth: _f, className: _c, children: _ch, ...rest } = props as ButtonAsButton
  return (
    <button className={classes} {...rest}>
      {content}
    </button>
  )
}
