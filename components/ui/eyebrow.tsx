import { cn } from '@/lib/utils'

interface EyebrowProps {
  children: React.ReactNode
  className?: string
}

export function Eyebrow({ children, className }: EyebrowProps) {
  return (
    <p className={cn('text-micro text-ink-tertiary uppercase font-medium tracking-[0.05em]', className)}>
      {children}
    </p>
  )
}
