import { cn } from '@/lib/utils'
import type { VehicleStatus } from '@/lib/types'

export type PillTone = 'brand' | 'success' | 'warning' | 'danger' | 'neutral'

const TONE_STYLE: Record<PillTone, React.CSSProperties> = {
  brand:   { background: 'var(--brand-tint)',    color: 'var(--brand-dark)' },
  success: { background: 'var(--success-tint)',  color: 'var(--success)' },
  warning: { background: 'var(--warning-tint)',  color: 'var(--warning)' },
  danger:  { background: 'var(--danger-tint)',   color: 'var(--danger)' },
  neutral: { background: 'var(--bg-soft)',       color: 'var(--text-secondary)' },
}

const DOT_COLOR: Record<PillTone, string> = {
  brand:   'var(--brand)',
  success: 'var(--success)',
  warning: 'var(--warning)',
  danger:  'var(--danger)',
  neutral: 'var(--text-tertiary)',
}

interface StatusPillProps {
  tone: PillTone
  dot?: boolean
  children: React.ReactNode
  className?: string
}

export function StatusPill({ tone, dot, children, className }: StatusPillProps) {
  return (
    <span
      className={cn('inline-flex items-center gap-1.5 text-micro font-medium rounded-pill', className)}
      style={{ padding: '4px 10px', ...TONE_STYLE[tone] }}
    >
      {dot && (
        <span
          className="inline-block rounded-full shrink-0"
          style={{ width: 5, height: 5, background: DOT_COLOR[tone] }}
        />
      )}
      {children}
    </span>
  )
}

// ─── Vehicle status pill ──────────────────────────────────────────────────────

const STATUS_TONE: Record<VehicleStatus, PillTone> = {
  draft:        'neutral',
  auction_live: 'brand',
  auction_won:  'brand',
  in_transit:   'neutral',
  on_lot:       'success',
  sold:         'success',
  paid:         'success',
  returned:     'neutral',
  recalled:     'danger',
}

const STATUS_LABEL: Record<VehicleStatus, string> = {
  draft:        'Draft',
  auction_live: 'Live auction',
  auction_won:  'Auction won',
  in_transit:   'In transit',
  on_lot:       'On lot',
  sold:         'Sold',
  paid:         'Paid',
  returned:     'Returned',
  recalled:     'Recalled',
}

export function VehicleStatusPill({ status }: { status: VehicleStatus }) {
  return (
    <StatusPill tone={STATUS_TONE[status]}>
      {STATUS_LABEL[status]}
    </StatusPill>
  )
}
