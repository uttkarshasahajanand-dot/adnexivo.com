const palettes = {
  color: { ink: '#0b1b34', accent: '#0891b2' },
  light: { ink: '#ffffff', accent: '#22d3ee' },
}

export function LogoMark({ variant = 'light', size = 32, className = '' }) {
  const c = palettes[variant] || palettes.light
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} role="img" aria-label="Adnexivo mark">
      <path d="M13 54 32 14l19 40" fill="none" stroke={c.ink} strokeWidth="7" strokeLinejoin="miter" strokeLinecap="square" />
      <rect x="21" y="41" width="22" height="6" fill={c.accent} />
      <rect x="28.5" y="6" width="7" height="7" fill={c.accent} />
    </svg>
  )
}

// Brand logo: the designer-provided SVG (/image/adnexivo-logo.svg), shown at its native 4859:1196 proportions.
// The size prop is kept from the old API; the image height is size * 1.25 and the width follows the aspect ratio.
const LOGO_RATIO = 4859 / 1196

export default function Logo({ size = 32, className = '' }) {
  const height = Math.round(size * 1.25)
  return (
    <img
      src="/image/adnexivo-logo.svg"
      alt="Adnexivo"
      width={Math.round(height * LOGO_RATIO)}
      height={height}
      className={`block w-auto max-w-none ${className}`}
      style={{ height }}
      decoding="async"
    />
  )
}
