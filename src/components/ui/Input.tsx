import { useId, useState, type InputHTMLAttributes } from 'react'
import { Eye, EyeOff, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> {
  label: string
  error?: string | null
  hint?: string
  icon?: LucideIcon
  labelAction?: React.ReactNode
}

export function Input({
  label,
  error,
  hint,
  icon: Icon,
  labelAction,
  className,
  type = 'text',
  ...rest
}: InputProps) {
  const id = useId()
  const errorId = `${id}-error`
  const hintId = `${id}-hint`
  const [revealed, setRevealed] = useState(false)
  const isPassword = type === 'password'
  const inputType = isPassword && revealed ? 'text' : type
  const describedBy = [error ? errorId : null, hint ? hintId : null].filter(Boolean).join(' ') || undefined

  return (
    <div className="w-full">
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium text-brown">
          {label}
        </label>
        {labelAction}
      </div>

      <div className="relative">
        {Icon ? (
          <Icon
            aria-hidden
            className="pointer-events-none absolute top-1/2 h-[1.05rem] w-[1.05rem] -translate-y-1/2 text-brown/40 end-4"
            strokeWidth={1.5}
          />
        ) : null}

        <input
          id={id}
          type={inputType}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn(
            'field-control',
            Icon && 'pe-11',
            isPassword && 'pe-12',
            isPassword && Icon && 'pe-12',
            className,
          )}
          {...rest}
        />

        {isPassword ? (
          <button
            type="button"
            onClick={() => setRevealed((value) => !value)}
            className="absolute top-1/2 -translate-y-1/2 rounded-full p-2 text-brown/50 transition-colors hover:text-brown end-2"
            aria-label={revealed ? 'پنهان کردن رمز عبور' : 'نمایش رمز عبور'}
            aria-pressed={revealed}
            tabIndex={0}
          >
            {revealed ? <EyeOff className="h-[1.05rem] w-[1.05rem]" strokeWidth={1.5} /> : <Eye className="h-[1.05rem] w-[1.05rem]" strokeWidth={1.5} />}
          </button>
        ) : null}
      </div>

      {hint && !error ? (
        <p id={hintId} className="mt-2 text-xs leading-relaxed text-brown/55">
          {hint}
        </p>
      ) : null}

      {error ? (
        <p id={errorId} role="alert" className="mt-2 flex items-start gap-1.5 text-xs font-medium text-rose">
          <span aria-hidden className="mt-1 inline-block h-1 w-1 shrink-0 rounded-full bg-rose" />
          {error}
        </p>
      ) : null}
    </div>
  )
}
