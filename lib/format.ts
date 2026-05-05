export function usd(value: number, compact = false): string {
  if (compact) {
    if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(1)}M`
    if (value >= 1_000) return `$${(value / 1_000).toFixed(0)}K`
  }
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value)
}

export function num(value: number): string {
  return new Intl.NumberFormat('en-US').format(value)
}

export function pct(value: number): string {
  return `${(value * 100).toFixed(0)}%`
}

export function relativeTime(isoString: string): string {
  const diff = new Date(isoString).getTime() - Date.now()
  const abs = Math.abs(diff)
  const hrs = Math.floor(abs / 3600000)
  const mins = Math.floor((abs % 3600000) / 60000)
  if (diff < 0) return 'Ended'
  if (hrs > 0) return `${hrs}h ${mins}m remaining`
  return `${mins}m remaining`
}

export function monthlyCarry(bidAmount: number): number {
  return Math.round(bidAmount * 0.0175)
}

export function timeAgo(isoString: string): string {
  const diff = Date.now() - new Date(isoString).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  const days = Math.floor(hrs / 24)
  return `${days}d ago`
}
