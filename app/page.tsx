import Link from 'next/link'
import { Section, SectionHeader } from '@/components/ui/section'
import { Card } from '@/components/ui/card'
import { StatusPill } from '@/components/ui/status-pill'
import { DataRow } from '@/components/ui/data-row'
import { Eyebrow } from '@/components/ui/eyebrow'
import { Logo } from '@/components/ui/logo'
import { ArrowRight, Gavel, Truck, CheckCircle2, RotateCcw } from 'lucide-react'

const HOW_IT_WORKS = [
  {
    icon: Gavel,
    num: '01',
    title: 'Win at live auction',
    desc: 'Bid on curated wholesale vehicles in 24-hour live auctions. Auto-extend on last-minute bids keeps competition fair. No buyer fees — just your winning bid.',
  },
  {
    icon: Truck,
    num: '02',
    title: 'Car arrives on your lot',
    desc: 'Vehicle ships to your dealership within 3 days. Full recon and photos are ready before the auction opens — no surprises.',
  },
  {
    icon: CheckCircle2,
    num: '03',
    title: 'Pay carry, not floor plan',
    desc: 'Pay 1.75%/mo carry on your winning bid while you find the right retail buyer. Consignlane holds title — no capital tied up.',
  },
  {
    icon: RotateCcw,
    num: '04',
    title: 'Sell retail, keep the spread',
    desc: 'Wire your winning bid + 2.5% platform fee when you close with a retail buyer. Title releases instantly. Everything above that is yours.',
  },
]

const STATS = [
  'Inventory deployed',
  'Cars on lot',
  'Dealer partners',
  'Days to first sale',
]

