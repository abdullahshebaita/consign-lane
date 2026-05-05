import { PLATFORM_STATS, MRR_HISTORY, VEHICLES, DEALERS } from '@/lib/seed'
import { usd, num, pct } from '@/lib/format'
import { Section } from '@/components/ui/section'
import { TrendingUp, Car, Users, DollarSign, FlaskConical } from 'lucide-react'

export default function AdminDashboardPage() {
  const atRisk = VEHICLES.filter(
    (v) => v.status === 'on_lot' && (v.daysOnLot ?? 0) >= 75
  ).sort((a, b) => (b.daysOnLot ?? 0) - (a.daysOnLot ?? 0))

  return (
    <Section>
      {/* Demo banner */}
      <div
        className="mb-8 flex items-center gap-2 rounded-lg px-4 py-2.5 text-body"
        style={{ background: 'var(--warning-tint)', color: 'var(--warning)', border: '0.5px solid rgba(146,64,14,0.15)' }}
      >
        <FlaskConical className="h-4 w-4 shrink-0" />
        Demo data — projected platform metrics at scale.
      </div>

      <header className="mb-8">
        <h1 className="text-h2 font-medium text-ink">Admin dashboard</h1>
        <p className="text-body text-ink-tertiary mt-1.5">
          Platform overview · All numbers derive from seed constants
        </p>
      </header>

      {/* KPI strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'MRR', value: usd(PLATFORM_STATS.totalMRR, true), sub: '+40% MoM', icon: TrendingUp },
          { label: 'GMV under management', value: usd(PLATFORM_STATS.gmvUnderManagement, true), sub: `${num(PLATFORM_STATS.totalCarsOnLot)} cars`, icon: DollarSign },
          { label: 'Active cars', value: num(PLATFORM_STATS.totalCarsOnLot), sub: `Avg ${PLATFORM_STATS.avgHoldDays}d hold`, icon: Car },
          { label: 'Dealer partners', value: num(PLATFORM_STATS.activeDealers), sub: 'All CA-licensed', icon: Users },
        ].map(({ label, value, sub, icon: Icon }) => (
          <div
            key={label}
            className="rounded-xl p-5"
            style={{ background: 'var(--bg-soft)', border: '0.5px solid var(--border-card)' }}
          >
            <div className="flex items-center gap-2 mb-3">
              <Icon className="h-4 w-4 text-ink-muted" />
              <span className="text-caption text-ink-tertiary">{label}</span>
            </div>
            <div className="text-stat font-medium numeric text-ink">{value}</div>
            <div className="text-caption text-ink-muted mt-1">{sub}</div>
          </div>
        ))}
      </div>

      {/* Revenue breakdown */}
      <div className="grid lg:grid-cols-2 gap-4 mb-4">
        <div
          className="rounded-xl p-5"
          style={{ background: 'var(--bg-card)', border: '0.5px solid var(--border-card)' }}
        >
          <h2 className="text-body font-medium text-ink mb-4">Revenue breakdown — current month</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-body text-ink-secondary">
                Carry revenue ({num(PLATFORM_STATS.totalCarsOnLot)} cars × {pct(PLATFORM_STATS.carryRateMonthly)}/mo avg bid)
              </span>
              <span className="font-medium numeric text-ink">{usd(PLATFORM_STATS.monthlyCarryRevenue)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-body text-ink-secondary">
                Transaction revenue ({pct(PLATFORM_STATS.platformTakeRate)} take on sale)
              </span>
              <span className="font-medium numeric text-ink">{usd(PLATFORM_STATS.monthlyTransactionRevenue)}</span>
            </div>
            <div
              className="pt-3 flex items-center justify-between"
              style={{ borderTop: '0.5px solid var(--border-divider)' }}
            >
              <span className="text-body font-medium text-ink">Total MRR</span>
              <span className="text-stat-sm font-medium numeric" style={{ color: 'var(--brand)' }}>
                {usd(PLATFORM_STATS.totalMRR)}
              </span>
            </div>
          </div>
        </div>

        <div
          className="rounded-xl p-5"
          style={{ background: 'var(--bg-card)', border: '0.5px solid var(--border-card)' }}
        >
          <h2 className="text-body font-medium text-ink mb-4">Monthly transaction volume</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-body text-ink-secondary">Cars sold / month</span>
              <span className="font-medium numeric text-ink">{num(PLATFORM_STATS.carsSoldPerMonth)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-body text-ink-secondary">Avg winning bid</span>
              <span className="font-medium numeric text-ink">{usd(PLATFORM_STATS.avgWinningBid)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-body text-ink-secondary">Monthly txn volume</span>
              <span className="font-medium numeric text-ink">{usd(PLATFORM_STATS.monthlyTransactionVolume, true)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-body text-ink-secondary">MoM growth</span>
              <span className="font-medium numeric" style={{ color: 'var(--success)' }}>
                +{pct(PLATFORM_STATS.momGrowthRate)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* MRR history table */}
      <div
        className="rounded-xl p-5 mb-4"
        style={{ background: 'var(--bg-card)', border: '0.5px solid var(--border-card)' }}
      >
        <h2 className="text-body font-medium text-ink mb-4">MRR history — last 12 months</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ borderBottom: '0.5px solid var(--border-card)' }}>
                {['Month', 'Carry', 'Transaction', 'Total MRR'].map((th, i) => (
                  <th
                    key={th}
                    className={`pb-3 text-caption font-medium text-ink-tertiary ${i === 0 ? 'text-left' : 'text-right'}`}
                  >
                    {th}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {MRR_HISTORY.map((m) => (
                <tr key={m.month} style={{ borderBottom: '0.5px solid var(--border-divider)' }}>
                  <td className="py-2 text-body text-ink-secondary">{m.month}</td>
                  <td className="py-2 text-right numeric text-body text-ink-secondary">{usd(m.carryRevenue)}</td>
                  <td className="py-2 text-right numeric text-body text-ink-secondary">{usd(m.transactionRevenue)}</td>
                  <td className="py-2 text-right numeric text-body font-medium text-ink">{usd(m.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* At-risk inventory */}
      <div
        className="rounded-xl overflow-hidden"
        style={{ border: '0.5px solid var(--border-card)' }}
      >
        <div className="px-5 py-4" style={{ borderBottom: '0.5px solid var(--border-card)' }}>
          <h2 className="text-body font-medium text-ink">Inventory at risk</h2>
          <p className="text-caption text-ink-tertiary mt-0.5">Cars 75+ days on lot approaching decision deadline</p>
        </div>
        <table className="w-full">
          <thead>
            <tr style={{ borderBottom: '0.5px solid var(--border-card)' }}>
              {['Vehicle', 'Dealer', 'Days on lot', 'Days to decision', 'Winning bid'].map((th, i) => (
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
            {atRisk.map((v) => {
              const days = v.daysOnLot ?? 0
              const toDecision = 120 - days
              const dealer = DEALERS.find((d) => d.id === v.dealerId)
              const rowStyle = toDecision <= 10
                ? { background: 'rgba(185,28,28,0.04)' }
                : { background: 'rgba(146,64,14,0.04)' }
              return (
                <tr
                  key={v.id}
                  style={{ ...rowStyle, borderBottom: '0.5px solid var(--border-divider)' }}
                >
                  <td className="px-5 py-3">
                    <div className="text-body font-medium text-ink">{v.year} {v.make} {v.model}</div>
                    <div className="text-caption text-ink-tertiary">{v.trim}</div>
                  </td>
                  <td className="px-5 py-3 text-body text-ink-secondary">{dealer?.name ?? '—'}</td>
                  <td className="px-5 py-3 text-right numeric text-body">
                    <span className="font-medium" style={{ color: toDecision <= 10 ? 'var(--danger)' : 'var(--warning)' }}>
                      {days}d
                    </span>
                  </td>
                  <td className="px-5 py-3 text-right numeric text-body text-ink-secondary">{toDecision}d</td>
                  <td className="px-5 py-3 text-right numeric text-body text-ink">{usd(v.winningBid ?? 0)}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </Section>
  )
}
