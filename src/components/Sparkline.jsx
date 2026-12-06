// Mini trend chart — a line with a soft area fill and an emphasized endpoint,
// colored by whether the trend is a good or bad outcome for this metric.
function Sparkline({ values, good }) {
  const w = 130
  const h = 40
  const pad = 4
  const min = Math.min(...values)
  const max = Math.max(...values)
  const range = max - min || 1
  const stepX = (w - 2 * pad) / (values.length - 1)
  const pts = values.map((v, i) => [pad + i * stepX, pad + (1 - (v - min) / range) * (h - 2 * pad)])
  const lineD = pts.map((p, i) => (i === 0 ? 'M' : 'L') + p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ')
  const last = pts[pts.length - 1]
  const first = pts[0]
  const areaD = lineD + ` L${last[0].toFixed(1)},${h - pad} L${first[0].toFixed(1)},${h - pad} Z`
  const color = good ? 'var(--color-success)' : 'var(--color-danger)'

  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" height="40" preserveAspectRatio="none" aria-hidden="true">
      <path d={areaD} fill={color} opacity="0.14" stroke="none" />
      <path d={lineD} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={last[0].toFixed(1)} cy={last[1].toFixed(1)} r="3.2" fill={color} />
    </svg>
  )
}

export default Sparkline
