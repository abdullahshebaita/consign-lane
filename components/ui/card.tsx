import * as React from 'react'
import { cn } from '@/lib/utils'

type CardVariant = 'default' | 'soft' | 'dark'

interface CardProps extends React.ComponentProps<'div'> {
  variant?: CardVariant
}

const VARIANT_STYLE: Record<CardVariant, React.CSSProperties> = {
  default: {
    background: 'var(--bg-card)',
    border: '0.5px solid var(--border-card)',
  },
  soft: {
    background: 'var(--bg-soft)',
  },
  dark: {
    background: 'var(--bg-navy)',
    color: 'var(--text-on-navy)',
  },
}

export function Card({ variant = 'default', className, children, style, ...props }: CardProps) {
  return (
    <div
      className={cn('rounded-2xl p-6', className)}
      style={{ ...VARIANT_STYLE[variant], ...style }}
      {...props}
    >
      {children}
    </div>
  )
}
