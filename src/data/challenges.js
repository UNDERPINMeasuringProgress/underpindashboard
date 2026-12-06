import {
  IconWaves,
  IconSun,
  IconDroplet,
  IconSprout,
  IconFlame,
  IconMountains,
  IconBarChart,
} from '../components/icons.jsx'

// Static content for the home page's challenge picker and the challenge
// detail page. `key` maps to translations under
// challengeHome.challenges.<key>, `hazard` maps to an existing
// criteriaForm.hazards key so results/filters have something sensible to
// key off of once real data is wired in. `intro` and `recipes` are the
// English-only content shown on the challenge detail page (breadcrumb ->
// challenge -> pick a recipe), sourced from the underlying recipe evidence
// base — not yet translated into the other languages.
export const CHALLENGES = [
  {
    key: 'flooding',
    hazard: 'flooding',
    Icon: IconWaves,
    color: '#2a78d6',
    intro:
      "Across Europe's river basins and coastal cities, more frequent extreme rainfall and rising sea levels are pushing flood risk beyond historical norms. These adaptation cases cover the core adaptation pathways: keeping people and assets out of harm's way, preparing communities to respond, restoring natural buffers, and upgrading the drainage systems cities depend on.",
    recipes: [
      {
        id: 'reduce-population-exposure',
        title: 'Reduce population exposure to flooding',
        goal: 'Reduce people and assets exposed to flood risk.',
        tags: ['Exposure', 'Land use'],
      },
      {
        id: 'improve-flood-preparedness',
        title: 'Improve flood preparedness',
        goal: 'Improve early warning and emergency preparedness.',
        tags: ['Preparedness', 'Early warning'],
      },
      {
        id: 'nature-based-flood-protection',
        title: 'Increase nature-based flood protection',
        goal: 'Use ecosystem restoration to reduce flood impacts.',
        tags: ['Adaptation', 'Nature-based'],
      },
      {
        id: 'improve-urban-drainage',
        title: 'Improve urban drainage',
        goal: 'Reduce pluvial flood impacts in cities.',
        tags: ['Infrastructure', 'Urban'],
      },
    ],
  },
  {
    key: 'extremeHeat',
    hazard: 'heatwave',
    Icon: IconSun,
    color: '#d24444',
    intro:
      'Heatwaves are lengthening and intensifying across southern and central Europe, straining public health systems and urban infrastructure built for a cooler climate. These adaptation cases address exposure in cities, protection of vulnerable residents, and the thermal performance of buildings.',
    recipes: [
      {
        id: 'reduce-urban-heat-exposure',
        title: 'Reduce heat exposure in cities',
        goal: 'Lower ambient and surface temperatures in dense urban areas.',
        tags: ['Exposure', 'Urban greening'],
      },
      {
        id: 'protect-vulnerable-heat',
        title: 'Protect vulnerable populations from heatwaves',
        goal: 'Improve early warning and emergency response for at-risk residents.',
        tags: ['Preparedness', 'Public health'],
      },
      {
        id: 'building-thermal-resilience',
        title: 'Improve building thermal resilience',
        goal: 'Reduce indoor heat exposure through retrofits and design standards.',
        tags: ['Adaptation', 'Buildings'],
      },
    ],
  },
  {
    key: 'drought',
    hazard: 'drought',
    Icon: IconDroplet,
    color: '#c07e00',
    intro:
      'Reduced rainfall and rising irrigation demand are straining water supplies across the Mediterranean. These adaptation cases cover cutting water demand, protecting agricultural output through dry years, and expanding non-conventional water sources.',
    recipes: [
      {
        id: 'water-use-efficiency',
        title: 'Improve water-use efficiency',
        goal: 'Reduce non-agricultural water demand and network losses.',
        tags: ['Adaptation', 'Water supply'],
      },
      {
        id: 'agricultural-drought-resilience',
        title: 'Increase agricultural drought resilience',
        goal: 'Maintain agricultural output through dry years.',
        tags: ['Adaptation', 'Agriculture'],
      },
      {
        id: 'increase-water-reuse',
        title: 'Increase water reuse',
        goal: 'Expand non-conventional water sources to reduce reliance on rainfall.',
        tags: ['Adaptation', 'Water supply'],
      },
    ],
  },
  {
    key: 'agriculture',
    hazard: 'drought',
    Icon: IconSprout,
    color: '#227a22',
    intro:
      'Shifting rainfall patterns, heat stress and new pest pressure are reshaping what and how farmers can grow. These adaptation cases cover diversifying crops, managing soil and water together, and strengthening the safety nets that help farms absorb a bad season.',
    recipes: [
      {
        id: 'diversify-crops',
        title: 'Diversify crops for climate resilience',
        goal: 'Reduce single-crop climate risk through diversification.',
        tags: ['Adaptation', 'Crop planning'],
      },
      {
        id: 'soil-water-management',
        title: 'Improve soil and water management',
        goal: 'Build soil resilience to buffer both drought and heavy rainfall.',
        tags: ['Adaptation', 'Soil health'],
      },
      {
        id: 'farmer-early-warning-insurance',
        title: 'Strengthen farmer early-warning and insurance systems',
        goal: 'Help farms anticipate and financially absorb a bad season.',
        tags: ['Preparedness', 'Risk transfer'],
      },
    ],
  },
  {
    key: 'wildfire',
    hazard: 'wildfire',
    Icon: IconFlame,
    color: '#d15f26',
    intro:
      'Longer dry seasons and heavier fuel loads are extending wildfire risk across southern Europe well beyond the traditional summer peak. These adaptation cases address reducing fuel loads, improving detection and response, and preparing communities living at the wildland-urban interface.',
    recipes: [
      {
        id: 'reduce-fuel-load',
        title: 'Reduce wildfire fuel load',
        goal: 'Lower the volume and continuity of burnable vegetation in high-risk areas.',
        tags: ['Hazard reduction', 'Land management'],
      },
      {
        id: 'wildfire-detection-response',
        title: 'Improve wildfire early detection and response',
        goal: 'Reduce fire spread through faster detection and initial attack.',
        tags: ['Preparedness', 'Early warning'],
      },
      {
        id: 'community-wildfire-preparedness',
        title: 'Increase community wildfire preparedness',
        goal: 'Strengthen the ability of at-risk communities to prepare for and survive fire events.',
        tags: ['Preparedness', 'Community'],
      },
    ],
  },
  {
    key: 'coastalRisks',
    hazard: 'storm',
    Icon: IconMountains,
    color: '#159a72',
    intro:
      "Sea-level rise, storm surge and coastal erosion are converging on Europe's low-lying coastlines. These adaptation cases cover reducing exposure to erosion, strengthening coastal defences, and planning for the places where retreat is the more resilient long-term choice.",
    recipes: [
      {
        id: 'reduce-erosion-exposure',
        title: 'Reduce coastal erosion exposure',
        goal: 'Limit development and asset exposure in actively eroding coastal zones.',
        tags: ['Exposure', 'Land use'],
      },
      {
        id: 'strengthen-coastal-defences',
        title: 'Strengthen coastal defences',
        goal: 'Combine engineered and nature-based measures to reduce storm surge impact.',
        tags: ['Adaptation', 'Coastal defence'],
      },
      {
        id: 'managed-retreat-planning',
        title: 'Support managed retreat and relocation planning',
        goal: 'Plan and support relocation from the highest-risk coastal areas.',
        tags: ['Adaptation', 'Planning'],
      },
    ],
  },
  {
    key: 'urbanResilience',
    hazard: 'flooding',
    Icon: IconBarChart,
    color: '#5847ab',
    intro:
      'Cities concentrate exposure to nearly every climate hazard at once — heat, flooding, and strain on infrastructure not designed for today\'s extremes. These adaptation cases take a cross-cutting view: greening the urban fabric, hardening critical infrastructure, and governing risk across departments that too often work in isolation.',
    recipes: [
      {
        id: 'urban-green-infrastructure',
        title: 'Increase urban green infrastructure',
        goal: 'Expand green infrastructure to deliver cooling, drainage and amenity benefits together.',
        tags: ['Adaptation', 'Urban greening'],
      },
      {
        id: 'critical-infrastructure-resilience',
        title: 'Strengthen critical infrastructure resilience',
        goal: 'Harden power, water and transport systems against compound climate stress.',
        tags: ['Adaptation', 'Infrastructure'],
      },
      {
        id: 'integrated-urban-risk-governance',
        title: 'Improve integrated urban risk governance',
        goal: 'Coordinate climate risk management across city departments and agencies.',
        tags: ['Governance', 'Preparedness'],
      },
    ],
  },
]

export function totalRecipes() {
  return CHALLENGES.reduce((sum, c) => sum + c.recipes.length, 0)
}

// Unique regions referenced across the underlying recipe evidence base
// (Ebro Delta, Loire Valley, Veneto, Wallonia, Attica, Puglia, Andalusia,
// Thessaly, Alentejo, Murcia, Provence, Zeeland, Bavaria, Thessaloniki
// Plain, Lyon metropolitan area).
export function totalRegions() {
  return 15
}
