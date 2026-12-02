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

export default function Logo({ variant = 'light', size = 32, className = '' }) {
  const c = palettes[variant] || palettes.light
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`} aria-label="Adnexivo">
      <LogoMark variant={variant} size={size} />
      <span
        aria-hidden="true"
        className="font-sans font-bold leading-none tracking-[0.14em]"
        style={{ color: c.ink, fontSize: size * 0.56 }}
      >
        ADNE<span style={{ color: c.accent }}>X</span>IVO
      </span>
    </span>
  )
}
