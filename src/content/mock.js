// SAMPLE DATA ONLY. Everything here is generated in the browser to demonstrate the
// dashboard layout. None of it represents real client results.

export const channels = [
  { id: 'all', label: 'All channels' },
  { id: 'search', label: 'Search' },
  { id: 'social', label: 'Social' },
  { id: 'onsite', label: 'On-site' },
  { id: 'organic', label: 'Organic' },
]

export const ranges = [
  { id: 7, label: '7D' },
  { id: 30, label: '30D' },
  { id: 90, label: '90D' },
]

export const metrics = [
  { id: 'sessions', label: 'Sessions', unit: '' },
  { id: 'conversions', label: 'Conversions', unit: '' },
  { id: 'revenue', label: 'Revenue index', unit: '' },
]

const profile = {
  search: { base: 60, wave: 0.18, phase: 0.4, conv: 0.04, rev: 1.3 },
  social: { base: 45, wave: 0.28, phase: 1.7, conv: 0.025, rev: 0.9 },
  onsite: { base: 30, wave: 0.12, phase: 2.6, conv: 0.05, rev: 1.7 },
  organic: { base: 38, wave: 0.15, phase: 3.5, conv: 0.03, rev: 1.0 },
}

const noise = (i, seed) => {
  const x = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453
  return x - Math.floor(x)
}

const one = (key, p, days) =>
  Array.from({ length: days }, (_, i) => {
    const trend = 1 + (i / days) * 0.14
    const season = 1 + p.wave * Math.sin(i / 2.2 + p.phase)
    const sessions = Math.round(p.base * trend * season * (0.9 + noise(i, p.phase) * 0.2) * 10)
    const conversions = Math.round(sessions * p.conv * (0.85 + noise(i + 40, p.phase) * 0.3))
    const revenue = Math.round(conversions * p.rev * 10 * (0.9 + noise(i + 80, p.phase) * 0.2)) / 10
    return { sessions, conversions, revenue }
  })

export function getSeries(channel, days) {
  const keys = channel === 'all' ? Object.keys(profile) : [channel]
  const parts = keys.map((k) => one(k, profile[k], days))
  return Array.from({ length: days }, (_, i) => {
    const row = parts.reduce(
      (a, p) => ({ sessions: a.sessions + p[i].sessions, conversions: a.conversions + p[i].conversions, revenue: a.revenue + p[i].revenue }),
      { sessions: 0, conversions: 0, revenue: 0 },
    )
    return { ...row, revenue: Math.round(row.revenue), label: `D-${days - i}` }
  })
}

export const sum = (rows, key) => rows.reduce((a, r) => a + r[key], 0)

export const channelMix = [
  { id: 'search', label: 'Search', value: 34 },
  { id: 'social', label: 'Social', value: 24 },
  { id: 'onsite', label: 'On-site', value: 22 },
  { id: 'organic', label: 'Organic', value: 20 },
]

export const funnelSteps = [
  { label: 'Ad impressions', value: 100 },
  { label: 'Clicks', value: 46 },
  { label: 'Landing sessions', value: 38 },
  { label: 'Engaged sessions', value: 24 },
  { label: 'Conversions', value: 9 },
]

export const queryTable = [
  { cluster: 'cluster-a / informational', clicks: 'high', margin: 'positive', status: 'scale' },
  { cluster: 'cluster-b / comparison', clicks: 'medium', margin: 'positive', status: 'keep' },
  { cluster: 'cluster-c / broad', clicks: 'high', margin: 'negative', status: 'pause' },
  { cluster: 'cluster-d / long-tail', clicks: 'low', margin: 'unclear', status: 'test' },
]
