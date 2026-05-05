import { cn } from '@/lib/utils'

type ValueTone = 'success' | 'danger' | 'warning'

const TONE_COLOR: Record<ValueTone, string> = {
  success: 'var(--success)',
  danger:  'var(--danger)',
  warning: 'var(--warning)',
}

interface DataRowProps {
  label: string
  value: string
  valueTone?: ValueTone
  valueWeight?: 'medium'
  noBorder?: boolean
}

export function DataRow({ label, value, valueTone, valueWeight, noBorder }: DataRowProps) {
  return (
    <div
      className={cn('flex items-center justify-between', !noBorder && 'border-b')}
      style={{
        padding: '10px 0',
        borderColor: 'var(--border-divider)',
        borderBottomWidth: noBorder ? 0 : '0.5px',
      }}
    >
      <span className="text-body text-ink-secondary">{label}</span>
      <span
        className={cn('text-body numeric', valueWeight === 'medium' && 'font-medium')}
        style={{ color: valueTone ? TONE_COLOR[valueTone] : 'var(--text-primary)' }}
      >
        {value}
      </span>
    </div>
  )
}
