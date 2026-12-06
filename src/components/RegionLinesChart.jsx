// Multi-region line chart for real data. Unlike the old placeholder CompareChart
// (fixed 0-100 axis), the value axis is fitted to the data, years are labelled
// sparsely, and missing years leave a gap in the line instead of a bad point.
// Click a line to select it; hover a dot for the exact value.

function niceTicks(min, max, target = 5) {
  const span = max - min || Math.abs(max) || 1
  const raw = span / target
  const power = 10 ** Math.floor(Math.log10(raw))
  const step = [1, 2, 2.5, 5, 10].map((m) => m * power).find((s) => s >= raw)
  const start = Math.floor(min / step) * step
  const end = Math.ceil(max / step) * step
  const ticks = []
  for (let v = start; v <= end + step / 1e6; v += step) ticks.push(Number(v.toFixed(10)))
  const decimals = (String(Number(step.toFixed(6))).split('.')[1] || '').length
  return { ticks, decimals }
}

function segments(values) {
  const out = []
  let current = []
  values.forEach((v, i) => {
    if (v === null) {
      if (current.length) out.push(current)
      current = []
    } else {
      current.push(i)
    }
  })
  if (current.length) out.push(current)
  return out
}

function RegionLinesChart({ years, series, unit, decimals = 1, labelFor, selectedKey, onSelectSeries, height = 360, showValues = false }) {
  const width = 1000
  const padding = { top: showValues ? 30 : 16, right: 16, bottom: 34, left: 56 }
  const innerWidth = width - padding.left - padding.right
  const innerHeight = height - padding.top - padding.bottom

  const all = series.flatMap((s) => s.values).filter((v) => v !== null)
  if (!all.length || years.length < 1) return null
  const { ticks, decimals: tickDecimals } = niceTicks(Math.min(...all), Math.max(...all))
  const yMin = ticks[0]
  const yMax = ticks[ticks.length - 1]

  const xFor = (i) => padding.left + (years.length === 1 ? 0.5 : i / (years.length - 1)) * innerWidth
  const yFor = (v) => padding.top + (1 - (v - yMin) / (yMax - yMin || 1)) * innerHeight
  const yearStep = years.length <= 8 ? 1 : Math.ceil((years.length - 1) / 7)

  return (
    <svg
      width="100%"
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={unit ? `Values by region over time (${unit})` : 'Values by region over time'}
    >
      {ticks.map((tick) => (
        <g key={tick}>
          <line
            x1={padding.left}
            x2={width - padding.right}
            y1={yFor(tick)}
            y2={yFor(tick)}
            stroke="#e9edf5"
            strokeWidth="1"
          />
          <text x={padding.left - 10} y={yFor(tick) + 4} textAnchor="end" fontSize="12" fill="#8b96a8">
            {tick.toFixed(tickDecimals)}
          </text>
        </g>
      ))}

      {years.map((year, i) =>
        i % yearStep === 0 ? (
          <text key={year} x={xFor(i)} y={height - 10} textAnchor="middle" fontSize="12" fill="#8b96a8">
            {year}
          </text>
        ) : null
      )}

      {series.map((s) => {
        const isSelected = selectedKey === s.key
        const isDimmed = Boolean(selectedKey) && !isSelected
        const opacity = isDimmed ? 0.28 : 1
        return (
          <g
            key={s.key}
            onClick={() => onSelectSeries?.(s.key)}
            style={{ cursor: onSelectSeries ? 'pointer' : 'default' }}
          >
            {segments(s.values).map((indexes) => {
              const points = indexes.map((i) => `${xFor(i)},${yFor(s.values[i])}`).join(' ')
              return (
                <g key={indexes[0]}>
                  {onSelectSeries && <polyline points={points} fill="none" stroke="transparent" strokeWidth="20" />}
                  <polyline
                    points={points}
                    fill="none"
                    stroke={s.color}
                    strokeWidth={isSelected ? 4 : 2.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity={opacity}
                  />
                </g>
              )
            })}
            {showValues &&
              s.values.map((v, i) =>
                v === null || (years.length > 14 && i % yearStep !== 0 && i !== years.length - 1) ? null : (
                  <text
                    key={`label-${years[i]}`}
                    x={xFor(i)}
                    y={yFor(v) - 11}
                    textAnchor="middle"
                    fontSize="13"
                    fontWeight="600"
                    fill="#394150"
                  >
                    {v.toFixed(decimals)}
                  </text>
                )
              )}
            {s.values.map((v, i) =>
              v === null ? null : (
                <circle
                  key={years[i]}
                  cx={xFor(i)}
                  cy={yFor(v)}
                  r={isSelected ? 4.5 : 3.5}
                  fill="#ffffff"
                  stroke={s.color}
                  strokeWidth="2"
                  opacity={opacity}
                >
                  <title>{`${labelFor ? labelFor(s.key) : s.key}, ${years[i]}: ${v.toFixed(decimals)} ${unit || ''}`}</title>
                </circle>
              )
            )}
          </g>
        )
      })}
    </svg>
  )
}

export default RegionLinesChart
