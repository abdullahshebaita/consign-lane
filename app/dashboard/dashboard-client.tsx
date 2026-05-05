'use client'

import { usePersona } from '@/components/persona-context'
import { VEHICLES, CONTRACTS, CARRY_PAYMENTS, getDealerById } from '@/lib/seed'
import { usd, monthlyCarry } from '@/lib/format'
import { Badge } from '@/components/ui/badge'
import { Section } from '@/components/ui/section'
import { Car, DollarSign, Calendar, TrendingUp } from 'lucide-react'

export function DealerDashboardClient() {
  const { persona } = usePersona()

  if (persona.type !== 'dealer' || !persona.dealerId) {
    return (
      <Section>
        <div className="flex flex-col items-center justify-center py-32 text-center">
          <Car className="h-12 w-12 text-ink-muted mb-4" />
          <h2 className="text-h3 font-medium text-ink mb-2">Dealer view only</h2>
          <p className="text-body text-ink-secondary">Switch to a dealer persona using the top-bar dropdown.</p>
        </div>
      </Section>
    )
  }

  const dealerId = persona.dealerId
  const dealer = getDealerById(dealerId)

  const onLot = VEHICLES.filter((v) => v.dealerId === dealerId && v.status === 'on_lot')
  const contracts = CONTRACTS.filter((c) => c.dealerId === dealerId)

  const carryPaid = CARRY_PAYMENTS
    .filter((r) => r.dealerId === dealerId && r.status === 'paid')
    .reduce((sum, r) => sum + r.amount, 0)

  const totalBidValue = onLot.reduce((sum, v) => sum + (v.winningBid ?? 0), 0)
  const thisMonthCarry = onLot.reduce((sum, v) => sum + monthlyCarry(v.winningBid ?? 0), 0)

  return (
    <Section>
      <header className="mb-10">
        <h1 className="text-h2 font-medium text-ink">My lot</h1>
        <p className="text-body text-ink-tertiary mt-1.5">
          {dealer?.name ?? dealerId} — active inventory
        </p>
      </header>

      {/* Stat strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {[
          { label: 'Cars on lot', value: String(onLot.length), icon: Car },
          { label: 'Total bid value held', value: usd(totalBidValue, true), icon: DollarSign },
          { label: 'Carry paid to date', value: usd(carryPaid), icon: Calendar },
          { label: 'This month carry owed', value: usd(thisMonthCarry), icon: TrendingUp },
        ].map(({ label, value, icon: Icon }) => (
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
          </div>
        ))}
      </div>

      {/* Inventory table */}
      {onLot.length === 0 ? (
        <div
          className="rounded-xl p-16 text-center"
          style={{ background: 'var(--bg-soft)', border: '0.5px solid var(--border-card)' }}
        >
          <Car className="h-10 w-10 text-ink-muted mx-auto mb-3" />
          <p className="text-body text-ink-secondary">No cars currently on lot. Win an auction to get started.</p>
        </div>
      ) : (
        <div
          className="rounded-xl overflow-hidden"
          style={{ border: '0.5px solid var(--border-card)' }}
        >
          <div className="px-5 py-4" style={{ borderBottom: '0.5px solid var(--border-card)' }}>
            <h2 className="text-body font-medium text-ink">Active inventory</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr style={{ borderBottom: '0.5px solid var(--border-card)' }}>
                  {['Vehicle', 'Days on lot', 'Days to decision', 'Carry paid', 'Monthly carry', 'Winning bid', 'Status'].map((th, i) => (
                    <th
                      key={th}
                      className={`px-5 py-3 text-caption font-medium text-ink-tertiary ${i === 0 ? 'text-left' : 'text-right'}`}
                    >
                      {th}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {onLot.map((v) => {
                  const days = v.daysOnLot ?? 0
                  const toDecision = 120 - days
                  const contract = contracts.find((c) => c.vehicleId === v.id)
                  const paidAmount = CARRY_PAYMENTS
                    .filter((r) => r.contractId === contract?.id && r.status === 'paid')
                    .reduce((s, r) => s + r.amount, 0)
                  const carry = monthlyCarry(v.winningBid ?? 0)

                  const rowStyle =
                    days >= 110
                      ? { background: 'rgba(185,28,28,0.04)' }
                      : days >= 75
                      ? { background: 'rgba(146,64,14,0.04)' }
                      : undefined

                  return (
                    <tr
                      key={v.id}
                      style={{ ...rowStyle, borderBottom: '0.5px solid var(--border-divider)' }}
                      className="hover:bg-soft transition-colors"
                    >
                      <td className="px-5 py-3">
                        <div className="text-body font-medium text-ink">
                          {v.year} {v.make} {v.model}
                        </div>
                        <div className="text-caption text-ink-tertiary">{v.trim}</div>
                      </td>
                      <td className="px-5 py-3 text-right numeric text-body">
                        <span className={
                          days >= 110 ? 'font-medium' : days >= 75 ? 'font-medium' : 'text-ink-secondary'
                        } style={{ color: days >= 110 ? 'var(--danger)' : days >= 75 ? 'var(--warning)' : undefined }}>
                          {days}d
                        </span>
                      </td>
                      <td className="px-5 py-3 text-right numeric text-body text-ink-secondary">{toDecision}d</td>
                      <td className="px-5 py-3 text-right numeric text-body text-ink">{usd(paidAmount)}</td>
                      <td className="px-5 py-3 text-right numeric text-body text-ink-secondary">{usd(carry)}/mo</td>
                      <td className="px-5 py-3 text-right numeric text-body text-ink">{usd(v.winningBid ?? 0)}</td>
                      <td className="px-5 py-3 text-right">
                        {days >= 110 ? (
                          <Badge className="text-xs" style={{ background: 'var(--danger-tint)', color: 'var(--danger)', border: 'none' }}>
                            Decision due
                          </Badge>
                        ) : days >= 75 ? (
                          <Badge className="text-xs" style={{ background: 'var(--warning-tint)', color: 'var(--warning)', border: 'none' }}>
                            Check-in sent
                          </Badge>
                        ) : (
                          <Badge className="text-xs" style={{ background: 'var(--success-tint)', color: 'var(--success)', border: 'none' }}>
                            Active
                          </Badge>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </Section>
  )
}
