'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useRef, useState, useEffect } from 'react'
import { usePersona } from './persona-context'
import { Logo } from '@/components/ui/logo'
import { Car, LayoutDashboard, Users, Gavel, ChevronDown, ShieldCheck } from 'lucide-react'
import { cn } from '@/lib/utils'

export function TopBar() {
  const { persona, setPersona, personas } = usePersona()
  const pathname = usePathname()
  const router = useRouter()
  const isAdmin = persona.type === 'admin'
  const [open, setOpen] = useState(false)
  const switcherRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (switcherRef.current && !switcherRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const nav = isAdmin
    ? [
        { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
        { href: '/admin/inventory', label: 'Inventory', icon: Car },
        { href: '/dealers', label: 'Dealers', icon: Users },
      ]
    : [
        { href: '/dashboard', label: 'My Lot', icon: LayoutDashboard },
        { href: '/auctions', label: 'Auctions', icon: Gavel },
      ]

  return (
    <header
      className="sticky top-0 z-50 w-full"
      style={{
        background: 'var(--bg-card)',
        borderBottom: '0.5px solid var(--border-divider)',
      }}
    >
      <div className="mx-auto flex h-14 max-w-[1200px] items-center gap-8 px-10">
        {/* Logo */}
        <Link href="/" className="shrink-0">
          <Logo />
        </Link>

        {/* Nav — centered */}
        <nav className="flex-1 flex items-center justify-center gap-1">
          {nav.map(({ href, label, icon: Icon }) => {
            const active = pathname === href || pathname.startsWith(href + '/')
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  'flex items-center gap-1.5 rounded-md px-3 py-1.5 text-body transition-colors',
                  active
                    ? 'bg-soft text-ink font-medium'
                    : 'text-ink-secondary hover:text-ink hover:bg-soft'
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                {label}
              </Link>
            )
          })}
        </nav>

        {/* Persona switcher */}
        <div className="relative shrink-0" ref={switcherRef}>
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center gap-1.5 rounded-md px-3 py-1.5 text-body transition-colors hover:bg-soft"
            style={{ border: '0.5px solid var(--border-card)' }}
          >
            {persona.type === 'admin' ? (
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--brand)' }} />
            ) : (
              <Car className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--success)' }} />
            )}
            <span className="text-micro text-ink-tertiary">Viewing as</span>
            <span className="text-body font-medium text-ink">{persona.label}</span>
            <ChevronDown className="h-3.5 w-3.5 text-ink-muted" />
          </button>

          {open && (
            <div
              className="absolute right-0 top-full mt-1 min-w-[220px] rounded-xl py-1 z-50"
              style={{
                background: 'var(--bg-card)',
                border: '0.5px solid var(--border-card)',
                boxShadow: '0 4px 20px rgba(10,22,40,0.06)',
              }}
            >
              <p className="px-3 pt-2 pb-1.5 text-micro uppercase tracking-[0.05em] text-ink-tertiary font-medium">
                Switch persona
              </p>
              {personas.map((p) => (
                <button
                  key={p.label}
                  onClick={() => {
                    setPersona(p)
                    setOpen(false)
                    router.push(p.type === 'admin' ? '/admin' : '/dashboard')
                  }}
                  className={cn(
                    'w-full flex items-center gap-2 px-3 py-2 text-body text-left transition-colors',
                    persona.label === p.label
                      ? 'bg-soft text-ink font-medium'
                      : 'text-ink-secondary hover:bg-soft hover:text-ink'
                  )}
                >
                  {p.type === 'admin' ? (
                    <ShieldCheck className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--brand)' }} />
                  ) : (
                    <Car className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--success)' }} />
                  )}
                  {p.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
