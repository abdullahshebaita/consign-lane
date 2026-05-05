import Link from 'next/link'
import { getLiveAuctions, getBidsForVehicle } from '@/lib/seed'
import { usd } from '@/lib/format'
import { colorTheme } from '@/lib/color-gradient'
import { Badge } from '@/components/ui/badge'
import { Section } from '@/components/ui/section'
import { StatusPill } from '@/components/ui/status-pill'
import { Clock, Car, ChevronRight } from 'lucide-react'

function staticTimeLeft(iso: string): { label: string; urgent: boolean } {
  const diff = new Date(iso).getTime() - Date.now()
  if (diff <= 0) return { label: 'Ended', urgent: false }
  const hrs = Math.floor(diff / 3_600_000)
  const mins = Math.floor((diff % 3_600_000) / 60_000)
  const urgent = diff < 2 * 3_600_000
  if (hrs > 0) return { label: `${hrs}h ${mins}m`, urgent }
  return { label: `${mins}m`, urgent: true }
}

export default function AuctionsPage() {
  const auctions = getLiveAuctions()

  return (
    <Section>
      <header className="mb-10 flex items-center justify-between">
        <div>
          <h1 className="text-h2 font-medium text-ink">Live auctions</h1>
          <p className="text-body text-ink-tertiary mt-1.5">
            {auctions.length} vehicles currently accepting bids
          </p>
        </div>
        <div className="flex items-center gap-1.5">
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ background: 'var(--pulse)' }}
          />
          <span className="text-caption text-ink-tertiary">Accepting bids now</span>
        </div>
      </header>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {auctions.map((v) => {
          const bids = getBidsForVehicle(v.id)
          const { label: timeLabel, urgent } = v.auctionEndsAt
            ? staticTimeLeft(v.auctionEndsAt)
            : { label: '—', urgent: false }
          const theme = colorTheme(v.exteriorColor)
          const reserveMet = (v.currentBid ?? 0) >= v.reservePrice

          return (
            <Link
              key={v.id}
              href={`/auctions/${v.id}`}
              className="group block rounded-2xl overflow-hidden transition-all hover:shadow-none"
              style={{ border: '0.5px solid var(--border-card)', background: 'var(--bg-card)' }}
            >
              {/* Color thumbnail */}
              <div className={`relative h-44 bg-gradient-to-br ${theme.bg} overflow-hidden`}>
                <div
                  className="absolute inset-0 opacity-[0.035]"
                  style={{
                    backgroundImage: 'linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)',
                    backgroundSize: '32px 32px',
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Car
                    className="h-14 w-14 opacity-10 transition-transform group-hover:scale-105 duration-300"
                    style={{ color: theme.accent }}
                  />
                </div>

                {/* Live pill + reserve badge */}
                <div className="absolute top-3 left-3 flex items-center gap-1.5">
                  <StatusPill tone="danger" dot>LIVE</StatusPill>
                  {reserveMet && (
                    <StatusPill tone="success">Reserve met</StatusPill>
                  )}
                </div>

                {/* Time badge */}
                <div className="absolute top-3 right-3">
                  <Badge
                    className="text-xs gap-1"
                    style={{
                      background: urgent ? 'rgba(185,28,28,0.85)' : 'rgba(0,0,0,0.5)',
                      color: '#FFFFFF',
                      border: 'none',
                    }}
                  >
                    <Clock className="h-3 w-3" />
                    {timeLabel}
                  </Badge>
                </div>

                {/* Bid count */}
                <div
                  className="absolute bottom-3 right-3 rounded-full px-2.5 py-0.5 text-caption"
                  style={{ background: 'rgba(0,0,0,0.5)', color: 'rgba(255,255,255,0.8)' }}
                >
                  {bids.length} bids
                </div>
              </div>

              {/* Card body */}
              <div className="p-4">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <div>
                    <h3 className="text-body font-medium text-ink group-hover:text-brand transition-colors">
                      {v.year} {v.make} {v.model}
                    </h3>
                    <p className="text-caption text-ink-tertiary mt-0.5">
                      {v.trim} · {v.mileage.toLocaleString()} mi · {v.exteriorColor}
                    </p>
                  </div>
                  <ChevronRight className="h-4 w-4 text-ink-muted group-hover:text-ink-secondary mt-0.5 transition-colors shrink-0" />
                </div>

                <div className="mt-3 flex items-end justify-between">
                  <div>
                    <p className="text-caption text-ink-tertiary mb-0.5">Current bid</p>
                    <div className="text-stat-sm font-medium numeric text-ink">
                      {usd(v.currentBid ?? 0)}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-caption text-ink-tertiary mb-0.5">Reserve</p>
                    <div className="text-body numeric text-ink-secondary">{usd(v.reservePrice)}</div>
                  </div>
                </div>
              </div>
            </Link>
          )
        })}
      </div>
    </Section>
  )
}
