// Minimal hand-rolled SVG charts so the project has no charting-library
// dependency. Swap these for a real library once there's live data to plot.

import { useEffect, useState } from 'react'

function scale(values, size, padding = 4) {
  const min = Math.min(...values)
  const max = Math.max(...values)
  const range = max - min || 1
  return values.map((v, i) => {
    const x = (i / (values.length - 1)) * (size.width - padding * 2) + padding
    const y =
      size.height -
      padding -
      ((v - min) / range) * (size.height - padding * 2)
    return [x, y]
  })
}

export function Sparkline({ data, width = 72, height = 26, color = '#2f6fb0' }) {
  const points = scale(data, { width, height })
  const path = points.map(([x, y]) => `${x},${y}`).join(' ')

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
      <polyline points={path} fill="none" stroke={color} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function TrendChart({
  data,
  width = 460,
  height = 210,
  highlightIndex,
  highlightLabel,
  gradientId = 'trend',
  lineFrom = '#378add',
  lineTo = '#7f77dd',
  dotStroke = '#2f6fb0',
  highlightBg = '#1c2430',
}) {
  const values = data.map((d) => d.value)
  const points = scale(values, { width, height }, 16)
  const linePath = points.map(([x, y]) => `${x},${y}`).join(' ')
  const areaPath = `M${points[0][0]},${height} L${linePath} L${points[points.length - 1][0]},${height} Z`
  const fillId = `${gradientId}Fill`
  const lineId = `${gradientId}Line`

  return (
    <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" role="img" aria-label="Trend over time">
      <defs>
        <linearGradient id={fillId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={lineTo} stopOpacity="0.2" />
          <stop offset="100%" stopColor={lineFrom} stopOpacity="0" />
        </linearGradient>
        <linearGradient id={lineId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={lineFrom} />
          <stop offset="100%" stopColor={lineTo} />
        </linearGradient>
      </defs>
      <path d={areaPath} fill={`url(#${fillId})`} />
      <polyline points={linePath} fill="none" stroke={`url(#${lineId})`} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {points.map(([x, y], i) => (
        <circle key={data[i].label ?? i} cx={x} cy={y} r={i === highlightIndex ? 5 : 3.5} fill="#ffffff" stroke={dotStroke} strokeWidth="2" />
      ))}
      {typeof highlightIndex === 'number' && (
        <g transform={`translate(${points[highlightIndex][0]}, ${points[highlightIndex][1] - 26})`}>
          <rect x="-16" y="-11" width="32" height="22" rx="6" fill={highlightBg} />
          <text x="0" y="4" textAnchor="middle" fontSize="10" fill="#ffffff">
            {highlightLabel}
          </text>
        </g>
      )}
      {data.map((d, i) => (
        <text key={d.label ?? i} x={points[i][0]} y={height - 2} textAnchor="middle" fontSize="10" fill="#7c8aa0">
          {d.label}
        </text>
      ))}
    </svg>
  )
}


// Animated circular counter, similar to the count-up stat rings you see on
// climate-programme sites. `progress` (0-100) controls how much of the ring
// fills in; omit it (or pass a solid variant) for a plain gradient badge.
export function CountRing({
  value,
  prefix = '',
  suffix = '',
  progress,
  label,
  size = 72,
  strokeWidth = 6,
  gradientId = 'countRingGradient',
  colorFrom = '#378add',
  colorTo = '#7f77dd',
}) {
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (prefersReducedMotion) {
      setDisplay(value)
      return
    }

    let raf
    const duration = 1100
    const start = performance.now()

    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - t, 3)
      setDisplay(Math.round(eased * value))
      if (t < 1) raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [value])

  if (typeof progress !== 'number') {
    return (
      <div className="count-ring count-ring--solid" style={{ width: size, height: size }}>
        <span className="count-ring__value">{label}</span>
      </div>
    )
  }

  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference * (1 - progress / 100)

  return (
    <div className="count-ring" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={colorFrom} />
            <stop offset="100%" stopColor={colorTo} />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#e4e9f2" strokeWidth={strokeWidth} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </svg>
      <span className="count-ring__value">
        {prefix}
        {display}
        {suffix}
      </span>
    </div>
  )
}

// Multi-line chart with a fixed y-axis (0..100) and labeled gridlines, used
// by the Compare page to plot one adaptation-progress curve per example
// region. `series` is an array of { key, data: number[], color }; all series
// must share the same length as `years`. Pass `selectedKey` + `onSelectSeries`
// to make lines (and their hit areas) clickable -- clicking a line calls
// onSelectSeries(key) and dims the other lines so the chosen one stands out.
export function CompareChart({ years, series, height = 360, selectedKey, onSelectSeries }) {
  const width = 1000
  const padding = { top: 16, right: 16, bottom: 34, left: 40 }
  const yMin = 0
  const yMax = 100
  const yTicks = [100, 80, 60, 40, 20, 0]

  const innerWidth = width - padding.left - padding.right
  const innerHeight = height - padding.top - padding.bottom

  const xForIndex = (i) => padding.left + (i / (years.length - 1)) * innerWidth
  const yForValue = (v) =>
    padding.top + (1 - (v - yMin) / (yMax - yMin)) * innerHeight

  return (
    <svg
      width="100%"
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      role="img"
      aria-label="Adaptation progress by region over time"
    >
      {yTicks.map((tick) => (
        <g key={tick}>
          <line
            x1={padding.left}
            x2={width - padding.right}
            y1={yForValue(tick)}
            y2={yForValue(tick)}
            stroke={tick === 0 ? '#c7d0e0' : '#e9edf5'}
            strokeWidth="1"
          />
          <text x={padding.left - 10} y={yForValue(tick) + 4} textAnchor="end" fontSize="11" fill="#8b96a8">
            {tick}
          </text>
        </g>
      ))}

      {years.map((year, i) => (
        <text key={year} x={xForIndex(i)} y={height - 10} textAnchor="middle" fontSize="11" fill="#8b96a8">
          {year}
        </text>
      ))}

      {series.map((s) => {
        const linePoints = s.data.map((v, i) => `${xForIndex(i)},${yForValue(v)}`).join(' ')
        const isSelected = selectedKey === s.key
        const isDimmed = Boolean(selectedKey) && !isSelected
        return (
          <g
            key={s.key}
            onClick={() => onSelectSeries?.(s.key)}
            style={{ cursor: onSelectSeries ? 'pointer' : 'default' }}
          >
            {onSelectSeries && (
              <polyline points={linePoints} fill="none" stroke="transparent" strokeWidth="20" />
            )}
            <polyline
              points={linePoints}
              fill="none"
              stroke={s.color}
              strokeWidth={isSelected ? '4' : '2.5'}
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={isDimmed ? 0.28 : 1}
            />
            {s.data.map((v, i) => (
              <circle
                key={i}
                cx={xForIndex(i)}
                cy={yForValue(v)}
                r={isSelected ? '5' : '4'}
                fill="#ffffff"
                stroke={s.color}
                strokeWidth="2.5"
                opacity={isDimmed ? 0.28 : 1}
              />
            ))}
          </g>
        )
      })}
    </svg>
  )
}
