import { useState, useRef } from 'react'

const CYAN = '#22d3ee'
const BLUE = '#3b82f6'
const AMBER = '#f5a524'
export const palette = [CYAN, BLUE, AMBER, '#8b9dc3']

export function Sparkline({ data, color = CYAN, height = 36, label = 'Trend sparkline' }) {
  const w = 120
  const max = Math.max(...data)
  const min = Math.min(...data)
  const pts = data.map((d, i) => [(i / (data.length - 1)) * w, height - 3 - ((d - min) / (max - min || 1)) * (height - 6)])
  const line = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')
  return (
    <svg viewBox={`0 0 ${w} ${height}`} className="h-9 w-full" preserveAspectRatio="none" role="img" aria-label={label}>
      <path d={`${line} L${w},${height} L0,${height} Z`} fill={color} opacity="0.12" />
      <path d={line} fill="none" stroke={color} strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

export function TimeChart({ rows, metric, kind = 'line', unitLabel }) {
  const [hover, setHover] = useState(null)
  const ref = useRef(null)
  const W = 640
  const H = 240
  const pad = { l: 44, r: 12, t: 14, b: 26 }
  const vals = rows.map((r) => r[metric])
  const max = Math.max(...vals) * 1.08
  const iw = W - pad.l - pad.r
  const ih = H - pad.t - pad.b
  const x = (i) => pad.l + (kind === 'bar' ? (i + 0.5) / rows.length : i / (rows.length - 1)) * iw
  const y = (val) => pad.t + ih - (val / max) * ih
  const line = vals.map((val, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(val).toFixed(1)}`).join(' ')
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => t * max)
  const step = Math.max(1, Math.ceil(rows.length / 6))
  const bw = Math.max(2, (iw / rows.length) * 0.62)

  const move = (e) => {
    const box = ref.current.getBoundingClientRect()
    const px = ((e.clientX - box.left) / box.width) * W
    const idx = Math.round(((px - pad.l) / iw) * (kind === 'bar' ? rows.length : rows.length - 1) - (kind === 'bar' ? 0.5 : 0))
    setHover(Math.min(rows.length - 1, Math.max(0, idx)))
  }
  const key = (e) => {
    if (e.key === 'ArrowRight') setHover((h) => Math.min(rows.length - 1, (h ?? -1) + 1))
    if (e.key === 'ArrowLeft') setHover((h) => Math.max(0, (h ?? rows.length) - 1))
    if (e.key === 'Escape') setHover(null)
  }
  const h = hover != null ? hover : null

  return (
    <div className="relative">
      <svg
        ref={ref}
        viewBox={`0 0 ${W} ${H}`}
        className="h-auto w-full touch-pan-y"
        role="img"
        tabIndex={0}
        aria-label={`${unitLabel} over ${rows.length} days, sample data. Use left and right arrow keys to inspect values.`}
        onPointerMove={move}
        onPointerLeave={() => setHover(null)}
        onKeyDown={key}
        onBlur={() => setHover(null)}
      >
        {ticks.map((t, i) => (
          <g key={i}>
            <line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} stroke="#e2e8f0" strokeWidth="1" strokeDasharray={i ? '3 4' : ''} />
            <text x={pad.l - 8} y={y(t) + 3} textAnchor="end" fontSize="10" fill="#64748b" fontFamily="JetBrains Mono, monospace">
              {Math.round(t)}
            </text>
          </g>
        ))}
        {rows.map((r, i) =>
          i % step === 0 ? (
            <text key={i} x={x(i)} y={H - 8} textAnchor="middle" fontSize="10" fill="#64748b" fontFamily="JetBrains Mono, monospace">
              {r.label}
            </text>
          ) : null,
        )}
        {kind === 'line' ? (
          <>
            <defs>
              <linearGradient id="tc-fill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor={CYAN} stopOpacity="0.28" />
                <stop offset="1" stopColor={CYAN} stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d={`${line} L${x(rows.length - 1)},${pad.t + ih} L${x(0)},${pad.t + ih} Z`} fill="url(#tc-fill)" />
            <path d={line} fill="none" stroke={CYAN} strokeWidth="2" strokeLinejoin="round" />
          </>
        ) : (
          vals.map((val, i) => <rect key={i} x={x(i) - bw / 2} y={y(val)} width={bw} height={pad.t + ih - y(val)} fill={h === i ? CYAN : BLUE} opacity={h === i || h == null ? 1 : 0.55} rx="1" />)
        )}
        {h != null && (
          <g>
            <line x1={x(h)} x2={x(h)} y1={pad.t} y2={pad.t + ih} stroke={CYAN} strokeWidth="1" strokeDasharray="3 3" />
            {kind === 'line' && <circle cx={x(h)} cy={y(vals[h])} r="4.5" fill="#ffffff" stroke={CYAN} strokeWidth="2" />}
          </g>
        )}
      </svg>
      <div className="pointer-events-none mt-2 h-6 font-mono text-xs text-ink-300" aria-live="polite">
        {h != null ? (
          <span>
            <span className="text-signal-ink">{rows[h].label}</span> &nbsp; {unitLabel}: <span className="text-heading">{vals[h].toLocaleString()}</span>
          </span>
        ) : (
          <span>Hover or focus the chart to inspect a day.</span>
        )}
      </div>
    </div>
  )
}

export function Donut({ data, size = 150 }) {
  const total = data.reduce((a, d) => a + d.value, 0)
  const r = 54
  const c = 2 * Math.PI * r
  let acc = 0
  return (
    <div className="flex flex-wrap items-center gap-6">
      <svg viewBox="0 0 140 140" width={size} height={size} role="img" aria-label={`Illustrative channel mix: ${data.map((d) => `${d.label} ${d.value} percent`).join(', ')}. Sample data.`}>
        <g transform="rotate(-90 70 70)">
          {data.map((d, i) => {
            const len = (d.value / total) * c
            const el = <circle key={d.id} cx="70" cy="70" r={r} fill="none" stroke={palette[i % palette.length]} strokeWidth="16" strokeDasharray={`${len - 2} ${c - len + 2}`} strokeDashoffset={-acc} />
            acc += len
            return el
          })}
        </g>
        <text x="70" y="68" textAnchor="middle" fill="#07101f" fontSize="13" fontWeight="600" fontFamily="JetBrains Mono, monospace">
          MIX
        </text>
        <text x="70" y="83" textAnchor="middle" fill="#64748b" fontSize="8" fontFamily="JetBrains Mono, monospace">
          SAMPLE
        </text>
      </svg>
      <ul className="space-y-2 text-sm">
        {data.map((d, i) => (
          <li key={d.id} className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5" style={{ background: palette[i % palette.length] }} />
            <span className="text-ink-200">{d.label}</span>
            <span className="ml-auto pl-4 font-mono text-xs text-ink-300">{d.value}%</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Funnel({ steps }) {
  const max = steps[0].value
  return (
    <ol className="space-y-2" aria-label="Illustrative funnel, sample data">
      {steps.map((s, i) => (
        <li key={s.label} className="grid grid-cols-[110px_1fr_auto] items-center gap-3 text-xs sm:grid-cols-[130px_1fr_auto]">
          <span className="text-ink-300">{s.label}</span>
          <span className="h-5 bg-ink-700">
            <span className="block h-full transition-all duration-500" style={{ width: `${(s.value / max) * 100}%`, background: palette[i % 2] , opacity: 1 - i * 0.12 }} />
          </span>
          <span className="w-8 text-right font-mono text-ink-200">{s.value}</span>
        </li>
      ))}
    </ol>
  )
}
