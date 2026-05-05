interface LogoProps {
  variant?: 'light' | 'dark'
  className?: string
}

export function Logo({ variant = 'light', className }: LogoProps) {
  const isDark = variant === 'dark'
  return (
    <div className={`flex items-center gap-2.5 ${className ?? ''}`}>
      <div
        style={{
          width: 22,
          height: 22,
          borderRadius: 5,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: isDark ? 'rgba(255,255,255,0.9)' : 'var(--bg-navy)',
          flexShrink: 0,
        }}
      >
        <div
          style={{
            width: 8,
            height: 8,
            borderRadius: 1,
            background: 'var(--brand)',
          }}
        />
      </div>
      <span
        style={{
          fontSize: 16,
          fontWeight: 500,
          letterSpacing: '-0.01em',
          color: isDark ? '#FFFFFF' : 'var(--text-primary)',
        }}
      >
        Consignlane
      </span>
    </div>
  )
}
