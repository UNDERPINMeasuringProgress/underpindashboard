// Chat assistant. Questions about the Copernicus data are answered from the
// JSON files themselves (see dataAnswers.js), so numbers are never invented.
//
// Optional: set VITE_CHAT_API_URL to a backend that wraps an LLM. The widget
// then sends it the question plus the data-based answer as "facts", and the
// LLM only has to phrase the reply:
//
//   POST <VITE_CHAT_API_URL>
//   body: { message: string, history: [{ role, text }], facts: string | null }
//   response: { reply: string }
//
// If the backend is missing or fails, the data-based answer is shown instead.
// Never put an LLM API key in this app: it would be public. Keep it on the
// backend (for example a Scaleway serverless function).

import { loadIndicatorFile } from './climateData.js'
import { answerQuestion } from './dataAnswers.js'

const DATA_FILES = {
  air_temperature: 'heat_temperature',
  precipitation: 'drought_precipitation',
  soil_moisture: 'drought_soil_moisture',
}

// Disaster-loss files (financial absorption), keyed by their file name.
const FINANCE_FILES = ['finance_flood', 'finance_storm', 'finance_wildfire', 'finance_heatwave', 'finance_countries']

async function loadFiles() {
  const files = {}
  await Promise.all(
    [...Object.entries(DATA_FILES), ...FINANCE_FILES.map((name) => [name, name])].map(async ([key, name]) => {
      try {
        files[key] = await loadIndicatorFile(name)
      } catch {
        // a missing file just means questions about it get a "not loaded" answer
      }
    })
  )
  return files
}

const FAQ = [
  {
    keywords: ['compare'],
    reply: 'The Compare page draws the selected indicator for the regions that have data on one chart. Use the checkboxes to show or hide regions.',
  },
  {
    keywords: ['map'],
    reply: 'The Map View colours each region by the latest annual value of the indicator you applied on the Overview page.',
  },
  {
    keywords: ['data', 'dataset', 'source', 'copernicus', 'era5'],
    reply:
      'All values come from the Copernicus Climate Change Service (ERA5-Land monthly averaged data). Dataset details are on the Data page.',
  },
  {
    keywords: ['export', 'download'],
    reply: 'Exports are available from the Export section, or the Export button on most pages.',
  },
  {
    keywords: ['report'],
    reply: 'The Data page describes each indicator: provider, spatial scale, time coverage, licence and how it is calculated. Copernicus publications such as the European State of the Climate are on climate.copernicus.eu.',
  },
]

const HELP =
  'I can answer questions about the data in this dashboard. Try: "Which region was hottest in 2023?", "What is the rainfall trend in Andalusia?", "Compare Bavaria and Veneto soil moisture", "How much of the flood losses in Bavaria was insured?" or "Are there any alerts?"'

export async function sendChatMessage(message, history = []) {
  const files = await loadFiles()
  const local = answerQuestion(message, files)

  const url = import.meta.env.VITE_CHAT_API_URL
  if (url) {
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, history, facts: local?.text ?? null }),
      })
      if (response.ok) {
        const { reply } = await response.json()
        if (reply) return reply
      }
    } catch {
      // fall through to the data-based answer
    }
  }

  if (local) return local.text
  const lower = message.toLowerCase()
  const match = FAQ.find((entry) => entry.keywords.some((k) => lower.includes(k)))
  return match ? match.reply : HELP
}
