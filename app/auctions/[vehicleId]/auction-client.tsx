'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePersona } from '@/components/persona-context'
import { getDealerById } from '@/lib/seed'
import { usd, monthlyCarry } from '@/lib/format'
import { colorTheme } from '@/lib/color-gradient'
import type { Vehicle, Bid } from '@/lib/types'
import { toast } from 'sonner'
import { ChevronLeft, ChevronRight, Car } from 'lucide-react'

interface Props {
  vehicle: Vehicle
  initialBids: Bid[]
}

const DEALER_AVATAR_COLORS = [
  { bg: '#FEF3C7', fg: '#92400E' },  // 0 amber
  { bg: '#DBEAFE', fg: '#1E40AF' },  // 1 blue
  { bg: '#FCE7F3', fg: '#9D174D' },  // 2 pink
  { bg: '#EDE9FE', fg: '#5B21B6' },  // 3 indigo
  { bg: '#D1FAE5', fg: '#065F46' },  // 4 green
  { bg: '#FFE4E6', fg: '#9F1239' },  // 5 rose
  { bg: '#F3E8FF', fg: '#6B21A8' },  // 6 purple
  { bg: '#CCFBF1', fg: '#0F766E' },  // 7 teal
  { bg: '#FFEDD5', fg: '#9A3412' },  // 8 orange
  { bg: '#F1F5F9', fg: '#475569' },  // 9 slate
]

const RECON_CHECKLIST = [
  'Smog certified',
  '4 new tires (Michelin)',
  'Full service completed',
  'Detail & paint correction',
  'Brake pads & rotors',
  '150-pt inspection passed',
]

function maskVin(vin: string): string {
  return vin.slice(0, 11) + '···' + vin.slice(-3)
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/)
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

const pad = (n: number) => String(n).padStart(2, '0')

// ─── Countdown ────────────────────────────────────────────────────────────────

