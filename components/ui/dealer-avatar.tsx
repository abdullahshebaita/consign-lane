import type { Dealer } from '@/lib/types'

const DEALER_AVATAR_COLORS = [
  { bg: '#FEF3C7', fg: '#92400E' },
  { bg: '#DBEAFE', fg: '#1E40AF' },
  { bg: '#FCE7F3', fg: '#9D174D' },
  { bg: '#EDE9FE', fg: '#5B21B6' },
  { bg: '#D1FAE5', fg: '#065F46' },
  { bg: '#FFE4E6', fg: '#9F1239' },
  { bg: '#F3E8FF', fg: '#6B21A8' },
  { bg: '#CCFBF1', fg: '#0F766E' },
  { bg: '#FFEDD5', fg: '#9A3412' },
  { bg: '#F1F5F9', fg: '#475569' },
]

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/)
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

interface DealerAvatarProps {
  dealer?: Dealer
  anonymous?: boolean
  size?: number
}

export function DealerAvatar({ dealer, anonymous, size = 28 }: DealerAvatarProps) {
  const base: React.CSSProperties = {
    width: size,
    height: size,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    fontWeight: 500,
    fontSize: Math.floor(size * 0.36),
  }

  if (anonymous || !dealer) {
    return (
      <div style={{ ...base, background: 'var(--bg-soft)', color: 'var(--text-secondary)' }}>
        —
      </div>
    )
  }

  const idx = Math.min(dealer.avatarColorIndex ?? 9, DEALER_AVATAR_COLORS.length - 1)
  const { bg, fg } = DEALER_AVATAR_COLORS[idx]

  return (
    <div style={{ ...base, background: bg, color: fg }}>
      {getInitials(dealer.name)}
    </div>
  )
}
