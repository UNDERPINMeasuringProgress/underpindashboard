import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

const NO_DATA_COLOR = '#e2e6ee'

// Real interactive map (OpenStreetMap tiles) with the pilot regions drawn from
// their official boundaries (GeoJSON) and filled by `colorFor(regionKey)`.
// Hovering a region shows `tooltipFor(regionKey)`. If `selectedRegion` is one
// of the regions the map zooms to it and outlines it; otherwise it fits all.
// Optional: `popupFor(regionKey)` returns HTML shown in a popup on click, and
// `onRegionClick(regionKey)` is called when a region is clicked.
function RegionMap({ geojson, colorFor, tooltipFor, selectedRegion, popupFor, onRegionClick }) {
  const containerRef = useRef(null)
  const mapRef = useRef(null)
  const layerRef = useRef(null)
  const markersRef = useRef(null)

  // Create the map once.
  useEffect(() => {
    // Limited to Europe: the user can't pan or zoom out beyond these bounds.
    const europe = L.latLngBounds([32, -25], [72, 45])
    const map = L.map(containerRef.current, {
      zoomControl: true,
      scrollWheelZoom: true,
      minZoom: 3,
      maxBounds: europe,
      maxBoundsViscosity: 1.0,
    }).setView([50, 10], 4)
    // Satellite imagery only (with place names and borders on top).
    const satellite = L.layerGroup([
      L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
        maxZoom: 18,
        attribution: 'Imagery &copy; Esri, Maxar, Earthstar Geographics, and the GIS User Community',
      }),
      // Place names and borders on top of the imagery.
      L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}', {
        maxZoom: 18,
      }),
    ])
    satellite.addTo(map)
    L.control.scale({ imperial: false, position: 'bottomleft' }).addTo(map)

    // North arrow: the map is never rotated, north is always at the top.
    const north = L.control({ position: 'topleft' })
    north.onAdd = () => {
      const el = L.DomUtil.create('div', 'map-north')
      el.innerHTML =
        '<svg width="34" height="44" viewBox="0 0 34 44" aria-label="North"><polygon points="17,2 27,30 17,24 7,30" fill="#1c2430" stroke="#fff" stroke-width="1.5"/><text x="17" y="42" text-anchor="middle" font-size="12" font-weight="700" fill="#1c2430" stroke="#fff" stroke-width="2.5" paint-order="stroke">N</text></svg>'
      return el
    }
    north.addTo(map)
    mapRef.current = map
    return () => {
      map.remove()
      mapRef.current = null
      layerRef.current = null
      markersRef.current = null
    }
  }, [])

  // Redraw the regions whenever the data or selection changes.
  useEffect(() => {
    const map = mapRef.current
    if (!map || !geojson) return
    if (layerRef.current) layerRef.current.remove()

    const layer = L.geoJSON(geojson, {
      style: (feature) => {
        const key = feature.properties.region
        const selected = key === selectedRegion
        return {
          fillColor: colorFor(key) || NO_DATA_COLOR,
          fillOpacity: 0.6,
          color: selected ? '#1c2430' : '#ffffff',
          weight: selected ? 3 : 1.2,
        }
      },
      onEachFeature: (feature, featureLayer) => {
        const key = feature.properties.region
        featureLayer.bindTooltip(tooltipFor(key), { sticky: true })
        // Optional click behaviour (public home map): a popup with details.
        if (popupFor) featureLayer.bindPopup(popupFor(key), { maxWidth: 340 })
        if (onRegionClick) featureLayer.on('click', () => onRegionClick(key))
      },
    }).addTo(map)
    layerRef.current = layer

    // With popups, also draw one clickable dot per region so that small regions
    // (Zeeland, Košice, Cluj...) are easy to hit at the Europe-wide zoom.
    if (markersRef.current) markersRef.current.remove()
    markersRef.current = null
    if (popupFor) {
      const groups = {}
      layer.eachLayer((l) => {
        const key = l.feature.properties.region
        ;(groups[key] = groups[key] || []).push(l)
      })
      const markers = L.layerGroup().addTo(map)
      Object.entries(groups).forEach(([key, layers]) => {
        const center = L.featureGroup(layers).getBounds().getCenter()
        const dot = L.circleMarker(center, {
          radius: 9,
          fillColor: '#f0672d',
          fillOpacity: 1,
          color: '#ffffff',
          weight: 2.5,
        }).addTo(markers)
        dot.bindTooltip(tooltipFor(key), { direction: 'top' })
        dot.bindPopup(popupFor(key), { maxWidth: 340 })
        if (onRegionClick) dot.on('click', () => onRegionClick(key))
      })
      markersRef.current = markers
    }

    const selectedLayers = []
    layer.eachLayer((l) => {
      if (l.feature.properties.region === selectedRegion) selectedLayers.push(l)
    })
    const bounds = selectedLayers.length
      ? L.featureGroup(selectedLayers).getBounds()
      : layer.getBounds()
    if (bounds.isValid()) map.fitBounds(bounds, { padding: [30, 30], maxZoom: 8 })
  }, [geojson, colorFor, tooltipFor, selectedRegion, popupFor, onRegionClick])

  return <div ref={containerRef} className="real-map" />
}

export default RegionMap
