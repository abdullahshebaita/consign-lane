import { VEHICLES, getDealerById } from '@/lib/seed'
import { usd } from '@/lib/format'
import { Section } from '@/components/ui/section'
import { VehicleStatusPill } from '@/components/ui/status-pill'
import Link from 'next/link'

export default function AdminInventoryPage() {
  return (
    <Section>
      <header className="mb-10">
        <h1 className="text-h2 font-medium text-ink">Fleet inventory</h1>
        <p className="text-body text-ink-tertiary mt-1.5">
          {VEHICLES.length} vehicles across all lifecycle states
        </p>
      </header>

      <div
        className="rounded-xl overflow-hidden"
        style={{ border: '0.5px solid var(--border-card)' }}
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ borderBottom: '0.5px solid var(--border-card)' }}>
                {['Vehicle', 'Dealer', 'Winning bid', 'Days on lot', 'Status'].map((th, i) => (
                  <th
                    key={th}
                    className={`px-5 py-3 text-caption font-medium text-ink-tertiary ${i < 2 ? 'text-left' : 'text-right'}`}
                  >
                    {th}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {VEHICLES.map((v) => {
                const dealer = v.dealerId ? getDealerById(v.dealerId) : null
                return (
                  <tr
                    key={v.id}
                    className="hover:bg-soft transition-colors"
                    style={{ borderBottom: '0.5px solid var(--border-divider)' }}
                  >
                    <td className="px-5 py-3">
                      <div className="text-body font-medium text-ink">
                        {v.status === 'auction_live' ? (
                          <Link
                            href={`/auctions/${v.id}`}
                            className="hover:text-brand transition-colors"
                          >
                            {v.year} {v.make} {v.model}
                          </Link>
                        ) : (
                          <>{v.year} {v.make} {v.model}</>
                        )}
                      </div>
                      <div className="text-caption text-ink-tertiary">
                        {v.trim} · {v.mileage.toLocaleString()} mi
                      </div>
                    </td>
                    <td className="px-5 py-3 text-body text-ink-secondary">
                      {dealer?.name ?? '—'}
                    </td>
                    <td className="px-5 py-3 text-right numeric text-body text-ink">
                      {v.winningBid ? usd(v.winningBid) : v.currentBid ? usd(v.currentBid) : '—'}
                    </td>
                    <td className="px-5 py-3 text-right numeric text-body text-ink-secondary">
                      {v.daysOnLot !== undefined ? `${v.daysOnLot}d` : '—'}
                    </td>
                    <td className="px-5 py-3 text-right">
                      <VehicleStatusPill status={v.status} />
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </Section>
  )
}