function useCountdown(endsAt: string | undefined) {
  const [remaining, setRemaining] = useState(() =>
    endsAt ? Math.max(0, new Date(endsAt).getTime() - Date.now()) : 0
  )
  useEffect(() => {
    if (!endsAt) return
    const tick = () => setRemaining(Math.max(0, new Date(endsAt).getTime() - Date.now()))
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [endsAt])
  return {
    hrs: Math.floor(remaining / 3_600_000),
    mins: Math.floor((remaining % 3_600_000) / 60_000),
    secs: Math.floor((remaining % 60_000) / 1_000),
    ended: remaining === 0,
    autoExtend: remaining > 0 && remaining < 2 * 60_000,
  }
}

// ─── Photo Gallery ────────────────────────────────────────────────────────────

function PhotoGallery({ vehicle }: { vehicle: Vehicle }) {
  const [active, setActive] = useState(0)
  const count = 6
  const theme = colorTheme(vehicle.exteriorColor)

  return (
    <div
      className="rounded-xl overflow-hidden bg-white select-none"
      style={{ border: '0.5px solid rgba(10,22,40,0.08)' }}
    >
      {/* Main slide */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <div
          className="absolute inset-0 flex transition-transform duration-300 ease-in-out"
          style={{ transform: `translateX(-${active * 100}%)`, width: `${count * 100}%` }}
        >
          {Array.from({ length: count }).map((_, i) => (
            <div
              key={i}
              className={`relative flex-shrink-0 bg-gradient-to-br ${theme.bg}`}
              style={{ width: `${100 / count}%` }}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <Car className="h-24 w-24 opacity-[0.07]" style={{ color: theme.accent }} />
              </div>
            </div>
          ))}
        </div>

        {/* Nav arrows */}
        <button
          onClick={() => setActive((i) => (i - 1 + count) % count)}
          className="absolute left-3 top-1/2 -translate-y-1/2 h-9 w-9 flex items-center justify-center rounded-full bg-white/90 shadow-sm hover:bg-white transition-colors"
        >
          <ChevronLeft className="h-4 w-4 text-[#0A1628]" />
        </button>
        <button
          onClick={() => setActive((i) => (i + 1) % count)}
          className="absolute right-3 top-1/2 -translate-y-1/2 h-9 w-9 flex items-center justify-center rounded-full bg-white/90 shadow-sm hover:bg-white transition-colors"
        >
          <ChevronRight className="h-4 w-4 text-[#0A1628]" />
        </button>

        {/* Counter */}
        <div className="absolute top-3 right-3 rounded-md bg-black/40 backdrop-blur-sm px-2.5 py-1 text-xs text-white/80">
          Photo {active + 1} of {count}
        </div>

        {/* LIVE badge */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-red-500 px-3 py-1">
          <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
          <span className="text-xs font-semibold text-white tracking-wide">LIVE</span>
        </div>
      </div>

      {/* Thumbnails */}
      <div className="grid grid-cols-6 gap-1 p-2 bg-slate-50">
        {Array.from({ length: count }).map((_, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`aspect-square rounded overflow-hidden bg-gradient-to-br ${theme.bg} transition-all`}
            style={
              i === active
                ? { outline: '1.5px solid #2D7FF9', outlineOffset: '1px' }
                : { opacity: 0.5 }
            }
          >
            <div className="w-full h-full flex items-center justify-center">
              <Car className="h-3.5 w-3.5 opacity-30" style={{ color: theme.accent }} />
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}

// ─── Vehicle Title Block ──────────────────────────────────────────────────────

function VehicleTitleBlock({ vehicle }: { vehicle: Vehicle }) {
  return (
    <div>
      <p className="text-[12px] text-slate-500 mb-1.5">
        {vehicle.year} · {vehicle.mileage.toLocaleString()} mi · {vehicle.exteriorColor}
      </p>
      <h1 className="text-[30px] font-medium tracking-tight leading-tight text-[#0A1628]">
        {vehicle.make} {vehicle.model} {vehicle.trim}
      </h1>
      <div
        className="inline-flex items-center mt-2.5 rounded-md px-2.5 py-1 text-[11px] font-mono font-medium"
        style={{ background: 'rgba(45,127,249,0.08)', color: '#1E5FCC' }}
      >
        VIN {maskVin(vehicle.vin)}
      </div>
    </div>
  )
}

// ─── Vehicle Details Card ─────────────────────────────────────────────────────

function VehicleDetailsCard({ vehicle }: { vehicle: Vehicle }) {
  const rows = [
    { label: 'Engine', value: vehicle.engine ?? '—' },
    { label: 'Drivetrain', value: vehicle.drivetrain ?? '—' },
    { label: 'Transmission', value: vehicle.transmission ?? '—' },
    {
      label: 'Title',
      value: vehicle.titleStatus ?? '—',
      highlight: vehicle.titleStatus?.toLowerCase() === 'clean',
    },
    {
      label: 'Owners',
      value: vehicle.ownerCount !== undefined ? String(vehicle.ownerCount) : '—',
    },
    {
      label: 'Accidents',
      value: vehicle.accidentCount !== undefined ? String(vehicle.accidentCount) : '—',
      highlight: vehicle.accidentCount === 0,
    },
  ]

  return (
    <div
      className="rounded-xl bg-white overflow-hidden"
      style={{ border: '0.5px solid rgba(10,22,40,0.08)' }}
    >
      <div className="px-5 py-4" style={{ borderBottom: '0.5px solid rgba(10,22,40,0.06)' }}>
        <h2 className="text-sm font-semibold text-[#0A1628]">Vehicle Details</h2>
      </div>
      <div className="px-5">
        {rows.map(({ label, value, highlight }) => (
          <div
            key={label}
            className="flex items-center justify-between py-3"
            style={{ borderBottom: '0.5px solid rgba(10,22,40,0.05)' }}
          >
            <span className="text-xs text-slate-500">{label}</span>
            <span
              className="text-sm font-medium"
              style={{ color: highlight ? '#047857' : '#0A1628' }}
            >
              {value}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Recon Card ───────────────────────────────────────────────────────────────

function ReconCard({ vehicle }: { vehicle: Vehicle }) {
  return (
    <div
      className="rounded-xl bg-white overflow-hidden"
      style={{ border: '0.5px solid rgba(10,22,40,0.08)' }}
    >
      <div
        className="px-5 py-4 flex items-center justify-between"
        style={{ borderBottom: '0.5px solid rgba(10,22,40,0.06)' }}
      >
        <h2 className="text-sm font-semibold text-[#0A1628]">Recon completed</h2>
        <span
          className="rounded-full text-[10px] font-semibold px-2.5 py-0.5"
          style={{ background: '#ECFDF5', color: '#047857' }}
        >
          Front-line ready
        </span>
      </div>
      <div className="px-5 py-4 grid grid-cols-2 gap-y-2.5 gap-x-4">
        {RECON_CHECKLIST.map((item) => (
          <div key={item} className="flex items-center gap-1.5 text-xs text-[#0A1628]">
            <span style={{ color: '#047857', fontWeight: 700 }}>✓</span>
            {item}
          </div>
        ))}
      </div>
      {vehicle.reconNotes && (
        <div className="px-5 pb-4" style={{ borderTop: '0.5px solid rgba(10,22,40,0.06)' }}>
          <p className="text-xs text-slate-500 pt-3 leading-relaxed">{vehicle.reconNotes}</p>
        </div>
      )}
    </div>
  )
}

// ─── Bid History Card ─────────────────────────────────────────────────────────

function BidHistoryCard({
  bids,
  currentDealerId,
}: {
  bids: Bid[]
  currentDealerId?: string
}) {
  const sorted = [...bids].sort(
    (a, b) => new Date(b.placedAt).getTime() - new Date(a.placedAt).getTime()
  )

  return (
    <div
      className="rounded-xl bg-white overflow-hidden"
      style={{ border: '0.5px solid rgba(10,22,40,0.08)' }}
    >
      <div
        className="px-5 py-4 flex items-center justify-between"
        style={{ borderBottom: '0.5px solid rgba(10,22,40,0.06)' }}
      >
        <h2 className="text-sm font-semibold text-[#0A1628]">Bid history</h2>
        <span className="text-xs text-slate-400">{bids.length} bids</span>
      </div>
      <div className="px-5">
        {sorted.map((bid, idx) => {
          const isHighest = idx === 0
          const isLowest = idx === sorted.length - 1 && sorted.length > 1
          const isMe = !!currentDealerId && bid.dealerId === currentDealerId
          const dealer = getDealerById(bid.dealerId)

          if (isHighest) {
            return (
              <div
                key={bid.id}
                className="flex items-center justify-between py-3"
                style={{ borderBottom: '0.5px solid rgba(10,22,40,0.05)' }}
              >
                <div className="flex items-center gap-2.5">
                  <div className="h-7 w-7 rounded-full bg-slate-100 flex items-center justify-center text-xs font-semibold text-slate-400 shrink-0">
                    —
                  </div>
                  <div>
                    <div className="text-sm text-slate-400">Highest bidder</div>
                    <div className="text-[11px] text-slate-400">revealed at close</div>
                  </div>
                </div>
                <span className="text-sm font-bold tabular-nums text-[#0A1628]">
                  {usd(bid.amount)}
                </span>
              </div>
            )
          }

          const colorIdx = dealer?.avatarColorIndex ?? 9
          const color = DEALER_AVATAR_COLORS[Math.min(colorIdx, DEALER_AVATAR_COLORS.length - 1)]
          const initials = dealer ? getInitials(dealer.name) : '??'

          return (
            <div
              key={bid.id}
              className="flex items-center justify-between py-3"
              style={{ borderBottom: '0.5px solid rgba(10,22,40,0.05)' }}
            >
              <div className="flex items-center gap-2.5">
                <div
                  className="h-7 w-7 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0"
                  style={{ background: color.bg, color: color.fg }}
                >
                  {initials}
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-sm text-[#0A1628]">
                    {dealer?.name ?? 'Unknown dealer'}
                    {isMe && (
                      <span
                        className="rounded-full text-[9px] font-bold px-1.5 py-0.5 uppercase tracking-wide"
                        style={{ background: '#DBEAFE', color: '#1E40AF' }}
                      >
                        YOU
                      </span>
                    )}
                  </div>
                  {isLowest && (
                    <div className="text-[11px] text-slate-400">· opening bid</div>
                  )}
                </div>
              </div>
              <span className="text-sm tabular-nums text-slate-500">{usd(bid.amount)}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ─── Right Rail ───────────────────────────────────────────────────────────────

function BidRail({
  vehicle,
  bids,
  onBidPlaced,
}: {
  vehicle: Vehicle
  bids: Bid[]
  onBidPlaced: (bid: Bid) => void
}) {
  const { persona } = usePersona()
  const { hrs, mins, secs, ended, autoExtend } = useCountdown(vehicle.auctionEndsAt)

  const currentHigh =
    [...bids].sort((a, b) => b.amount - a.amount)[0]?.amount ?? (vehicle.currentBid ?? 0)
  const minBid = currentHigh + vehicle.bidIncrement
  const reserveMet = currentHigh >= vehicle.reservePrice
  const isDealer = persona.type === 'dealer'
  const bidderCount = new Set(bids.map((b) => b.dealerId)).size

  const [bidInput, setBidInput] = useState(minBid)
  const [placing, setPlacing] = useState(false)

  const carry = monthlyCarry(bidInput)
  const carry90 = carry * 3

  async function placeBid() {
    if (bidInput < minBid || !isDealer) return
    setPlacing(true)
    await new Promise((r) => setTimeout(r, 600))
    const newBid: Bid = {
      id: `b-local-${Date.now()}`,
      vehicleId: vehicle.id,
      dealerId: persona.dealerId!,
      amount: bidInput,
      placedAt: new Date().toISOString(),
      isWinning: true,
    }
    onBidPlaced(newBid)
    setBidInput(bidInput + vehicle.bidIncrement)
    setPlacing(false)
    toast.success(`Bid placed! Leading at ${usd(bidInput)}`, {
      description: `Min next bid: ${usd(bidInput + vehicle.bidIncrement)}`,
    })
  }

  return (
    <div
      className="sticky top-5 rounded-xl overflow-hidden"
      style={{ border: '0.5px solid rgba(10,22,40,0.10)' }}
    >
      {/* Dark header */}
      <div className="bg-[#0A1628] px-5 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
          <span className="text-[11px] font-semibold text-white uppercase tracking-widest">
            Auction Live
          </span>
        </div>
        <span className="text-xs text-slate-400">{bidderCount} bidders</span>
      </div>

      <div className="bg-white px-5 py-5 space-y-5">
        {/* Current bid */}
        <div>
          <div className="text-xs text-slate-500 mb-1">Current bid</div>
          <div className="text-[32px] font-bold tabular-nums leading-none text-[#0A1628]">
            {usd(currentHigh)}
          </div>
          <div
            className="mt-1.5 text-xs font-medium"
            style={{ color: reserveMet ? '#065F46' : '#92400E' }}
          >
            {reserveMet ? 'Reserve met' : 'Reserve not met'} · min next bid {usd(minBid)}
          </div>
        </div>

        {/* Countdown */}
        <div className="rounded-lg px-4 py-3" style={{ background: '#F7F9FC' }}>
          {ended ? (
            <div className="text-center text-sm text-slate-500 font-medium py-1">
              Auction ended
            </div>
          ) : (
            <>
              <div className="grid grid-cols-3 text-center divide-x" style={{ '--tw-divide-opacity': '1' } as React.CSSProperties}>
                {[
                  { v: hrs, label: 'HRS' },
                  { v: mins, label: 'MIN' },
                  { v: secs, label: 'SEC' },
                ].map(({ v, label }) => (
                  <div key={label} className="px-2">
                    <div className="text-2xl font-bold tabular-nums text-[#0A1628]">{pad(v)}</div>
                    <div className="text-[10px] text-slate-400 mt-0.5 tracking-widest">{label}</div>
                  </div>
                ))}
              </div>
              {autoExtend && (
                <div
                  className="mt-3 pt-3 text-center"
                  style={{ borderTop: '0.5px solid rgba(10,22,40,0.06)' }}
                >
                  <span
                    className="rounded-full text-[10px] font-semibold px-2.5 py-1"
                    style={{ background: '#FEF3C7', color: '#92400E' }}
                  >
                    Extends on next bid
                  </span>
                </div>
              )}
            </>
          )}
        </div>

        {/* Bid input + carry + CTAs */}
        {!ended && (
          <>
            {/* Bid input row */}
            <div
              className="flex items-stretch rounded-lg overflow-hidden"
              style={{ border: '1px solid rgba(10,22,40,0.15)' }}
            >
              <span className="pl-3.5 flex items-center text-sm text-slate-400 select-none">$</span>
              <div className="flex-1 text-center text-lg font-bold tabular-nums text-[#0A1628] py-2.5">
                {bidInput.toLocaleString()}
              </div>
              <button
                onClick={() => setBidInput((p) => p + vehicle.bidIncrement)}
                className="px-4 text-sm font-semibold text-[#2D7FF9] hover:bg-slate-50 transition-colors shrink-0"
                style={{ borderLeft: '1px solid rgba(10,22,40,0.15)' }}
              >
                +{usd(vehicle.bidIncrement)}
              </button>
            </div>

            {/* Carry math */}
            <div
              className="rounded-lg px-4 py-3"
              style={{
                background: 'rgba(45,127,249,0.05)',
                border: '1px solid rgba(45,127,249,0.12)',
              }}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs text-slate-500">Monthly carry (1.75%)</span>
                <span className="text-xs font-semibold" style={{ color: '#1E5FCC' }}>
                  {usd(carry)}/mo
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500">90-day projection</span>
                <span className="text-xs font-semibold" style={{ color: '#1E5FCC' }}>
                  {usd(carry90)}
                </span>
              </div>
            </div>

            {/* CTAs */}
            {isDealer ? (
              <div className="space-y-2">
                <button
                  onClick={placeBid}
                  disabled={placing || bidInput < minBid}
                  className="w-full rounded-lg py-3 text-sm font-semibold text-white transition-all disabled:opacity-60 active:scale-[0.98]"
                  style={{ background: '#2D7FF9' }}
                >
                  {placing ? 'Placing bid…' : `Place bid · ${usd(bidInput)}`}
                </button>
                <button
                  className="w-full rounded-lg py-2.5 text-sm font-medium text-[#2D7FF9] hover:bg-slate-50 transition-colors"
                  style={{ border: '1px solid rgba(45,127,249,0.3)' }}
                >
                  Set max bid (proxy)
                </button>
              </div>
            ) : (
              <div
                className="rounded-lg px-4 py-3 text-center text-xs text-slate-500"
                style={{ background: '#F7F9FC', border: '0.5px solid rgba(10,22,40,0.06)' }}
              >
                Switch to a dealer persona to place bids
              </div>
            )}
          </>
        )}

        {/* If you win */}
        <div className="pt-4 space-y-3" style={{ borderTop: '0.5px solid rgba(10,22,40,0.06)' }}>
          <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">
            If you win
          </div>
          {[
            { label: 'Capital required today', value: '$0', green: true },
            { label: 'Title', value: 'Held in escrow' },
            { label: 'Day 120 decision', value: 'Keep · return · buy' },
            { label: 'Settle on retail sale', value: `Wire ${usd(bidInput)}` },
          ].map(({ label, value, green }) => (
            <div key={label} className="flex items-center justify-between">
              <span className="text-xs text-slate-500">{label}</span>
              <span
                className="text-xs font-semibold"
                style={{ color: green ? '#047857' : '#0A1628' }}
              >
                {value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── Main export ──────────────────────────────────────────────────────────────

export function AuctionPageClient({ vehicle, initialBids }: Props) {
  const { persona } = usePersona()
  const [bids, setBids] = useState<Bid[]>(initialBids)

  function handleBidPlaced(newBid: Bid) {
    setBids((prev) => [newBid, ...prev.map((b) => ({ ...b, isWinning: false }))])
  }

  const currentDealerId = persona.type === 'dealer' ? persona.dealerId : undefined

  return (
    <div className="-mx-4 sm:-mx-6 -mt-8 bg-[#FAFBFC] text-[#0A1628] min-h-screen">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-8 pb-20">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-sm mb-7">
          <Link
            href="/auctions"
            className="text-slate-400 hover:text-[#0A1628] transition-colors"
          >
            Auctions
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-300" />
          <span className="text-[#0A1628] font-medium truncate">
            {vehicle.year} {vehicle.make} {vehicle.model} {vehicle.trim}
          </span>
        </nav>

        {/* Main grid — left column + 340px right rail */}
        <div
          className="flex flex-col lg:grid gap-7"
          style={{ gridTemplateColumns: '1fr 340px' }}
        >
          {/* Left column */}
          <div className="space-y-5 min-w-0">
            <PhotoGallery vehicle={vehicle} />
            <VehicleTitleBlock vehicle={vehicle} />
            <VehicleDetailsCard vehicle={vehicle} />
            <ReconCard vehicle={vehicle} />
            <BidHistoryCard bids={bids} currentDealerId={currentDealerId} />
          </div>

          {/* Right rail — sticky within tall left column */}
          <div>
            <BidRail vehicle={vehicle} bids={bids} onBidPlaced={handleBidPlaced} />
          </div>
        </div>
      </div>
    </div>
  )
}
