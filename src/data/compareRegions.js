// Per-region content for the dashboard's Compare page. Mirrors the shape
// DashboardCompare.jsx used to hard-code for four countries, but built out
// for the same 12 regions used in the Overview filter bar (see
// dashboardFilters.js) so Compare can highlight whichever region was
// actually applied there instead of always defaulting to an unrelated set.
// Raw English content (not routed through translations.js) — same pattern
// as src/data/recipeDetails.js — since the project is English-only for now
// and this is a lot of narrative text to keep in one place.

export const COMPARE_YEARS = ['2000', '2010', '2020', '2030', '2040', '2050', '2060', '2070', '2080']

// A small fixed color palette, cycled through for whichever regions end up
// being compared (the applied region plus its hazard peers).
export const COMPARE_COLORS = ['#5b4fd6', '#ff6b6b', '#1d9e75', '#e0a53a', '#2fa8c7', '#d4537e']

export const COMPARE_REGIONS = {
  normandy: {
    trend: [38, 45, 53, 61, 68, 74, 79, 83, 87],
    blurb:
      'Repeated Seine estuary flooding and coastal storms pushed Normandy toward a combined river and coastal defense strategy, paired with tighter coordination between local storm-response teams.',
    actions: [
      { name: 'Seine estuary flood defense upgrade', investment: '58M', status: 'completed' },
      { name: 'Coastal storm-surge coordination network', investment: '22M', status: 'inProgress' },
      { name: 'Cliff-erosion stabilization program', investment: '14M', status: 'incomplete' },
    ],
  },
  basque_country: {
    trend: [35, 42, 49, 57, 64, 70, 76, 81, 85],
    blurb:
      'Steep terrain and flash-flood-prone valleys made the Basque Country prioritize slope stabilization alongside river-flood control, with coastal storm protection added after repeated Bay of Biscay storm damage.',
    actions: [
      { name: 'Flash-flood early-warning network', investment: '19M', status: 'completed' },
      { name: 'Slope stabilization program', investment: '27M', status: 'inProgress' },
      { name: 'Coastal storm protection works', investment: '33M', status: 'incomplete' },
    ],
  },
  veneto: {
    trend: [40, 47, 55, 63, 70, 76, 81, 85, 89],
    blurb:
      'Venice and the wider Veneto lagoon system built one of Europe’s largest storm-surge barrier projects, complemented by upstream river-basin flood planning across the Po and Adige catchments.',
    actions: [
      { name: 'Lagoon storm-surge barrier system', investment: '150M', status: 'completed' },
      { name: 'River-basin flood plan (Po/Adige)', investment: '45M', status: 'inProgress' },
      { name: 'Urban drainage modernization', investment: '18M', status: 'incomplete' },
    ],
  },
  bavaria: {
    trend: [44, 51, 58, 65, 71, 76, 81, 85, 89],
    blurb:
      'Alpine snowmelt flooding and increasingly frequent heatwaves led Bavaria to pair river flood-control works with one of Germany’s earliest regional urban heat action plans.',
    actions: [
      { name: 'Alpine river flood-control works', investment: '64M', status: 'completed' },
      { name: 'Urban heat action plan', investment: '21M', status: 'inProgress' },
      { name: 'Storm-resilient grid upgrades', investment: '38M', status: 'incomplete' },
    ],
  },
  kosice: {
    trend: [28, 35, 42, 50, 57, 64, 70, 76, 81],
    blurb:
      'The City of Košice sits on the Hornád river and faces a mix of spring flooding and summer drought/heat stress, prompting a combined river-management and urban-cooling strategy.',
    actions: [
      { name: 'Hornád river flood management', investment: '24M', status: 'completed' },
      { name: 'Urban heat mitigation program', investment: '11M', status: 'inProgress' },
      { name: 'Water reserve buffering project', investment: '9M', status: 'incomplete' },
    ],
  },
  cluj: {
    trend: [25, 32, 40, 48, 55, 62, 68, 74, 80],
    blurb:
      'The Cluj Metropolitan Area’s agricultural hinterland has been increasingly affected by drought and heat, while the Someș river still poses a periodic flood risk to the city itself.',
    actions: [
      { name: 'Agricultural drought resilience program', investment: '17M', status: 'completed' },
      { name: 'Urban green corridor expansion', investment: '13M', status: 'inProgress' },
      { name: 'Someș river flood works', investment: '20M', status: 'incomplete' },
    ],
  },
  attica: {
    trend: [33, 40, 47, 55, 62, 68, 74, 79, 84],
    blurb:
      'Attica’s hot, dry summers and wildfire-prone hillsides around Athens led to a fuel-break network paired with urban cooling centers and a push toward water reuse.',
    actions: [
      { name: 'Wildfire fuel-break network', investment: '29M', status: 'completed' },
      { name: 'Urban cooling center expansion', investment: '12M', status: 'inProgress' },
      { name: 'Water reuse scheme', investment: '16M', status: 'incomplete' },
    ],
  },
  zeeland: {
    trend: [55, 62, 69, 75, 80, 84, 88, 91, 94],
    blurb:
      'Building on the legacy Delta Works, Zeeland continues to upgrade its storm-surge barriers and reinforce dikes as sea levels and storm intensity both rise.',
    actions: [
      { name: 'Storm-surge barrier upgrade', investment: '95M', status: 'completed' },
      { name: 'Dike reinforcement program', investment: '52M', status: 'inProgress' },
      { name: 'Coastal buffer zoning update', investment: '15M', status: 'incomplete' },
    ],
  },
  wallonia: {
    trend: [30, 37, 45, 53, 60, 66, 72, 78, 83],
    blurb:
      'Severe flooding in 2021 accelerated Wallonia’s investment in river widening and stormwater retention, alongside renewed landslide-risk monitoring on its steeper slopes.',
    actions: [
      { name: 'Post-flood river widening program', investment: '48M', status: 'completed' },
      { name: 'Landslide slope monitoring network', investment: '10M', status: 'inProgress' },
      { name: 'Stormwater retention basins', investment: '26M', status: 'incomplete' },
    ],
  },
  andalusia: {
    trend: [32, 39, 46, 53, 60, 66, 72, 78, 83],
    blurb:
      'Chronic water scarcity and rising wildfire risk pushed Andalusia toward desalination and water-reuse infrastructure, paired with an expanded prescribed-burn program.',
    actions: [
      { name: 'Desalination and water reuse expansion', investment: '70M', status: 'completed' },
      { name: 'Cooling center network', investment: '14M', status: 'inProgress' },
      { name: 'Prescribed-burn program', investment: '9M', status: 'incomplete' },
    ],
  },
  thessaly: {
    trend: [27, 34, 41, 49, 56, 63, 69, 75, 80],
    blurb:
      'As Greece’s main agricultural plain, Thessaly has focused on irrigation modernization and drought-resistant crop varieties, while still managing periodic Pineios river flooding.',
    actions: [
      { name: 'Irrigation modernization program', investment: '31M', status: 'completed' },
      { name: 'Drought-resistant crop transition', investment: '8M', status: 'inProgress' },
      { name: 'Pineios river flood control', investment: '22M', status: 'incomplete' },
    ],
  },
  alentejo: {
    trend: [29, 36, 43, 51, 58, 64, 70, 76, 81],
    blurb:
      'Alentejo relies heavily on the Alqueva reservoir for drought resilience, while an expanding fire-break network and heat-resilient housing retrofits address its wildfire and heatwave exposure.',
    actions: [
      { name: 'Alqueva reservoir management program', investment: '40M', status: 'completed' },
      { name: 'Fire-break network expansion', investment: '18M', status: 'inProgress' },
      { name: 'Heat-resilient housing retrofit', investment: '12M', status: 'incomplete' },
    ],
  },
}
