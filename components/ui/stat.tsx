import { cn } from '@/lib/utils'
import { Eyebrow } from './eyebrow'

type StatSize = 'sm' | 'md' | 'lg'

const SIZE_CLASS: Record<StatSize, string> = {
  sm: 'text-stat-sm',
  md: 'text-stat',
  lg: 'text-stat-lg',
}

interface StatProps {
  label: string
  value: string
  hint?: string
  size?: StatSize
  empty?: boolean
  className?: string
}

export function Stat({ label, value, hint, size = 'md', empty, className }: StatProps) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <Eyebrow>{label}</Eyebrow>
      <div
        className={cn(
          'numeric font-medium',
          SIZE_CLASS[size],
          empty ? 'text-ink-muted' : 'text-ink'
        )}
      >
        {value}
      </div>
      {hint && <p className="text-caption text-ink-tertiary">{hint}</p>}
    </div>
  )
}
