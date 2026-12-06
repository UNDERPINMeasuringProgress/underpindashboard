// Full recipe evidence detail, keyed by recipe id, ported from underpin-app's
// data/en.js. Illustrative demo data for the UNDERPIN Recipe Book prototype;
// all figures are mock examples in the "challenge -> ingredients -> actions
// -> results -> insight -> learn from others" cookbook structure. English
// only for now, matching the rest of this content.
export const RECIPE_DETAILS = {
  'reduce-population-exposure': {
    region: 'Ebro Delta, Spain',
    baseline: { label: 'People in high flood-risk zones', value: '184,000', note: 'Ebro Delta catchment, 2024' },
    intro:
      "Flood exposure in the Ebro Delta catchment has grown over the past decade as settlement expanded into the floodplain faster than protective works. Roughly one in six residents now lives in a zone with at least a 1-in-100-year flood probability.",
    ingredients: {
      hazard: [
        { name: 'Extreme precipitation', why: 'Sets how often rainfall exceeds drainage and river capacity.' },
        { name: 'Flood frequency', why: 'Tracks how often the 1-in-100-year threshold is now being crossed.' },
      ],
      exposure: [
        { name: 'Population exposed', why: 'Counts residents inside modelled flood extents.' },
        { name: 'Assets exposed', why: 'Values buildings and infrastructure inside the same extents.' },
      ],
      vulnerability: [
        { name: 'Vulnerable population', why: 'Flags residents with lower capacity to evacuate or recover.' },
        { name: 'Socioeconomic factors', why: 'Explains why the same flood hits some households harder.' },
      ],
      adaptation: [
        { name: 'Population protected', why: 'Counts residents behind functioning flood defences.' },
        { name: 'Flood protection coverage', why: 'Share of the exposed area with an engineered or nature-based buffer.' },
      ],
    },
    actions: [
      { name: 'Floodplain zoning reform', year: 2019, investment: '€2.1M', type: 'Policy' },
      { name: 'Buyout of 340 high-risk properties', year: 2021, investment: '€14M', type: 'Land use' },
      { name: 'Floodplain restoration, Lower Ebro', year: 2022, investment: '€9M', type: 'Nature-based' },
      { name: 'Relocation incentive scheme', year: 2023, investment: '€6.5M', type: 'Policy' },
    ],
    results: [
      { label: 'Population exposed', deltaText: '12%', direction: 'down', good: true, spark: [100, 99, 97, 95, 92, 90, 88] },
      { label: 'Assets exposed (relative)', deltaText: '9%', direction: 'down', good: true, spark: [100, 99, 98, 96, 95, 93, 91] },
      { label: 'Population protected', deltaText: '19%', direction: 'up', good: true, spark: [100, 102, 105, 109, 113, 116, 119] },
    ],
    insight: {
      text: 'Exposure fell fastest in the two municipalities that combined zoning reform with buyouts, rather than relying on relocation incentives alone. The Lower Ebro restoration project accounts for roughly a third of the reduction.',
      uncertainty:
        'Exposure estimates rely on a 2024 building registry update; pre-2021 figures are modelled from older cadastral data and carry wider uncertainty.',
    },
    related: [
      { region: 'Rhône Valley, France', action: 'Floodplain buyout + reconnection', outcomeLabel: 'Exposed population', deltaText: '16%', direction: 'down', good: true },
      { region: 'Loire Valley, France', action: 'Zoning reform only', outcomeLabel: 'Exposed population', deltaText: '6%', direction: 'down', good: true },
      { region: 'Veneto, Italy', action: 'Buyout + levee setback', outcomeLabel: 'Assets exposed', deltaText: '14%', direction: 'down', good: true },
    ],
  },

  'improve-flood-preparedness': {
    region: 'Loire Valley, France',
    baseline: { label: 'Population covered by flood alerts', value: '61%', note: 'Loire Valley catchment, 2024' },
    intro:
      'Warning lead times in the Loire Valley have historically been too short for households without a personal evacuation plan to act. A regional early-warning upgrade is now working through a catchment where flash flooding can develop in under six hours.',
    ingredients: {
      hazard: [
        { name: 'Flash flood frequency', why: 'Short-fuse events are exactly what early warning needs longer lead time for.' },
        { name: 'River level rate-of-rise', why: 'The physical signal that triggers an alert before a flood peak arrives.' },
      ],
      exposure: [
        { name: 'Population in the alert catchment', why: 'Sets how many residents a faster warning could reach.' },
        { name: 'Households without a personal flood plan', why: 'A warning only helps if it is followed by a rehearsed action.' },
      ],
      vulnerability: [
        { name: 'Residents without a mobile alert registration', why: 'The main channel now used to deliver a warning in time.' },
        { name: 'Mobility-limited households', why: 'Evacuation takes longer, so these households need warning earliest.' },
      ],
      adaptation: [
        { name: 'Population covered by flood alerts', why: 'Tracks reach of the early-warning system itself.' },
        { name: 'Households with a rehearsed flood plan', why: 'Measures whether coverage is converting into readiness.' },
      ],
    },
    actions: [
      { name: 'Upgraded river gauge network', year: 2021, investment: '€4.4M', type: 'Monitoring' },
      { name: 'Mobile alert registration campaign', year: 2022, investment: '€1.1M', type: 'Early warning' },
      { name: 'Household flood-plan outreach', year: 2023, investment: '€2.6M', type: 'Preparedness' },
    ],
    results: [
      { label: 'Population covered by alerts', deltaText: '23%', direction: 'up', good: true, spark: [100, 106, 113, 120, 127, 132, 133] },
      { label: 'Households with a flood plan', deltaText: '31%', direction: 'up', good: true, spark: [100, 108, 118, 127, 134, 138, 138] },
      { label: 'Average warning lead time', deltaText: '40%', direction: 'up', good: true, spark: [100, 109, 121, 133, 142, 148, 148] },
    ],
    insight: {
      text: 'Households that registered for mobile alerts were roughly three times more likely to also complete a flood plan, the two measures reinforced each other rather than being adopted independently.',
      uncertainty:
        'Lead-time figures are drawn from gauge-to-alert system logs; actual household response time has not been independently field-tested.',
    },
    related: [
      { region: 'Veneto, Italy', action: 'Gauge network + mobile alerts', outcomeLabel: 'Alert coverage', deltaText: '31%', direction: 'up', good: true },
      { region: 'Wallonia, Belgium', action: 'Household outreach only', outcomeLabel: 'Households with a plan', deltaText: '14%', direction: 'up', good: true },
      { region: 'Ebro Delta, Spain', action: 'Combined gauge + outreach', outcomeLabel: 'Warning lead time', deltaText: '52%', direction: 'up', good: true },
    ],
  },

  'nature-based-flood-protection': {
    region: 'Veneto, Italy',
    baseline: { label: 'Floodplain under active restoration', value: '9,400 ha', note: 'Veneto lowlands, 2024' },
    intro:
      "Decades of levee construction disconnected much of the Veneto lowlands from their historic floodplain, removing natural water storage that once buffered peak river flows before they reached urban areas downstream.",
    ingredients: {
      hazard: [
        { name: 'Peak river discharge', why: 'The flow rate that levees and floodplains together need to accommodate.' },
        { name: 'Flood frequency', why: 'More frequent peaks reduce the time available between restoration and payoff.' },
      ],
      exposure: [
        { name: 'Downstream population exposed', why: 'The population restoration upstream is ultimately intended to protect.' },
        { name: 'Disconnected historic floodplain area', why: 'Sets the scale of storage capacity that could still be restored.' },
      ],
      vulnerability: [
        { name: 'Levee age and condition', why: 'Older, degraded levees are less reliable during an extreme event.' },
        { name: 'Loss of wetland buffer', why: 'Explains why peak flows now reach downstream areas faster than before.' },
      ],
      adaptation: [
        { name: 'Floodplain reconnected', why: 'Direct measure of restored natural storage capacity.' },
        { name: 'Peak flow attenuation', why: 'The outcome restoration is actually meant to deliver downstream.' },
      ],
    },
    actions: [
      { name: 'Levee setback, Upper Adige tributary', year: 2020, investment: '€12M', type: 'Nature-based' },
      { name: 'Wetland reconnection pilot', year: 2022, investment: '€6.8M', type: 'Nature-based' },
      { name: 'Floodplain land purchase', year: 2023, investment: '€8.3M', type: 'Land use' },
    ],
    results: [
      { label: 'Floodplain reconnected', deltaText: '34%', direction: 'up', good: true, spark: [100, 108, 119, 131, 141, 148, 148] },
      { label: 'Peak flow attenuation', deltaText: '11%', direction: 'up', good: true, spark: [100, 102, 105, 108, 110, 111, 111] },
      { label: 'Downstream flood damage (relative)', deltaText: '17%', direction: 'down', good: true, spark: [100, 98, 95, 91, 87, 84, 83] },
    ],
    insight: {
      text: 'Peak flow attenuation became measurable only after the second restoration site came online, a single reconnected reach was not enough to show a downstream effect on its own.',
      uncertainty:
        'Attenuation is modelled from a hydraulic simulation validated against two gauged events; it has not yet been tested against a very extreme flood.',
    },
    related: [
      { region: 'Ebro Delta, Spain', action: 'Floodplain restoration', outcomeLabel: 'Exposed population', deltaText: '12%', direction: 'down', good: true },
      { region: 'Loire Valley, France', action: 'Wetland reconnection', outcomeLabel: 'Peak flow attenuation', deltaText: '8%', direction: 'up', good: true },
      { region: 'Zeeland, Netherlands', action: 'Managed floodplain buyback', outcomeLabel: 'Floodplain reconnected', deltaText: '41%', direction: 'up', good: true },
    ],
  },

  'improve-urban-drainage': {
    region: 'Wallonia, Belgium',
    baseline: { label: 'Drainage network beyond design capacity', value: '44%', note: 'Wallonia urban centres, 2024' },
    intro:
      "Stormwater networks across Wallonia's older urban centres were designed for a rainfall intensity that short, intense summer storms now regularly exceed, producing surface flooding even where river levels stay well within banks.",
    ingredients: {
      hazard: [
        { name: 'Short-duration rainfall intensity', why: 'The specific hazard urban drainage capacity is sized against.' },
        { name: 'Combined sewer overflow frequency', why: 'A direct sign that current network capacity is being exceeded.' },
      ],
      exposure: [
        { name: 'Population in surface-water flood zones', why: 'Residents at risk even where river flood maps show no exposure.' },
        { name: 'Underground infrastructure exposed', why: 'Transport and utility assets vulnerable to surface flooding specifically.' },
      ],
      vulnerability: [
        { name: 'Network segments beyond design capacity', why: 'Identifies exactly where upgrades are most urgently needed.' },
        { name: 'Impervious surface share', why: 'Determines how much rainfall reaches the drainage network at all.' },
      ],
      adaptation: [
        { name: 'Upgraded network length', why: 'Tracks direct capacity expansion of the drainage system.' },
        { name: 'Sustainable drainage (SuDS) coverage', why: 'Measures the complementary, nature-based route to the same outcome.' },
      ],
    },
    actions: [
      { name: 'Sewer network capacity upgrade', year: 2020, investment: '€17M', type: 'Infrastructure' },
      { name: 'Sustainable drainage retrofit', year: 2022, investment: '€6.4M', type: 'Nature-based' },
      { name: 'Real-time network monitoring', year: 2023, investment: '€2.3M', type: 'Monitoring' },
    ],
    results: [
      { label: 'Network beyond design capacity', deltaText: '14%', direction: 'down', good: true, spark: [100, 98, 96, 94, 91, 88, 86] },
      { label: 'SuDS coverage', deltaText: '26%', direction: 'up', good: true, spark: [100, 105, 111, 117, 122, 126, 126] },
      { label: 'Surface flood incidents per year', deltaText: '21%', direction: 'down', good: true, spark: [100, 97, 93, 89, 84, 80, 79] },
    ],
    insight: {
      text: 'Incident reduction has been sharpest in catchments that paired a capacity upgrade with SuDS retrofits, capacity upgrades alone slowed the growth in incidents but did not yet reverse it.',
      uncertainty: 'Incident counts come from municipal reporting, which likely undercounts minor, unreported surface flooding.',
    },
    related: [
      { region: 'Bavaria, Germany', action: 'SuDS retrofit programme', outcomeLabel: 'Surface flood incidents', deltaText: '15%', direction: 'down', good: true },
      { region: 'Zeeland, Netherlands', action: 'Network capacity upgrade', outcomeLabel: 'Network beyond capacity', deltaText: '9%', direction: 'down', good: true },
      { region: 'Veneto, Italy', action: 'Combined upgrade + SuDS', outcomeLabel: 'Surface flood incidents', deltaText: '27%', direction: 'down', good: true },
    ],
  },

  'reduce-urban-heat-exposure': {
    region: 'Attica, Greece',
    baseline: { label: 'Days above 35°C per year', value: '38', note: 'Athens metropolitan area, 2015-2024 average' },
    intro:
      'Summer heat days above 35°C have nearly doubled in the Attica basin since the 1990s, concentrated in the districts with the least tree cover and the most paved surface.',
    ingredients: {
      hazard: [
        { name: 'Heatwave frequency', why: 'Counts consecutive-day heat events above the local threshold.' },
        { name: 'Peak temperature anomaly', why: 'Measures how far heat extremes now depart from the historical baseline.' },
      ],
      exposure: [
        { name: 'Population in urban heat islands', why: 'Identifies residents in the hottest built-up districts.' },
        { name: 'Outdoor workers exposed', why: 'Flags occupational heat exposure, a distinct risk pathway.' },
      ],
      vulnerability: [
        { name: 'Elderly population share', why: 'Age is the strongest predictor of heat mortality risk.' },
        { name: 'Green space per capita', why: "Low tree and park cover removes a district's main passive cooling." },
      ],
      adaptation: [
        { name: 'Tree canopy coverage', why: 'Tracks the single most effective urban cooling intervention.' },
        { name: 'Cool roof / pavement coverage', why: 'Measures uptake of reflective surface retrofits.' },
      ],
    },
    actions: [
      { name: 'Urban tree planting programme', year: 2020, investment: '€11M', type: 'Nature-based' },
      { name: 'Cool pavement pilot, 6 districts', year: 2022, investment: '€3.4M', type: 'Infrastructure' },
      { name: 'Green roof subsidy scheme', year: 2023, investment: '€5M', type: 'Policy' },
      { name: 'Pocket park network', year: 2023, investment: '€7.8M', type: 'Nature-based' },
    ],
    results: [
      { label: 'Surface temperature, hottest districts', deltaText: '2.1°C', direction: 'down', good: true, spark: [100, 100, 99, 98, 97, 96, 95] },
      { label: 'Tree canopy coverage', deltaText: '15%', direction: 'up', good: true, spark: [100, 102, 105, 108, 111, 113, 115] },
      { label: 'Population in severe heat islands', deltaText: '7%', direction: 'down', good: true, spark: [100, 99, 98, 97, 95, 94, 93] },
    ],
    insight: {
      text: 'Districts that combined tree planting with cool pavements saw roughly twice the surface-temperature reduction of tree planting alone. Gains concentrate once canopy reaches a maturity threshold, typically after the second summer.',
      uncertainty:
        'Surface temperature is derived from satellite thermal imagery at 100m resolution; district averages can mask block-by-block variation.',
    },
    related: [
      { region: 'Puglia, Italy', action: 'Cool pavement pilot', outcomeLabel: 'Surface temperature', deltaText: '1.4°C', direction: 'down', good: true },
      { region: 'Andalusia, Spain', action: 'Tree planting only', outcomeLabel: 'Tree canopy coverage', deltaText: '9%', direction: 'up', good: true },
      { region: 'Bavaria, Germany', action: 'Green roof + pocket parks', outcomeLabel: 'Heat island population', deltaText: '12%', direction: 'down', good: true },
    ],
  },

  'protect-vulnerable-heat': {
    region: 'Puglia, Italy',
    baseline: { label: 'Heat-related emergency calls per heatwave', value: '1,240', note: 'Puglia region, average 2022-2024' },
    intro: 'Heat-related hospital admissions in Puglia rise sharply during multi-day heatwaves, concentrated among residents over 75 living alone.',
    ingredients: {
      hazard: [
        { name: 'Heatwave duration', why: 'Health risk compounds with each additional consecutive hot day.' },
        { name: 'Night-time minimum temperature', why: 'Lack of overnight cooling is a stronger mortality driver than daytime peaks.' },
      ],
      exposure: [
        { name: 'Population without home cooling', why: 'Households without air conditioning face the full force of a heatwave indoors.' },
        { name: 'Residents living alone, 75+', why: 'Isolation delays detection of heat-related medical emergencies.' },
      ],
      vulnerability: [
        { name: 'Chronic illness prevalence', why: 'Cardiovascular and respiratory conditions sharply raise heat mortality risk.' },
        { name: 'Access to cooling centres', why: 'Travel distance determines whether at-risk residents can reach relief.' },
      ],
      adaptation: [
        { name: 'Population covered by heat alerts', why: 'Measures reach of the early-warning system.' },
        { name: 'Registered vulnerable residents', why: 'Tracks enrolment in the outreach registry that triggers check-ins.' },
      ],
    },
    actions: [
      { name: 'Regional heat-health alert system', year: 2021, investment: '€1.6M', type: 'Early warning' },
      { name: 'Vulnerable resident registry + check-ins', year: 2022, investment: '€2.9M', type: 'Social service' },
      { name: 'Cooling centre network expansion', year: 2023, investment: '€4.2M', type: 'Infrastructure' },
    ],
    results: [
      { label: 'Heat-related emergency calls', deltaText: '18%', direction: 'down', good: true, spark: [100, 97, 94, 91, 87, 84, 82] },
      { label: 'Registered vulnerable residents', deltaText: '41%', direction: 'up', good: true, spark: [100, 108, 118, 126, 133, 138, 141] },
      { label: 'Cooling centre attendance', deltaText: '52%', direction: 'up', good: true, spark: [100, 110, 122, 134, 144, 149, 152] },
    ],
    insight: {
      text: 'Emergency calls fell most sharply in districts where the check-in registry launched before the first cooling centre opened, outreach appears to matter as much as the physical infrastructure.',
      uncertainty: 'Emergency call data is a proxy for heat morbidity; it undercounts residents who do not call for help.',
    },
    related: [
      { region: 'Attica, Greece', action: 'Registry + check-ins', outcomeLabel: 'Emergency calls', deltaText: '14%', direction: 'down', good: true },
      { region: 'Andalusia, Spain', action: 'Cooling centre expansion', outcomeLabel: 'Centre attendance', deltaText: '38%', direction: 'up', good: true },
      { region: 'Thessaly, Greece', action: 'Alert system only', outcomeLabel: 'Alert coverage', deltaText: '22%', direction: 'up', good: true },
    ],
  },

  'building-thermal-resilience': {
    region: 'Andalusia, Spain',
    baseline: { label: 'Homes exceeding 30°C indoors on peak days', value: '61%', note: 'pre-1990 housing stock, Andalusia' },
    intro:
      "Much of Andalusia's housing stock predates thermal building codes. On peak heat days, indoor temperatures in older buildings routinely exceed levels considered safe for elderly residents.",
    ingredients: {
      hazard: [
        { name: 'Peak indoor temperature', why: 'The exposure that actually reaches residents, distinct from outdoor readings.' },
        { name: 'Heatwave frequency', why: 'More frequent events give retrofit measures less time to pay back.' },
      ],
      exposure: [
        { name: 'Pre-1990 housing units', why: 'Identifies the building stock built before thermal standards existed.' },
        { name: 'Households without insulation', why: 'Direct proxy for retrofit need.' },
      ],
      vulnerability: [
        { name: 'Low-income homeowner share', why: 'Retrofit cost is the main barrier for the households most exposed.' },
        { name: 'Top-floor or poorly ventilated units', why: 'Building position compounds thermal risk independent of income.' },
      ],
      adaptation: [
        { name: 'Retrofitted units', why: 'Tracks uptake of insulation, shading and ventilation upgrades.' },
        { name: 'Buildings meeting updated thermal code', why: 'Measures compliance with the revised regional building standard.' },
      ],
    },
    actions: [
      { name: 'Regional retrofit subsidy', year: 2020, investment: '€22M', type: 'Policy' },
      { name: 'Updated thermal building code', year: 2021, investment: '—', type: 'Regulation' },
      { name: 'External shading retrofit pilot', year: 2023, investment: '€5.6M', type: 'Infrastructure' },
    ],
    results: [
      { label: 'Homes exceeding 30°C indoors', deltaText: '14%', direction: 'down', good: true, spark: [100, 98, 96, 93, 90, 88, 86] },
      { label: 'Retrofitted units', deltaText: '27%', direction: 'up', good: true, spark: [100, 104, 109, 115, 121, 126, 127] },
      { label: 'Buildings meeting updated code', deltaText: '9%', direction: 'up', good: true, spark: [100, 101, 102, 104, 106, 108, 109] },
    ],
    insight: {
      text: 'Subsidy uptake concentrated among homeowners already close to the income threshold; the lowest-income households, often renters, have seen the least benefit so far.',
      uncertainty:
        'Indoor temperature figures come from a 1,200-home sensor panel, not the full housing stock, and may not generalise to rural dwellings.',
    },
    related: [
      { region: 'Puglia, Italy', action: 'Retrofit subsidy', outcomeLabel: 'Retrofitted units', deltaText: '19%', direction: 'up', good: true },
      { region: 'Attica, Greece', action: 'Shading retrofit pilot', outcomeLabel: 'Peak indoor temperature', deltaText: '1.8°C', direction: 'down', good: true },
      { region: 'Alentejo, Portugal', action: 'Updated building code', outcomeLabel: 'Code-compliant buildings', deltaText: '6%', direction: 'up', good: true },
    ],
  },

  'water-use-efficiency': {
    region: 'Thessaly, Greece',
    baseline: { label: 'Network water loss rate', value: '29%', note: 'Thessaly regional utility, 2023' },
    intro:
      'Nearly a third of treated water in the Thessaly distribution network is lost before reaching customers, on top of demand that rises sharply in drought years as reservoir levels fall.',
    ingredients: {
      hazard: [
        { name: 'Standardised Precipitation Index', why: 'Standard measure of how far rainfall has departed from normal.' },
        { name: 'Reservoir storage level', why: 'Direct indicator of how much buffer remains before supply restrictions.' },
      ],
      exposure: [
        { name: 'Population on restricted supply', why: 'Counts residents under active water-use restrictions.' },
        { name: 'Municipal demand', why: 'Sets the baseline that efficiency measures aim to reduce.' },
      ],
      vulnerability: [
        { name: 'Single-source municipalities', why: 'Towns without a backup source have no buffer when the primary source fails.' },
        { name: 'Network age', why: 'Older pipe networks lose more water to leakage.' },
      ],
      adaptation: [
        { name: 'Network loss rate', why: 'Tracks non-revenue water lost to leaks before it reaches a tap.' },
        { name: 'Smart meter coverage', why: 'Enables leak detection and demand-based pricing.' },
      ],
    },
    actions: [
      { name: 'Leak detection and pipe replacement', year: 2021, investment: '€16M', type: 'Infrastructure' },
      { name: 'Smart meter rollout', year: 2022, investment: '€8.5M', type: 'Infrastructure' },
      { name: 'Tiered drought pricing', year: 2023, investment: '—', type: 'Policy' },
    ],
    results: [
      { label: 'Network loss rate', deltaText: '8%', direction: 'down', good: true, spark: [100, 98, 96, 95, 93, 92, 91] },
      { label: 'Smart meter coverage', deltaText: '44%', direction: 'up', good: true, spark: [100, 109, 120, 131, 138, 143, 144] },
      { label: 'Peak-season demand', deltaText: '11%', direction: 'down', good: true, spark: [100, 99, 97, 95, 93, 90, 89] },
    ],
    insight: {
      text: 'Loss reduction has outpaced demand reduction so far, pipe replacement delivered faster results than the pricing reform, which is still in its first full season.',
      uncertainty: 'Demand figures are not weather-normalised; part of the reduction may reflect a milder 2023 rather than the pricing change alone.',
    },
    related: [
      { region: 'Murcia, Spain', action: 'Smart meter rollout', outcomeLabel: 'Network loss rate', deltaText: '6%', direction: 'down', good: true },
      { region: 'Alentejo, Portugal', action: 'Pipe replacement only', outcomeLabel: 'Network loss rate', deltaText: '5%', direction: 'down', good: true },
      { region: 'Puglia, Italy', action: 'Tiered drought pricing', outcomeLabel: 'Peak-season demand', deltaText: '9%', direction: 'down', good: true },
    ],
  },

  'agricultural-drought-resilience': {
    region: 'Alentejo, Portugal',
    baseline: { label: 'Irrigated area under deficit irrigation', value: '34%', note: 'Alentejo, 2024 growing season' },
    intro:
      'Farms in Alentejo depend heavily on irrigation from reservoirs that have run below 40% capacity in three of the last five years, forcing deficit irrigation across a growing share of cropland.',
    ingredients: {
      hazard: [
        { name: 'Consecutive dry months', why: 'Agricultural drought stress compounds with duration, not just rainfall deficit.' },
        { name: 'Soil moisture deficit', why: 'More directly tied to crop stress than rainfall alone.' },
      ],
      exposure: [
        { name: 'Irrigated cropland area', why: 'Sets the area at risk when water allocations are cut.' },
        { name: 'Farms reliant on a single water source', why: 'Concentration risk when that source is restricted.' },
      ],
      vulnerability: [
        { name: 'Smallholder farm share', why: 'Smaller farms have less capital to invest in efficiency upgrades.' },
        { name: 'Water-intensive crop share', why: 'Crop mix determines how exposed output is to allocation cuts.' },
      ],
      adaptation: [
        { name: 'Drip irrigation coverage', why: 'The main lever for cutting agricultural water demand without cutting yield.' },
        { name: 'Drought-tolerant variety uptake', why: 'Reduces yield sensitivity to water stress directly.' },
      ],
    },
    actions: [
      { name: 'Drip irrigation conversion grants', year: 2020, investment: '€19M', type: 'Policy' },
      { name: 'Drought-tolerant variety trials', year: 2022, investment: '€3.1M', type: 'Agriculture' },
      { name: 'Soil moisture sensor network', year: 2023, investment: '€2.4M', type: 'Monitoring' },
    ],
    results: [
      { label: 'Water use per hectare', deltaText: '21%', direction: 'down', good: true, spark: [100, 97, 93, 90, 86, 82, 79] },
      { label: 'Drip irrigation coverage', deltaText: '33%', direction: 'up', good: true, spark: [100, 107, 116, 124, 130, 133, 133] },
      { label: 'Yield variability, drought years', deltaText: '17%', direction: 'down', good: true, spark: [100, 98, 95, 92, 88, 85, 83] },
    ],
    insight: {
      text: 'Farms that converted to drip irrigation before adopting drought-tolerant varieties saw the largest combined water savings, the two measures appear to reinforce each other rather than substitute.',
      uncertainty: 'Yield variability is estimated from a sample of 280 farms enrolled in the grant scheme, which may not represent non-participating farms.',
    },
    related: [
      { region: 'Murcia, Spain', action: 'Drip irrigation conversion', outcomeLabel: 'Water use per hectare', deltaText: '24%', direction: 'down', good: true },
      { region: 'Thessaly, Greece', action: 'Drought-tolerant varieties', outcomeLabel: 'Yield variability', deltaText: '11%', direction: 'down', good: true },
      { region: 'Puglia, Italy', action: 'Soil moisture monitoring', outcomeLabel: 'Water use per hectare', deltaText: '9%', direction: 'down', good: true },
    ],
  },

  'increase-water-reuse': {
    region: 'Murcia, Spain',
    baseline: { label: 'Treated wastewater reused', value: '58%', note: 'Murcia region, 2024, mostly for irrigation' },
    intro:
      'Murcia already reuses more treated wastewater than most of Europe, but reuse capacity has plateaued as demand keeps rising faster than treatment plants can expand.',
    ingredients: {
      hazard: [
        { name: 'Multi-year rainfall deficit', why: 'Determines how much pressure falls on non-conventional sources.' },
        { name: 'Reservoir inflow trend', why: 'A declining trend signals reuse will need to cover a growing share of demand.' },
      ],
      exposure: [
        { name: 'Demand met by reused water', why: 'Shows how dependent current supply already is on reuse.' },
        { name: 'Agricultural users on reused supply', why: 'Concentration of reliance among irrigation users.' },
      ],
      vulnerability: [
        { name: 'Treatment plant capacity margin', why: 'A thin margin means reuse capacity cannot absorb a further demand increase.' },
        { name: 'Desalination cost exposure', why: 'The main backup source is also the most energy- and cost-intensive.' },
      ],
      adaptation: [
        { name: 'Treated wastewater reused', why: 'Direct measure of non-conventional supply displacing freshwater demand.' },
        { name: 'Reuse infrastructure capacity', why: 'Tracks whether treatment capacity is keeping pace with demand.' },
      ],
    },
    actions: [
      { name: 'Tertiary treatment plant expansion', year: 2021, investment: '€27M', type: 'Infrastructure' },
      { name: 'Reused-water distribution network', year: 2022, investment: '€14M', type: 'Infrastructure' },
      { name: 'Agricultural reuse incentive', year: 2023, investment: '€4M', type: 'Policy' },
    ],
    results: [
      { label: 'Treated wastewater reused', deltaText: '9%', direction: 'up', good: true, spark: [100, 101, 103, 105, 107, 108, 109] },
      { label: 'Freshwater demand offset', deltaText: '13%', direction: 'up', good: true, spark: [100, 103, 106, 109, 111, 112, 113] },
      { label: 'Treatment capacity margin', deltaText: '6%', direction: 'down', good: false, spark: [100, 99, 97, 96, 95, 94, 94] },
    ],
    insight: {
      text: 'Reuse volumes are still rising, but the shrinking capacity margin is the constraint to watch, without further plant expansion, growth in reuse is expected to flatten within two to three seasons.',
      uncertainty: 'Capacity margin is modelled from utility-reported figures and has not been independently audited since 2023.',
    },
    related: [
      { region: 'Alentejo, Portugal', action: 'Reuse network expansion', outcomeLabel: 'Wastewater reused', deltaText: '12%', direction: 'up', good: true },
      { region: 'Thessaly, Greece', action: 'Treatment plant expansion', outcomeLabel: 'Capacity margin', deltaText: '4%', direction: 'up', good: true },
      { region: 'Andalusia, Spain', action: 'Agricultural reuse incentive', outcomeLabel: 'Freshwater demand offset', deltaText: '10%', direction: 'up', good: true },
    ],
  },

  'diversify-crops': {
    region: 'Veneto, Italy',
    baseline: { label: 'Cropland in single-crop rotation', value: '47%', note: 'Veneto lowlands, 2024' },
    intro:
      'Nearly half of the cropland in the Veneto lowlands remains in continuous maize rotation, a system increasingly exposed to heat stress and summer water stress in the same years.',
    ingredients: {
      hazard: [
        { name: 'Growing-season heat stress days', why: 'Directly drives yield loss for heat-sensitive staple crops.' },
        { name: 'Summer precipitation deficit', why: 'Compounds heat stress in the same critical growth window.' },
      ],
      exposure: [
        { name: 'Single-crop rotation area', why: 'Concentrated crop choice concentrates climate risk.' },
        { name: 'Farm income reliant on one crop', why: 'Financial exposure mirrors the agronomic exposure.' },
      ],
      vulnerability: [
        { name: 'Smallholder farm share', why: 'Smaller farms have less capacity to absorb a diversification transition cost.' },
        { name: 'Access to alternative crop markets', why: 'Diversification only pays off if there is a buyer for the new crop.' },
      ],
      adaptation: [
        { name: 'Diversified rotation area', why: 'Tracks uptake of the core adaptation practice.' },
        { name: 'Farms with a second income crop', why: 'A more direct measure of realised risk reduction than area alone.' },
      ],
    },
    actions: [
      { name: 'Crop diversification advisory service', year: 2021, investment: '€2.8M', type: 'Extension' },
      { name: 'Alternative crop market development', year: 2022, investment: '€5.5M', type: 'Market' },
      { name: 'Diversification transition grants', year: 2023, investment: '€9.2M', type: 'Policy' },
    ],
    results: [
      { label: 'Diversified rotation area', deltaText: '16%', direction: 'up', good: true, spark: [100, 103, 107, 111, 114, 116, 116] },
      { label: 'Farms with a second income crop', deltaText: '22%', direction: 'up', good: true, spark: [100, 105, 111, 116, 120, 122, 122] },
      { label: 'Yield loss in heat-stress years', deltaText: '9%', direction: 'down', good: true, spark: [100, 98, 96, 94, 92, 91, 91] },
    ],
    insight: {
      text: 'Farms that diversified with advisory support saw roughly twice the yield-stability gain of farms that received grants alone, access to agronomic advice appears to matter more than the grant amount.',
      uncertainty: 'Yield-loss figures compare a small panel of diversified farms to regional averages, not a matched control group.',
    },
    related: [
      { region: 'Wallonia, Belgium', action: 'Advisory service only', outcomeLabel: 'Diversified rotation area', deltaText: '10%', direction: 'up', good: true },
      { region: 'Puglia, Italy', action: 'Market development', outcomeLabel: 'Second income crop', deltaText: '18%', direction: 'up', good: true },
      { region: 'Thessaly, Greece', action: 'Transition grants', outcomeLabel: 'Yield loss, heat-stress years', deltaText: '6%', direction: 'down', good: true },
    ],
  },

  'soil-water-management': {
    region: 'Wallonia, Belgium',
    baseline: { label: 'Cropland with cover crops', value: '31%', note: 'Wallonia, 2024' },
    intro:
      "Soil organic matter has declined across much of the arable land in Wallonia over recent decades, reducing the soil's capacity to hold water through both dry spells and intense rain.",
    ingredients: {
      hazard: [
        { name: 'Rainfall intensity index', why: 'Determines how much water soil needs to absorb in a short window.' },
        { name: 'Consecutive dry days', why: 'Sets the drought side of the soil-buffering challenge.' },
      ],
      exposure: [
        { name: 'Cropland with degraded soil structure', why: 'Identifies land least able to buffer either extreme.' },
        { name: 'Erosion-prone slopes under cultivation', why: 'Compounds water-holding loss with topsoil loss.' },
      ],
      vulnerability: [
        { name: 'Soil organic matter, low-tier farms', why: 'Farms starting from the weakest soils see risk compound fastest.' },
        { name: 'Continuous tillage share', why: 'Tillage practice is the main driver of ongoing soil degradation.' },
      ],
      adaptation: [
        { name: 'Cover crop coverage', why: 'Tracks the practice most directly linked to rebuilding soil water capacity.' },
        { name: 'Reduced or no-till area', why: 'Measures uptake of the complementary tillage practice.' },
      ],
    },
    actions: [
      { name: 'Cover crop subsidy', year: 2020, investment: '€6.1M', type: 'Policy' },
      { name: 'No-till transition support', year: 2022, investment: '€4.4M', type: 'Policy' },
      { name: 'Soil monitoring network', year: 2023, investment: '€1.9M', type: 'Monitoring' },
    ],
    results: [
      { label: 'Cropland with cover crops', deltaText: '24%', direction: 'up', good: true, spark: [100, 105, 111, 117, 121, 124, 124] },
      { label: 'Soil organic matter, monitored farms', deltaText: '7%', direction: 'up', good: true, spark: [100, 101, 102, 104, 105, 106, 107] },
      { label: 'Runoff after heavy rainfall', deltaText: '13%', direction: 'down', good: true, spark: [100, 98, 96, 94, 90, 88, 87] },
    ],
    insight: {
      text: 'Runoff reduction became measurable only in the third season after cover crop adoption, once organic matter had visibly begun to rebuild, the benefit lags the practice change by roughly two years.',
      uncertainty: 'Soil organic matter is sampled annually on a 400-farm monitoring subset; regional averages are extrapolated from this sample.',
    },
    related: [
      { region: 'Bavaria, Germany', action: 'Cover crop subsidy', outcomeLabel: 'Cover crop coverage', deltaText: '19%', direction: 'up', good: true },
      { region: 'Veneto, Italy', action: 'No-till transition', outcomeLabel: 'Runoff after rainfall', deltaText: '8%', direction: 'down', good: true },
      { region: 'Loire Valley, France', action: 'Soil monitoring network', outcomeLabel: 'Soil organic matter', deltaText: '4%', direction: 'up', good: true },
    ],
  },

  'farmer-early-warning-insurance': {
    region: 'Puglia, Italy',
    baseline: { label: 'Farms enrolled in climate-indexed insurance', value: '19%', note: 'Puglia, 2024' },
    intro:
      'Take-up of climate-indexed crop insurance in Puglia remains low relative to the growing exposure to both drought and late-frost events, leaving many farms financially exposed to a single bad season.',
    ingredients: {
      hazard: [
        { name: 'Seasonal forecast skill', why: 'Determines how much lead time early warning can realistically offer.' },
        { name: 'Frequency of compound heat-drought events', why: 'The specific risk combination insurance products are priced against.' },
      ],
      exposure: [
        { name: 'Uninsured cropland area', why: 'Direct measure of financial exposure to a bad season.' },
        { name: 'Farms without a forecast subscription', why: 'Identifies farms outside the early-warning information loop.' },
      ],
      vulnerability: [
        { name: 'Farm debt-to-income ratio', why: 'Determines how much a single bad season can threaten farm viability.' },
        { name: 'Smallholder farm share', why: 'Smaller farms are typically least able to self-insure through savings.' },
      ],
      adaptation: [
        { name: 'Insurance enrolment', why: 'Tracks uptake of the main financial resilience instrument.' },
        { name: 'Seasonal forecast subscribers', why: 'Measures reach of the early-warning advisory service.' },
      ],
    },
    actions: [
      { name: 'Climate-indexed insurance subsidy', year: 2021, investment: '€7.5M', type: 'Policy' },
      { name: 'Seasonal forecast advisory service', year: 2022, investment: '€2.2M', type: 'Early warning' },
      { name: 'Farmer cooperative outreach programme', year: 2023, investment: '€1.8M', type: 'Extension' },
    ],
    results: [
      { label: 'Insurance enrolment', deltaText: '14%', direction: 'up', good: true, spark: [100, 104, 109, 114, 119, 123, 124] },
      { label: 'Forecast subscribers', deltaText: '37%', direction: 'up', good: true, spark: [100, 111, 124, 136, 145, 150, 152] },
      { label: 'Uninsured cropland area', deltaText: '11%', direction: 'down', good: true, spark: [100, 98, 96, 93, 91, 90, 89] },
    ],
    insight: {
      text: 'Enrolment grew fastest through cooperative outreach rather than the subsidy alone, farmers were more likely to sign up after hearing from a peer who had filed a successful claim.',
      uncertainty: 'Enrolment figures are self-reported by insurers; cross-regional comparisons should be treated as indicative rather than precise.',
    },
    related: [
      { region: 'Thessaly, Greece', action: 'Forecast advisory service', outcomeLabel: 'Forecast subscribers', deltaText: '29%', direction: 'up', good: true },
      { region: 'Alentejo, Portugal', action: 'Cooperative outreach', outcomeLabel: 'Insurance enrolment', deltaText: '17%', direction: 'up', good: true },
      { region: 'Andalusia, Spain', action: 'Insurance subsidy only', outcomeLabel: 'Insurance enrolment', deltaText: '8%', direction: 'up', good: true },
    ],
  },

  'reduce-fuel-load': {
    region: 'Provence, France',
    baseline: { label: 'High fuel-load forest area', value: '126,000 ha', note: "Provence-Alpes-Côte d'Azur, 2024" },
    intro:
      'Decades of reduced grazing and forest management have left large areas of forest in Provence with dense, continuous fuel loads that allow fires to spread faster and burn hotter.',
    ingredients: {
      hazard: [
        { name: 'Fire weather index', why: 'Combines temperature, humidity and wind into a standard daily fire-danger measure.' },
        { name: 'Fuel moisture content', why: 'The direct physical driver of how easily vegetation ignites and spreads fire.' },
      ],
      exposure: [
        { name: 'Forest area at the wildland-urban interface', why: 'Where fuel and settlement overlap, consequences of ignition are highest.' },
        { name: 'Untreated high fuel-load area', why: 'Sets the scale of the fuel reduction task still outstanding.' },
      ],
      vulnerability: [
        { name: 'Land abandonment rate', why: 'Abandoned agricultural land is a major driver of fuel accumulation.' },
        { name: 'Single-access-road communities', why: 'Limited evacuation routes raise the consequence of a fast-moving fire.' },
      ],
      adaptation: [
        { name: 'Fuel break network length', why: 'Tracks the primary physical measure for slowing fire spread.' },
        { name: 'Prescribed burn / grazing area', why: 'Measures active fuel-load reduction rather than passive breaks alone.' },
      ],
    },
    actions: [
      { name: 'Fuel break network expansion', year: 2020, investment: '€8.9M', type: 'Land management' },
      { name: 'Prescribed grazing programme', year: 2022, investment: '€3.6M', type: 'Land management' },
      { name: 'Prescribed burn pilot', year: 2023, investment: '€2.1M', type: 'Land management' },
    ],
    results: [
      { label: 'High fuel-load forest area', deltaText: '11%', direction: 'down', good: true, spark: [100, 99, 97, 95, 93, 90, 89] },
      { label: 'Fuel break network length', deltaText: '28%', direction: 'up', good: true, spark: [100, 106, 114, 120, 125, 128, 128] },
      { label: 'Area under prescribed grazing', deltaText: '44%', direction: 'up', good: true, spark: [100, 112, 127, 140, 150, 155, 144] },
    ],
    insight: {
      text: 'Fuel breaks combined with prescribed grazing reduced fuel load roughly 40% faster than fuel breaks alone, though growth in grazing area has slowed as the most accessible land is already enrolled.',
      uncertainty: 'Fuel load is estimated from periodic LiDAR surveys roughly every two years; year-to-year change is interpolated between survey dates.',
    },
    related: [
      { region: 'Andalusia, Spain', action: 'Prescribed burn programme', outcomeLabel: 'High fuel-load area', deltaText: '8%', direction: 'down', good: true },
      { region: 'Attica, Greece', action: 'Fuel break expansion', outcomeLabel: 'Fuel break network length', deltaText: '19%', direction: 'up', good: true },
      { region: 'Alentejo, Portugal', action: 'Prescribed grazing', outcomeLabel: 'Area under grazing', deltaText: '31%', direction: 'up', good: true },
    ],
  },

  'wildfire-detection-response': {
    region: 'Andalusia, Spain',
    baseline: { label: 'Average time to first response', value: '14 min', note: 'high-risk zones, Andalusia, 2024' },
    intro:
      'Average response time in high-risk zones has fallen sharply since a satellite and camera-based detection network came online, but coverage gaps remain across the most remote forest areas.',
    ingredients: {
      hazard: [
        { name: 'Fire weather index', why: 'High-danger days are when fast detection matters most.' },
        { name: 'Historical ignition density', why: 'Identifies where detection investment has the highest expected payoff.' },
      ],
      exposure: [
        { name: 'Forest area outside camera coverage', why: 'Detection gaps translate directly into slower response.' },
        { name: 'Communities beyond 20-minute response range', why: 'Sets the population most exposed to a slow initial attack.' },
      ],
      vulnerability: [
        { name: 'Single-lane access road areas', why: 'Slows both detection-crew arrival and evacuation.' },
        { name: 'Volunteer-dependent response zones', why: 'Response capacity is thinner where professional crews are farther away.' },
      ],
      adaptation: [
        { name: 'Detection network coverage', why: 'Tracks the share of high-risk forest under active monitoring.' },
        { name: 'Average time to first response', why: 'The outcome measure detection investment is meant to improve.' },
      ],
    },
    actions: [
      { name: 'Satellite and camera detection network', year: 2021, investment: '€12.5M', type: 'Monitoring' },
      { name: 'Additional rapid-attack helicopter base', year: 2022, investment: '€6.8M', type: 'Response' },
      { name: 'Volunteer crew training expansion', year: 2023, investment: '€2.4M', type: 'Preparedness' },
    ],
    results: [
      { label: 'Average time to first response', deltaText: '31%', direction: 'down', good: true, spark: [100, 96, 91, 85, 79, 72, 69] },
      { label: 'Detection network coverage', deltaText: '38%', direction: 'up', good: true, spark: [100, 109, 120, 129, 136, 138, 138] },
      { label: 'Area burned per ignition', deltaText: '19%', direction: 'down', good: true, spark: [100, 97, 93, 89, 85, 82, 81] },
    ],
    insight: {
      text: 'Area burned per ignition fell most in zones that gained both camera coverage and a closer helicopter base, detection alone, without a faster response asset nearby, showed a smaller effect.',
      uncertainty: 'Area-burned-per-ignition is sensitive to yearly weather variation; multi-year averaging reduces but does not eliminate this noise.',
    },
    related: [
      { region: 'Provence, France', action: 'Camera detection network', outcomeLabel: 'Detection coverage', deltaText: '26%', direction: 'up', good: true },
      { region: 'Attica, Greece', action: 'Helicopter base addition', outcomeLabel: 'Time to first response', deltaText: '22%', direction: 'down', good: true },
      { region: 'Puglia, Italy', action: 'Volunteer crew training', outcomeLabel: 'Area burned per ignition', deltaText: '9%', direction: 'down', good: true },
    ],
  },

  'community-wildfire-preparedness': {
    region: 'Attica, Greece',
    baseline: { label: 'Homes with a defensible space buffer', value: '22%', note: 'wildland-urban interface, Attica' },
    intro:
      'Most homes at the wildland-urban interface in Attica still lack a cleared defensible space buffer, and many communities have never rehearsed an evacuation route.',
    ingredients: {
      hazard: [
        { name: 'Fire weather index', why: 'Sets the frequency of conditions communities need to be ready for.' },
        { name: 'Ember transport distance', why: 'Determines how far from the fire front a home is still at risk.' },
      ],
      exposure: [
        { name: 'Homes at the wildland-urban interface', why: 'The population this adaptation case is specifically designed to protect.' },
        { name: 'Communities with a single evacuation route', why: 'Concentrates consequence if that route is blocked.' },
      ],
      vulnerability: [
        { name: 'Households without a fire plan', why: 'Absence of a plan is the strongest predictor of delayed evacuation.' },
        { name: 'Elderly and mobility-limited residents', why: 'Slower evacuation raises the consequence of a fast-moving fire.' },
      ],
      adaptation: [
        { name: 'Defensible space compliance', why: 'The main home-level measure that reduces ignition risk from embers.' },
        { name: 'Households with a rehearsed evacuation plan', why: 'Tracks community-level readiness, not just the physical buffer.' },
      ],
    },
    actions: [
      { name: 'Defensible space grant and inspection programme', year: 2021, investment: '€4.7M', type: 'Policy' },
      { name: 'Community evacuation drills', year: 2022, investment: '€1.3M', type: 'Preparedness' },
      { name: 'Neighbourhood fire warden network', year: 2023, investment: '€1.9M', type: 'Community' },
    ],
    results: [
      { label: 'Defensible space compliance', deltaText: '26%', direction: 'up', good: true, spark: [100, 106, 114, 121, 127, 131, 131] },
      { label: 'Households with an evacuation plan', deltaText: '34%', direction: 'up', good: true, spark: [100, 110, 122, 134, 142, 148, 149] },
      { label: 'Structures lost per fire event', deltaText: '21%', direction: 'down', good: true, spark: [100, 97, 93, 89, 84, 80, 79] },
    ],
    insight: {
      text: 'Neighbourhoods with an active fire warden saw compliance rates roughly 50% higher than those relying on the grant programme alone, a local, trusted contact appears to matter more than the inspection requirement.',
      uncertainty:
        'Structures-lost figures are drawn from a small number of fire events over three seasons and are sensitive to where those specific fires occurred.',
    },
    related: [
      { region: 'Provence, France', action: 'Fire warden network', outcomeLabel: 'Defensible space compliance', deltaText: '21%', direction: 'up', good: true },
      { region: 'Andalusia, Spain', action: 'Evacuation drills', outcomeLabel: 'Households with a plan', deltaText: '27%', direction: 'up', good: true },
      { region: 'Puglia, Italy', action: 'Grant and inspection programme', outcomeLabel: 'Structures lost per event', deltaText: '13%', direction: 'down', good: true },
    ],
  },

  'reduce-erosion-exposure': {
    region: 'Zeeland, Netherlands',
    baseline: { label: 'Coastline retreating faster than 1m per year', value: '38 km', note: 'Zeeland coast, 2024' },
    intro:
      'Roughly a third of the open coastline in Zeeland is now retreating faster than one metre a year, putting a growing share of near-shore infrastructure within the erosion buffer set decades ago.',
    ingredients: {
      hazard: [
        { name: 'Shoreline retreat rate', why: 'Direct physical measure of the erosion hazard.' },
        { name: 'Storm surge frequency', why: 'Storm events are what convert gradual erosion into sudden loss.' },
      ],
      exposure: [
        { name: 'Assets within the erosion buffer', why: 'Property and infrastructure at risk within the projected retreat zone.' },
        { name: 'Population in low-lying coastal zones', why: 'Residents exposed to both erosion and surge simultaneously.' },
      ],
      vulnerability: [
        { name: 'Reliance on a single access road', why: 'Coastal communities often have limited evacuation and resupply routes.' },
        { name: 'Tourism-dependent local economy', why: 'Erosion threatens the beach asset the local economy depends on.' },
      ],
      adaptation: [
        { name: 'Sand nourishment volume', why: 'The primary measure used to offset erosion along this coastline.' },
        { name: 'Coastline under a managed buffer zone', why: 'Tracks how much of the coast has adopted a formal erosion-management plan.' },
      ],
    },
    actions: [
      { name: 'Sand nourishment programme', year: 2020, investment: '€21M', type: 'Nature-based' },
      { name: 'Dune reinforcement', year: 2022, investment: '€9.4M', type: 'Infrastructure' },
      { name: 'Coastal buffer zoning update', year: 2023, investment: '€1.1M', type: 'Policy' },
    ],
    results: [
      { label: 'Coastline retreating faster than 1m/yr', deltaText: '9%', direction: 'down', good: true, spark: [100, 99, 98, 96, 94, 92, 91] },
      { label: 'Coastline under managed buffer', deltaText: '31%', direction: 'up', good: true, spark: [100, 107, 116, 124, 130, 132, 131] },
      { label: 'Assets within erosion buffer', deltaText: '6%', direction: 'down', good: true, spark: [100, 99, 98, 97, 96, 95, 94] },
    ],
    insight: {
      text: 'Sections that received both nourishment and dune reinforcement show erosion rates stabilising, while nourishment-only sections continue to retreat, just more slowly.',
      uncertainty: "Retreat rates are measured by annual aerial survey; short-term storm impact can temporarily distort a single year's reading.",
    },
    related: [
      { region: 'Puglia, Italy', action: 'Dune reinforcement', outcomeLabel: 'Shoreline retreat rate', deltaText: '5%', direction: 'down', good: true },
      { region: 'Ebro Delta, Spain', action: 'Buffer zoning update', outcomeLabel: 'Coastline under managed buffer', deltaText: '22%', direction: 'up', good: true },
      { region: 'Veneto, Italy', action: 'Sand nourishment', outcomeLabel: 'Assets within erosion buffer', deltaText: '4%', direction: 'down', good: true },
    ],
  },

  'strengthen-coastal-defences': {
    region: 'Puglia, Italy',
    baseline: { label: 'Coastline with adequate surge protection', value: '52%', note: 'Puglia coast, 2024' },
    intro:
      "Just over half of the developed coastline in Puglia currently meets the region's updated storm surge protection standard, following a series of damaging surge events over the past decade.",
    ingredients: {
      hazard: [
        { name: 'Storm surge height, design event', why: 'Sets the physical threshold coastal defences are engineered against.' },
        { name: 'Sea-level rise trend', why: 'Steadily raises the baseline surge defences must clear.' },
      ],
      exposure: [
        { name: 'Assets behind sub-standard defences', why: 'Property still exposed despite existing but inadequate protection.' },
        { name: 'Critical infrastructure in the surge zone', why: 'Ports, power and water assets carry consequences beyond direct damage.' },
      ],
      vulnerability: [
        { name: 'Ageing engineered defences', why: 'Older sea walls were often designed to a lower historical standard.' },
        { name: 'Limited natural buffer remaining', why: 'Where dunes or wetlands have been lost, engineered defences carry the full load.' },
      ],
      adaptation: [
        { name: 'Coastline meeting surge protection standard', why: 'The core outcome measure this adaptation case is built around.' },
        { name: 'Hybrid defence length', why: 'Tracks uptake of the combined engineered plus nature-based approach shown to perform best in extreme events.' },
      ],
    },
    actions: [
      { name: 'Sea wall reinforcement', year: 2020, investment: '€18M', type: 'Infrastructure' },
      { name: 'Living shoreline and wetland restoration', year: 2022, investment: '€7.2M', type: 'Nature-based' },
      { name: 'Storm surge barrier upgrade', year: 2023, investment: '€25M', type: 'Infrastructure' },
    ],
    results: [
      { label: 'Coastline meeting surge standard', deltaText: '14%', direction: 'up', good: true, spark: [100, 103, 107, 111, 114, 116, 116] },
      { label: 'Hybrid defence length', deltaText: '36%', direction: 'up', good: true, spark: [100, 110, 122, 133, 141, 145, 144] },
      { label: 'Assets behind sub-standard defences', deltaText: '12%', direction: 'down', good: true, spark: [100, 98, 96, 93, 91, 89, 88] },
    ],
    insight: {
      text: 'Hybrid sections held up better in the 2023 surge event than engineered-only sections of comparable exposure, reinforcing the case for combining wetland restoration with hard infrastructure rather than choosing one.',
      uncertainty: 'The performance comparison is based on a single storm event; more events are needed before treating the hybrid advantage as statistically robust.',
    },
    related: [
      { region: 'Zeeland, Netherlands', action: 'Storm surge barrier upgrade', outcomeLabel: 'Coastline meeting standard', deltaText: '18%', direction: 'up', good: true },
      { region: 'Ebro Delta, Spain', action: 'Wetland restoration', outcomeLabel: 'Hybrid defence length', deltaText: '24%', direction: 'up', good: true },
      { region: 'Veneto, Italy', action: 'Sea wall reinforcement', outcomeLabel: 'Assets behind sub-standard defences', deltaText: '9%', direction: 'down', good: true },
    ],
  },

  'managed-retreat-planning': {
    region: 'Ebro Delta, Spain',
    baseline: { label: 'Households in the highest-risk retreat zone', value: '1,150', note: 'Ebro Delta coastal fringe, 2024' },
    intro:
      "A defined stretch of the Ebro Delta coastline is now projected to be below regular tidal reach within 30 years under the region's adopted sea-level scenario, prompting the first formal managed-retreat planning process of its kind in the country.",
    ingredients: {
      hazard: [
        { name: 'Projected sea-level rise, 30-year', why: 'Sets the planning horizon and the geographic scope of retreat.' },
        { name: 'Frequency of nuisance flooding', why: "An early, tangible sign of the retreat zone's changing baseline." },
      ],
      exposure: [
        { name: 'Households in the projected retreat zone', why: 'The population this planning process is designed to support.' },
        { name: 'Public infrastructure in the retreat zone', why: 'Roads, utilities and schools that will also need relocation or decommissioning.' },
      ],
      vulnerability: [
        { name: 'Homeowners without relocation savings', why: 'Financial capacity determines whether retreat is voluntary or forced.' },
        { name: 'Multi-generational residency', why: 'Longer-rooted households often face higher non-financial cost from relocation.' },
      ],
      adaptation: [
        { name: 'Households enrolled in the relocation programme', why: 'Tracks voluntary uptake of the primary policy instrument.' },
        { name: 'Land use plan adopted for freed coastal land', why: 'Determines whether retreat is followed by a clear, planned land-use outcome.' },
      ],
    },
    actions: [
      { name: 'Managed retreat planning process launched', year: 2022, investment: '€1.4M', type: 'Policy' },
      { name: 'Voluntary relocation compensation scheme', year: 2023, investment: '€16M', type: 'Policy' },
      { name: 'Freed-land renaturalisation plan', year: 2024, investment: '€3.8M', type: 'Nature-based' },
    ],
    results: [
      { label: 'Households enrolled', deltaText: '24%', direction: 'up', good: true, spark: [100, 105, 111, 117, 122, 124, 124] },
      { label: 'Nuisance flooding frequency', deltaText: '15%', direction: 'up', good: false, spark: [100, 103, 107, 110, 113, 115, 115] },
      { label: 'Freed land under a renaturalisation plan', deltaText: '41%', direction: 'up', good: true, spark: [100, 112, 127, 141, 151, 155, 141] },
    ],
    insight: {
      text: 'Enrolment has grown steadily but remains well below the share of households the projection identifies as highest-risk, planners note that compensation levels, not risk awareness, are now the main barrier to faster uptake.',
      uncertainty:
        'This is the first managed-retreat programme of its kind in the country; there is limited comparable evidence yet on long-term outcomes for relocated households.',
    },
    related: [
      { region: 'Zeeland, Netherlands', action: 'Coastal buffer zoning', outcomeLabel: 'Households enrolled', deltaText: '9%', direction: 'up', good: true },
      { region: 'Veneto, Italy', action: 'Freed-land renaturalisation', outcomeLabel: 'Land under renaturalisation plan', deltaText: '19%', direction: 'up', good: true },
      { region: 'Puglia, Italy', action: 'Relocation compensation scheme', outcomeLabel: 'Households enrolled', deltaText: '13%', direction: 'up', good: true },
    ],
  },

  'urban-green-infrastructure': {
    region: 'Bavaria, Germany',
    baseline: { label: 'Impervious surface coverage', value: '68%', note: 'Munich metropolitan core, 2024' },
    intro:
      'The urban core of Munich remains heavily paved, limiting both natural drainage capacity and passive cooling just as summer heat events and intense rainfall are both becoming more frequent.',
    ingredients: {
      hazard: [
        { name: 'Combined heat-and-heavy-rain event frequency', why: 'Cities increasingly face both hazards in the same season, sometimes the same week.' },
        { name: 'Peak stormwater runoff rate', why: 'Sets the drainage load green infrastructure needs to absorb.' },
      ],
      exposure: [
        { name: 'Impervious surface coverage', why: 'Directly drives both runoff and heat retention.' },
        { name: 'Population in low-green-cover districts', why: 'Identifies residents missing out on the cooling and drainage co-benefits.' },
      ],
      vulnerability: [
        { name: 'Districts below green space benchmark', why: 'Flags where the amenity and resilience gap is largest.' },
        { name: 'Combined sewer overflow risk areas', why: 'Older drainage systems compound the runoff exposure.' },
      ],
      adaptation: [
        { name: 'Green infrastructure area', why: 'Tracks the combined footprint of parks, green roofs and rain gardens.' },
        { name: 'Permeable surface conversion', why: 'Measures direct reduction of the impervious surface driving both hazards.' },
      ],
    },
    actions: [
      { name: 'Green roof mandate for new builds', year: 2021, investment: '—', type: 'Regulation' },
      { name: 'Rain garden and bioswale programme', year: 2022, investment: '€9.8M', type: 'Nature-based' },
      { name: 'Permeable pavement retrofit', year: 2023, investment: '€6.3M', type: 'Infrastructure' },
    ],
    results: [
      { label: 'Impervious surface coverage', deltaText: '5%', direction: 'down', good: true, spark: [100, 100, 99, 98, 97, 96, 95] },
      { label: 'Green infrastructure area', deltaText: '19%', direction: 'up', good: true, spark: [100, 104, 109, 114, 117, 119, 119] },
      { label: 'Peak stormwater runoff', deltaText: '12%', direction: 'down', good: true, spark: [100, 99, 97, 94, 91, 89, 88] },
    ],
    insight: {
      text: 'Runoff reduction has been concentrated in districts that combined rain gardens with permeable pavement retrofits, green roofs alone, while helping with cooling, showed a smaller drainage effect.',
      uncertainty: 'Runoff figures are modelled from a hydrological simulation calibrated against a subset of monitored outfalls, not measured city-wide.',
    },
    related: [
      { region: 'Wallonia, Belgium', action: 'Rain garden programme', outcomeLabel: 'Peak stormwater runoff', deltaText: '9%', direction: 'down', good: true },
      { region: 'Lyon metropolitan area, France', action: 'Permeable pavement retrofit', outcomeLabel: 'Impervious surface coverage', deltaText: '4%', direction: 'down', good: true },
      { region: 'Attica, Greece', action: 'Green roof mandate', outcomeLabel: 'Green infrastructure area', deltaText: '14%', direction: 'up', good: true },
    ],
  },

  'critical-infrastructure-resilience': {
    region: 'Thessaloniki Plain, Greece',
    baseline: { label: 'Substations in flood-risk zones', value: '17%', note: 'Thessaloniki metropolitan grid, 2024' },
    intro:
      'A significant share of electricity substations and pumping stations in Thessaloniki sit within mapped flood-risk zones, creating a compound failure pathway where a flood event can also take down power and water services.',
    ingredients: {
      hazard: [
        { name: 'Compound hazard co-occurrence', why: 'The specific risk is two systems failing together, not either alone.' },
        { name: 'Extreme wind and flood frequency', why: 'The two hazard types most likely to disrupt infrastructure simultaneously.' },
      ],
      exposure: [
        { name: 'Critical facilities in hazard zones', why: 'Substations, pumping stations and depots inside mapped risk areas.' },
        { name: 'Population served by single-point-of-failure assets', why: 'Shows how many residents depend on infrastructure with no backup.' },
      ],
      vulnerability: [
        { name: 'Facilities without backup power', why: 'Determines whether a single outage cascades into a wider service failure.' },
        { name: 'Ageing infrastructure share', why: 'Older assets are typically less resilient to compound stress.' },
      ],
      adaptation: [
        { name: 'Critical facilities hardened or relocated', why: 'Direct measure of exposure reduction for the highest-consequence assets.' },
        { name: 'Facilities with backup power or redundancy', why: 'Tracks the measure that limits how far a single failure can cascade.' },
      ],
    },
    actions: [
      { name: 'Substation flood-proofing programme', year: 2021, investment: '€13M', type: 'Infrastructure' },
      { name: 'Backup power, water pumping stations', year: 2022, investment: '€6.7M', type: 'Infrastructure' },
      { name: 'Critical asset relocation, 2 facilities', year: 2023, investment: '€9M', type: 'Infrastructure' },
    ],
    results: [
      { label: 'Substations in flood-risk zones', deltaText: '8%', direction: 'down', good: true, spark: [100, 99, 97, 96, 94, 93, 92] },
      { label: 'Facilities with backup power', deltaText: '29%', direction: 'up', good: true, spark: [100, 106, 113, 120, 126, 129, 129] },
      { label: 'Compound-failure incidents per year', deltaText: '23%', direction: 'down', good: true, spark: [100, 96, 91, 86, 81, 78, 77] },
    ],
    insight: {
      text: 'Backup power installation delivered the fastest reduction in compound-failure incidents, flood-proofing individual substations takes longer and is being phased in over a multi-year programme.',
      uncertainty: 'Compound-failure incident counts rely on utility incident logs, which may undercount short outages that self-resolve quickly.',
    },
    related: [
      { region: 'Veneto, Italy', action: 'Substation flood-proofing', outcomeLabel: 'Substations in flood-risk zones', deltaText: '5%', direction: 'down', good: true },
      { region: 'Zeeland, Netherlands', action: 'Backup power installation', outcomeLabel: 'Facilities with backup power', deltaText: '21%', direction: 'up', good: true },
      { region: 'Lyon metropolitan area, France', action: 'Critical asset relocation', outcomeLabel: 'Compound-failure incidents', deltaText: '17%', direction: 'down', good: true },
    ],
  },

  'integrated-urban-risk-governance': {
    region: 'Lyon metropolitan area, France',
    baseline: { label: 'Departments with a shared climate risk register', value: '3 of 11', note: 'Lyon metropolitan area, 2024' },
    intro:
      'Climate risk information in the Lyon metropolitan area has historically been held separately by transport, water, health and planning departments, slowing coordinated response to compound events.',
    ingredients: {
      hazard: [
        { name: 'Multi-hazard event frequency', why: 'Governance gaps matter most when more than one hazard department must respond at once.' },
        { name: 'Cross-department response time, drill-tested', why: 'A direct measure of how well the current governance structure actually coordinates.' },
      ],
      exposure: [
        { name: 'Population served by uncoordinated response zones', why: 'Where department boundaries do not match the geography of a compound event.' },
        { name: 'Departments without shared risk data', why: 'Sets the scope of the coordination gap this adaptation case addresses.' },
      ],
      vulnerability: [
        { name: 'Overlapping hazard zones across department boundaries', why: 'Explains why single-department planning misses compound risk.' },
        { name: 'Absence of a joint incident command protocol', why: 'A specific, fixable governance gap rather than a general capacity issue.' },
      ],
      adaptation: [
        { name: 'Departments with a shared climate risk register', why: 'The core structural measure of integrated governance.' },
        { name: 'Joint multi-hazard response exercises held', why: 'Tracks whether shared data translates into practiced coordination.' },
      ],
    },
    actions: [
      { name: 'Shared climate risk data platform', year: 2022, investment: '€3.2M', type: 'Governance' },
      { name: 'Joint incident command protocol adopted', year: 2023, investment: '—', type: 'Governance' },
      { name: 'Cross-department response exercises', year: 2023, investment: '€0.9M', type: 'Preparedness' },
    ],
    results: [
      { label: 'Departments with shared risk register', deltaText: '+5 depts', direction: 'up', good: true, spark: [100, 113, 138, 163, 188, 213, 238] },
      { label: 'Cross-department response time, drill', deltaText: '34%', direction: 'down', good: true, spark: [100, 95, 88, 81, 73, 67, 66] },
      { label: 'Joint response exercises held per year', deltaText: '+4 / yr', direction: 'up', good: true, spark: [100, 120, 150, 180, 210, 240, 250] },
    ],
    insight: {
      text: 'Drill-tested response times improved most after the joint incident command protocol was adopted, not simply from data-sharing alone, practiced coordination mattered more than shared dashboards by themselves.',
      uncertainty: 'Response-time figures come from scheduled drills, which may not fully reflect coordination under the pressure of a real event.',
    },
    related: [
      { region: 'Thessaloniki Plain, Greece', action: 'Shared risk data platform', outcomeLabel: 'Departments with shared register', deltaText: '+3 depts', direction: 'up', good: true },
      { region: 'Bavaria, Germany', action: 'Joint response exercises', outcomeLabel: 'Response time, drill', deltaText: '19%', direction: 'down', good: true },
      { region: 'Wallonia, Belgium', action: 'Incident command protocol', outcomeLabel: 'Response time, drill', deltaText: '12%', direction: 'down', good: true },
    ],
  },
}