export default function LandingPage() {
  return (
    <>
      {/* ── Hero — white bg, dark text ─────────────────────────────────────────── */}
      <Section>
        <div className="max-w-[640px] mx-auto text-center">
          <StatusPill tone="brand" dot>Pre-launch · California</StatusPill>

          <h1 className="text-h1 font-medium text-ink mt-6 mb-5">
            Inventory without<br />the capital lockup.
          </h1>

          <p className="text-lead text-ink-secondary mb-10">
            Independent CA dealerships win wholesale vehicles at live auction,
            pay carry while the car sits on their lot, and keep the spread
            when they sell retail. Consignlane holds title — zero floor plan required.
          </p>

          <div className="flex gap-3 justify-center flex-wrap">
            <Link
              href="/auctions"
              className="inline-flex items-center gap-2 rounded-md text-body font-medium px-5 py-3 transition-all active:scale-[0.98] bg-navy text-white hover:bg-[#1a2942]"
            >
              Browse live auctions <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/admin"
              className="inline-flex items-center gap-2 rounded-md text-body font-medium px-5 py-3 transition-all active:scale-[0.98] bg-card text-ink border border-input hover:bg-soft"
            >
              Explore admin view
            </Link>
          </div>
        </div>

        {/* Stats block */}
        <div
          className="mt-16 rounded-2xl overflow-hidden grid grid-cols-4"
          style={{
            background: 'var(--bg-soft)',
            border: '0.5px solid var(--border-card)',
          }}
        >
          {STATS.map((label, i) => (
            <div
              key={label}
              className="p-8"
              style={i > 0 ? { borderLeft: '0.5px solid var(--border-divider)' } : undefined}
            >
              <p className="text-micro uppercase tracking-[0.05em] font-medium text-ink-tertiary mb-2">
                {label}
              </p>
              <div className="numeric font-medium text-stat-lg text-ink-muted">—</div>
            </div>
          ))}
        </div>
        <p className="text-micro text-center mt-3 text-ink-muted">
          Live metrics activate at platform launch.
        </p>
      </Section>

      {/* ── How it works ──────────────────────────────────────────────────────── */}
      <Section variant="soft">
        <SectionHeader
          eyebrow="How it works"
          title="Simple for dealers. Powerful for the platform."
        />
        <div className="grid grid-cols-4 gap-5">
          {HOW_IT_WORKS.map(({ icon: Icon, num, title, desc }) => (
            <Card key={num}>
              <div
                className="flex h-8 w-8 items-center justify-center rounded-md mb-5"
                style={{ background: 'var(--brand-tint)' }}
              >
                <Icon className="h-4 w-4" style={{ color: 'var(--brand)' }} />
              </div>
              <p className="text-micro font-medium text-ink-muted mb-2">{num}</p>
              <h3 className="text-h3 font-medium text-ink mb-3">{title}</h3>
              <p className="text-body text-ink-secondary leading-relaxed">{desc}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* ── The economics ─────────────────────────────────────────────────────── */}
      <Section>
        <div className="max-w-[1100px] mx-auto">
          <SectionHeader
            eyebrow="The economics"
            title="Same capital. Five times the inventory."
          />

          <div className="grid grid-cols-2 gap-4">
            {/* Without Consignlane */}
            <Card variant="soft" className="p-8">
              <h3 className="text-h3 font-medium text-ink">Without Consignlane</h3>
              <p className="text-caption text-ink-tertiary mt-1 mb-6">Traditional wholesale floor plan</p>

              <div className="mb-6">
                <Eyebrow>Inventory deployable</Eyebrow>
                <div className="text-stat-lg numeric font-medium text-ink mt-2">1 car</div>
              </div>

              <DataRow label="Capital deployed" value="$22,000" />
              <DataRow label="Floor plan rate" value="11% APR" />
              <DataRow label="Interest (90 days)" value="$605" valueTone="danger" />
              <DataRow label="Profit per turn" value="$5,895" />
              <DataRow label="Annual turns" value="4" />
              <DataRow label="Annual gross profit" value="$23,580" valueWeight="medium" noBorder />
            </Card>

            {/* With Consignlane */}
            <Card className="p-8 relative" style={{ border: '1.5px solid var(--brand)' }}>
              <span
                className="absolute -top-2.5 left-7 text-white text-[10px] font-medium uppercase tracking-[0.05em] px-2.5 py-1 rounded-pill"
                style={{ background: 'var(--brand)' }}
              >
                Recommended
              </span>

              <h3 className="text-h3 font-medium text-ink">With Consignlane</h3>
              <p className="text-caption text-ink-tertiary mt-1 mb-6">Title-held consignment carry</p>

              <div className="mb-6">
                <Eyebrow>Inventory deployable</Eyebrow>
                <div className="text-stat-lg numeric font-medium text-ink mt-2">5 cars</div>
              </div>

              <DataRow label="Capital deployed" value="$0" valueTone="success" />
              <DataRow label="Carry rate" value="1.75%/mo of bid" />
              <DataRow label="Carry on 5 cars (90 days)" value="$5,775" />
              <DataRow label="Profit per turn" value="$5,345" />
              <DataRow label="Annual turns (per car)" value="4" />
              <DataRow label="Annual gross profit" value="$106,900" valueTone="success" valueWeight="medium" noBorder />
            </Card>
          </div>

          {/* Footer band */}
          <div
            className="mt-8 px-8 py-6 rounded-2xl text-center"
            style={{ background: 'var(--bg-soft)', border: '0.5px solid var(--border-divider)' }}
          >
            <p className="text-body text-ink-secondary">
              Same <span className="font-medium text-ink numeric">$22K</span> of capital floats
              carry on <span className="font-medium text-ink">5 cars</span> instead of buying 1.{' '}
              Annual gross profit goes from{' '}
              <span className="font-medium text-ink numeric">$23,580</span> to{' '}
              <span className="font-medium numeric" style={{ color: 'var(--success)' }}>$106,900</span>.
            </p>
          </div>
        </div>
      </Section>

      {/* ── CTA ───────────────────────────────────────────────────────────────── */}
      <Section variant="dark">
        <div className="max-w-[560px] mx-auto text-center">
          <h2 className="text-h2-lg font-medium text-white mb-4">
            See the full business loop in action.
          </h2>
          <p className="text-lead mb-10" style={{ color: 'rgba(255,255,255,0.6)' }}>
            Browse live auctions as a dealer, or explore admin-level KPIs and fleet metrics.
          </p>
          <div className="flex gap-3 justify-center flex-wrap">
            <Link
              href="/auctions"
              className="inline-flex items-center gap-2 rounded-md text-body font-medium px-5 py-3 transition-all active:scale-[0.98]"
              style={{ background: '#FFFFFF', color: 'var(--bg-navy)' }}
            >
              Browse auctions <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/admin"
              className="inline-flex items-center gap-2 rounded-md text-body font-medium px-5 py-3 transition-all active:scale-[0.98] text-white"
              style={{ border: '0.5px solid rgba(255,255,255,0.25)' }}
            >
              Admin dashboard
            </Link>
          </div>
        </div>
      </Section>

      {/* ── Footer ────────────────────────────────────────────────────────────── */}
      <footer
        className="py-8 px-10"
        style={{
          background: 'var(--bg-navy)',
          borderTop: '0.5px solid rgba(255,255,255,0.06)',
        }}
      >
        <div className="max-w-[1200px] mx-auto flex items-center justify-between">
          <Logo variant="dark" />
          <p className="text-micro" style={{ color: 'rgba(255,255,255,0.35)' }}>
            © 2025 Consignlane. Investor demo — not for public use.
          </p>
          <div className="flex gap-6">
            {[
              { href: '/auctions', label: 'Auctions' },
              { href: '/dashboard', label: 'Dashboard' },
              { href: '/admin', label: 'Admin' },
              { href: '/dealers', label: 'Dealers' },
            ].map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="text-micro transition-colors hover:text-white"
                style={{ color: 'rgba(255,255,255,0.35)' }}
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </footer>
    </>
  )
}
