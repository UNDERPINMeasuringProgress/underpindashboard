import { useMemo } from 'react'

// Stylized hex-grid "cartogram" standing in for a real choropleth map.
// There's no geographic boundary data wired up (no GeoJSON/TopoJSON, no
// mapping library) — this just gives the page the right look and feel.
// Swap it for a real Leaflet/D3 map once you have EU NUTS region data.

const WIDTH = 620
const HEIGHT = 520
const HEX_SIZE = 12.5

const LANDMASSES = [
  { cx: 330, cy: 265, rx: 190, ry: 140 }, // mainland Europe
  { cx: 330, cy: 90, rx: 65, ry: 110 }, // Scandinavia
  { cx: 145, cy: 185, rx: 55, ry: 68 }, // British Isles
  { cx: 155, cy: 335, rx: 68, ry: 58 }, // Iberia
  { cx: 340, cy: 365, rx: 26, ry: 65 }, // Italy
]

function isLand(x, y) {
  return LANDMASSES.some(({ cx, cy, rx, ry }) => {
    const dx = (x - cx) / rx
    const dy = (y - cy) / ry
    return dx * dx + dy * dy <= 1
  })
}

function hexPoints(cx, cy, size) {
  const pts = []
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 180) * (60 * i - 30)
    pts.push(`${(cx + size * Math.cos(angle)).toFixed(1)},${(cy + size * Math.sin(angle)).toFixed(1)}`)
  }
  return pts.join(' ')
}

// Buckets mirror the legend: darkest = most protected, gray = no data.
function bucketColor(value, noData) {
  if (noData) return '#e2e6ee'
  if (value > 90) return '#1c4f8a'
  if (value > 70) return '#3574b8'
  if (value > 40) return '#5fa3c4'
  if (value > 20) return '#b9dcc9'
  return '#f3e6a8'
}

// Optional `pin` = { x, y, label } in the same 620x520 viewBox — draws a
// marker + label pointing at a specific region, used when Map View has an
// applied region filter to show from Overview. `ariaLabel` lets the caller
// describe whichever indicator is currently selected.
function EuropeMosaic({ pin, ariaLabel }) {
  const hexes = useMemo(() => {
    const hexWidth = Math.sqrt(3) * HEX_SIZE
    const hexHeight = 2 * HEX_SIZE
    const cols = Math.ceil(WIDTH / hexWidth) + 2
    const rows = Math.ceil(HEIGHT / (hexHeight * 0.75)) + 2
    const list = []

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = hexWidth * (c + (r % 2 === 0 ? 0 : 0.5))
        const y = hexHeight * 0.75 * r
        if (!isLand(x, y)) continue

        // Smooth pseudo-random field so nearby hexes share similar values,
        // like real regional data tends to cluster.
        const value =
          50 +
          32 * Math.sin(r * 0.32 + c * 0.21) +
          22 * Math.cos(c * 0.27 - r * 0.18) +
          10 * Math.sin((r + c) * 0.12)
        const clamped = Math.max(0, Math.min(100, value))
        const noData = (r * 7 + c * 13) % 29 === 0

        list.push({
          key: `${r}-${c}`,
          points: hexPoints(x, y, HEX_SIZE - 0.8),
          fill: bucketColor(clamped, noData),
        })
      }
    }

    return list
  }, [])

  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      className="europe-mosaic"
      role="img"
      aria-label={ariaLabel || 'Stylized map of Europe with regions shaded by the selected indicator'}
    >
      <rect width={WIDTH} height={HEIGHT} fill="#dceefb" />
      {hexes.map((hex) => (
        <polygon key={hex.key} points={hex.points} fill={hex.fill} stroke="#ffffff" strokeWidth="1" />
      ))}
      {pin && (
        <g className="europe-mosaic__pin" transform={`translate(${pin.x}, ${pin.y})`}>
          <circle r="14" fill="#5b4fd6" fillOpacity="0.22" />
          <circle r="6" fill="#5b4fd6" stroke="#ffffff" strokeWidth="2" />
          <text x="0" y="-20" textAnchor="middle" className="europe-mosaic__pin-label">
            {pin.label}
          </text>
        </g>
      )}
    </svg>
  )
}

export default EuropeMosaic
