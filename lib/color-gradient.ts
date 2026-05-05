// Maps an exterior color name to a CSS gradient pair for placeholder thumbnails.
// Intentional look: premium wholesale platforms use color-matched backgrounds.

interface ColorTheme {
  bg: string       // tailwind gradient classes
  accent: string   // text/icon color
  dot: string      // dot indicator color
}

export function colorTheme(exteriorColor: string): ColorTheme {
  const n = exteriorColor.toLowerCase()

  if (n.includes('black') || n.includes('midnight') || n.includes('jet') || n.includes('diamond') || n.includes('mosaic'))
    return { bg: 'from-[#0a0d14] to-[#1a1f2e]', accent: '#475569', dot: '#334155' }

  if (n.includes('white') || n.includes('summit') || n.includes('oxford') || n.includes('alpine') || n.includes('pure'))
    return { bg: 'from-[#1e293b] to-[#334155]', accent: '#94a3b8', dot: '#64748b' }

  if (n.includes('red') || n.includes('race') || n.includes('grabber') || n.includes('radiant'))
    return { bg: 'from-[#3b0a0a] to-[#5c1a1a]', accent: '#fca5a5', dot: '#ef4444' }

  if (n.includes('blue') || n.includes('blueprint') || n.includes('cavalry') || n.includes('deep blue') || n.includes('boost'))
    return { bg: 'from-[#0c1a40] to-[#1a2f60]', accent: '#93c5fd', dot: '#3b82f6' }

  if (n.includes('gray') || n.includes('grey') || n.includes('silver') || n.includes('nebula') || n.includes('sonic') || n.includes('lunar') || n.includes('celestial') || n.includes('shimmering') || n.includes('gun'))
    return { bg: 'from-[#1c2333] to-[#2d3748]', accent: '#94a3b8', dot: '#64748b' }

  if (n.includes('green') || n.includes('army'))
    return { bg: 'from-[#052e16] to-[#0f3d20]', accent: '#86efac', dot: '#22c55e' }

  if (n.includes('cognac') || n.includes('rioja') || n.includes('amber') || n.includes('brown'))
    return { bg: 'from-[#3c1a00] to-[#5c2c00]', accent: '#fdba74', dot: '#f97316' }

  if (n.includes('iridescent') || n.includes('pearl'))
    return { bg: 'from-[#1e1b4b] to-[#312e81]', accent: '#c4b5fd', dot: '#8b5cf6' }

  // default: slate
  return { bg: 'from-[#1e293b] to-[#334155]', accent: '#64748b', dot: '#475569' }
}
