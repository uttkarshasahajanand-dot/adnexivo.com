import { useMemo, useState } from 'react'
import { channels, ranges, metrics, getSeries, sum, channelMix, funnelSteps, queryTable } from '../content/mock'
import { TimeChart, Donut, Funnel, Sparkline } from './charts'
import { SampleBadge } from './ui'

function Segmented({ label, options, value, onChange, name }) {
  const onKey = (e) => {
    const i = options.findIndex((o) => o.id === value)
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') onChange(options[(i + 1) % options.length].id)
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') onChange(options[(i - 1 + options.length) % options.length].id)
  }
  return (
    <div role="tablist" aria-label={label} onKeyDown={onKey} className="inline-flex flex-wrap border border-ink-600 bg-ink-900 rounded-ax p-0.5">
      {options.map((o) => {
        const on = o.id === value
        return (
          <button
            key={o.id}
            role="tab"
            id={`${name}-${o.id}`}
            aria-selected={on}
            tabIndex={on ? 0 : -1}
            onClick={() => onChange(o.id)}
            className={`rounded-[2px] px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition ${on ? 'bg-signal text-onsignal' : 'text-ink-300 hover:text-heading'}`}
          >
            {o.label}
          </button>
        )
      })}
    </div>
  )
}

const statusPill = { scale: 'ax-pill-ok', keep: 'ax-pill-info', pause: 'ax-pill-warn', test: 'ax-pill-info' }

export default function DashboardDemo() {
  const [channel, setChannel] = useState('all')
  const [range, setRange] = useState(30)
  const [metric, setMetric] = useState('sessions')
  const [kind, setKind] = useState('line')

  const rows = useMemo(() => getSeries(channel, range), [channel, range])
  const m = metrics.find((x) => x.id === metric)

  return (
    <div className="ax-panel overflow-hidden" id="demo-dashboard">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink-600 px-4 py-3 sm:px-5">
        <div className="flex items-center gap-3">
          <span className="ax-live-dot h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
          <span className="font-mono text-xs uppercase tracking-wider text-heading">Interactive dashboard demo</span>
        </div>
        <SampleBadge>Sample data - not real results</SampleBadge>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink-600 px-4 py-3 sm:px-5">
        <Segmented label="Channel" name="ch" options={channels} value={channel} onChange={setChannel} />
        <Segmented label="Date range" name="rg" options={ranges} value={range} onChange={setRange} />
      </div>

      <div className="grid grid-cols-1 gap-px bg-ink-600 sm:grid-cols-3">
        {metrics.map((mm) => {
          const total = sum(rows, mm.id)
          const active = mm.id === metric
          return (
            <button
              key={mm.id}
              type="button"
              aria-pressed={active}
              onClick={() => setMetric(mm.id)}
              className={`bg-ink-800 p-4 text-left transition hover:bg-ink-700 ${active ? 'shadow-[inset_0_-2px_0_#22d3ee]' : ''}`}
            >
              <span className="font-mono text-[11px] uppercase tracking-wider text-ink-300">{mm.label}</span>
              <span className="mt-1 block text-2xl font-semibold text-heading tabular-nums">{total.toLocaleString()}</span>
              <Sparkline data={rows.map((r) => r[mm.id])} color={active ? '#22d3ee' : '#94a3b8'} label={`${mm.label} sparkline`} />
            </button>
          )
        })}
      </div>

      <div className="grid gap-px bg-ink-600 lg:grid-cols-[1.6fr_1fr]">
        <div className="bg-ink-800 p-4 sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-heading">
              {m.label} <span className="font-normal text-ink-300">- {channels.find((c) => c.id === channel).label}, last {range} days</span>
            </h3>
            <Segmented label="Chart type" name="kd" options={[{ id: 'line', label: 'Line' }, { id: 'bar', label: 'Bar' }]} value={kind} onChange={setKind} />
          </div>
          <TimeChart rows={rows} metric={metric} kind={kind} unitLabel={m.label} />
        </div>
        <div className="space-y-6 bg-ink-800 p-4 sm:p-5">
          <div>
            <h3 className="mb-3 font-mono text-[11px] uppercase tracking-wider text-ink-300">Channel mix (illustrative)</h3>
            <Donut data={channelMix} />
          </div>
        </div>
      </div>

      <div className="grid gap-px bg-ink-600 lg:grid-cols-2">
        <div className="bg-ink-800 p-4 sm:p-5">
          <h3 className="mb-3 font-mono text-[11px] uppercase tracking-wider text-ink-300">Funnel (illustrative, relative scale)</h3>
          <Funnel steps={funnelSteps} />
        </div>
        <div className="overflow-x-auto bg-ink-800 p-4 sm:p-5">
          <h3 className="mb-3 font-mono text-[11px] uppercase tracking-wider text-ink-300">Query clusters (illustrative)</h3>
          <table className="ax-table !text-xs">
            <caption className="sr-only">Illustrative query cluster review, sample data</caption>
            <thead>
              <tr>
                <th scope="col" className="!px-2">Cluster</th>
                <th scope="col" className="!px-2">Margin</th>
                <th scope="col" className="!px-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {queryTable.map((r) => (
                <tr key={r.cluster}>
                  <td className="!px-2 !py-2.5 font-mono text-ink-200">{r.cluster}</td>
                  <td className="!px-2 !py-2.5 text-ink-300">{r.margin}</td>
                  <td className="!px-2 !py-2.5">
                    <span className={`ax-pill ${statusPill[r.status]}`}>{r.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
