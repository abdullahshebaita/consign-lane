import * as React from 'react'
import { cn } from '@/lib/utils'

type SectionVariant = 'default' | 'soft' | 'dark'

interface SectionProps {
  variant?: SectionVariant
  className?: string
  children: React.ReactNode
}

export function Section({ variant, className, children }: SectionProps) {
  return (
    <section
      className={cn(
        'py-24 px-10',
        variant === 'soft' && 'bg-soft',
        variant === 'dark' && 'bg-navy',
        !variant && 'bg-card',
        className
      )}
      style={
        variant === 'soft'
          ? { borderTop: '0.5px solid var(--border-divider)' }
          : undefined
      }
    >
      <div className="max-w-[1200px] mx-auto">{children}</div>
    </section>
  )
}

interface SectionHeaderProps {
  eyebrow: string
  title: string
  className?: string
}

export function SectionHeader({ eyebrow, title, className }: SectionHeaderProps) {
  return (
    <div className={cn('text-center max-w-[720px] mx-auto mb-16', className)}>
      <p className="text-micro font-medium uppercase tracking-[0.07em] text-brand mb-3.5">
        {eyebrow}
      </p>
      <h2 className="text-h2-lg font-medium text-ink">{title}</h2>
    </div>
  )
}
