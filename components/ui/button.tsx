import * as React from 'react'
import { cn } from '@/lib/utils'

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'ghost'
  | 'brand'
  | 'primary-on-dark'
  | 'secondary-on-dark'

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-navy text-white hover:bg-[#1a2942] active:scale-[0.98]',
  secondary:
    'bg-card text-ink border border-input hover:bg-soft active:scale-[0.98]',
  ghost:
    'text-ink-secondary hover:text-ink hover:bg-soft px-3 py-2',
  brand:
    'bg-brand text-white hover:bg-brand-dark active:scale-[0.98]',
  'primary-on-dark':
    'bg-white text-navy hover:bg-soft active:scale-[0.98]',
  'secondary-on-dark':
    'text-white border border-white/30 hover:bg-white/10 active:scale-[0.98]',
}

interface ButtonProps extends React.ComponentProps<'button'> {
  variant?: ButtonVariant
}

export function Button({ variant = 'primary', className, children, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center rounded-md text-body font-medium px-5 py-3 transition-all disabled:opacity-60 disabled:cursor-not-allowed',
        VARIANT_CLASSES[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}
