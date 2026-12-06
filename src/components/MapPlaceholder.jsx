// Abstract "region" placeholder — a soft blob with a few seeded hotspot dots.
// Deliberately not a real map; always labelled as illustrative wherever it's used.
function seededRand(seed) {
  let s = 0
  for (let i = 0; i < seed.length; i++) s = (s * 31 + seed.charCodeAt(i)) >>> 0
  return function () {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
}

function MapPlaceholder({ seed, color }) {
  const rnd = seededRand(seed)
  const dots = Array.from({ length: 4 }, () => ({
    x: 26 + rnd() * 148,
    y: 20 + rnd() * 80,
  }))

  return (
    <svg viewBox="0 0 200 120" aria-hidden="true">
      <path
        d="M20,60 C10,30 40,10 80,14 C120,18 130,-4 160,18 C190,38 188,70 168,86 C148,102 120,96 96,104 C64,114 30,98 20,60 Z"
        fill={color}
        opacity="0.14"
        stroke={color}
        strokeWidth="1.4"
        strokeOpacity="0.55"
      />
      {dots.map((d, i) => (
        <g key={i}>
          <circle cx={d.x.toFixed(1)} cy={d.y.toFixed(1)} r="4" fill={color} opacity="0.9" />
          <circle cx={d.x.toFixed(1)} cy={d.y.toFixed(1)} r="10" fill={color} opacity="0.16" />
        </g>
      ))}
    </svg>
  )
}

export default MapPlaceholder
