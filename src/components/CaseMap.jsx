import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { CASE_REGION_COORDINATES } from '../data/caseRegionCoordinates.js'

// Small satellite map of the region of a case study (replaces the old
// illustrative placeholder). The marker shows the region, not an exact site.
function CaseMap({ region, color = '#f0672d' }) {
  const ref = useRef(null)
  const spot = CASE_REGION_COORDINATES[region]

  useEffect(() => {
    if (!spot || !ref.current) return undefined
    const map = L.map(ref.current, { scrollWheelZoom: false, zoomControl: true, attributionControl: true }).setView(
      [spot.lat, spot.lon],
      spot.zoom
    )
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 18,
      attribution: 'Imagery &copy; Esri, Maxar, Earthstar Geographics',
    }).addTo(map)
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 18,
    }).addTo(map)
    L.circleMarker([spot.lat, spot.lon], {
      radius: 10,
      fillColor: color,
      fillOpacity: 1,
      color: '#ffffff',
      weight: 3,
    })
      .bindTooltip(region)
      .addTo(map)
    // The map sits in a panel that can still be laying out: recompute its size.
    setTimeout(() => map.invalidateSize(), 0)
    return () => map.remove()
  }, [spot, region, color])

  if (!spot) return null
  return <div ref={ref} className="case-map" />
}

export default CaseMap
