import { DEALERS } from '@/lib/seed'
import { Badge } from '@/components/ui/badge'
import { Section } from '@/components/ui/section'
import { Star, CheckCircle2, MapPin } from 'lucide-react'

export default function DealersPage() {
  const sorted = [...DEALERS].sort((a, b) => b.lifetimeSales - a.lifetimeSales)

  return (
    <Section>
      <header className="mb-10">
        <h1 className="text-h2 font-medium text-ink">Dealer roster</h1>
        <p className="text-body text-ink-tertiary mt-1.5">
          {DEALERS.length} active partners shown · 210 total network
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
                {['Dealer', 'Location', 'License', 'Cars on lot', 'Lifetime sales', 'Reliability', 'Status'].map((th, i) => (
                  <th
                    key={th}
                    className={`px-5 py-3 text-caption font-medium text-ink-tertiary ${i < 3 ? 'text-left' : 'text-right'}`}
                  >
                    {th}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sorted.map((d) => (
                <tr
                  key={d.id}
                  className="hover:bg-soft transition-colors"
                  style={{ borderBottom: '0.5px solid var(--border-divider)' }}
                >
                  <td className="px-5 py-3">
                    <div className="text-body font-medium text-ink">{d.name}</div>
                    <div className="text-caption text-ink-tertiary">{d.contactName} · {d.contactEmail}</div>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-1 text-body text-ink-secondary">
                      <MapPin className="h-3 w-3 text-ink-muted shrink-0" />
                      {d.city}, {d.state}
                    </div>
                  </td>
                  <td className="px-5 py-3 text-caption font-mono text-ink-secondary">{d.licenseNumber}</td>
                  <td className="px-5 py-3 text-right numeric text-body text-ink">{d.carsOnLot}</td>
                  <td className="px-5 py-3 text-right numeric text-body text-ink">{d.lifetimeSales}</td>
                  <td className="px-5 py-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Star className="h-3.5 w-3.5" style={{ color: 'var(--warning)' }} />
                      <span className="numeric text-body text-ink">{d.reliabilityScore.toFixed(1)}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-right">
                    {d.verified ? (
                      <Badge
                        className="text-xs"
                        style={{ background: 'var(--success-tint)', color: 'var(--success)', border: 'none' }}
                      >
                        <CheckCircle2 className="h-3 w-3 mr-1" />
                        Verified
                      </Badge>
                    ) : (
                      <Badge
                        className="text-xs"
                        style={{ background: 'var(--bg-soft)', color: 'var(--text-secondary)', border: '0.5px solid var(--border-card)' }}
                      >
                        Pending
                      </Badge>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Section>
  )
}
