import { CHALLENGES } from './challenges.js'
import { RECIPE_DETAILS } from './recipeDetails.js'

// Per-language content overrides. Each entry is a lean "diff" against the
// English data in challenges.js / recipeDetails.js: only the actual text
// (intro paragraphs, titles, goals, tags, ingredient names/why, action
// names/types, result labels, insight text, peer action/outcome labels).
// Non-textual fields (colors, icons, numeric values, years, investment
// amounts, delta/direction/good/spark, proper-noun region names) live only
// once, in the English base, and are reused for every language.
import * as FR from './content/fr.js'
import * as ES from './content/es.js'
import * as DE from './content/de.js'
import * as IT from './content/it.js'
import * as PT from './content/pt.js'
import * as NL from './content/nl.js'
import * as DA from './content/da.js'
import * as SV from './content/sv.js'
import * as FI from './content/fi.js'
import * as PL from './content/pl.js'
import * as CS from './content/cs.js'
import * as SK from './content/sk.js'
import * as HU from './content/hu.js'
import * as RO from './content/ro.js'
import * as BG from './content/bg.js'
import * as HR from './content/hr.js'
import * as SL from './content/sl.js'
import * as EL from './content/el.js'
import * as ET from './content/et.js'
import * as LV from './content/lv.js'
import * as LT from './content/lt.js'
import * as GA from './content/ga.js'
import * as MT from './content/mt.js'
import * as ZH from './content/zh.js'
import * as AR from './content/ar.js'

const CONTENT_BY_LANG = {
  FR, ES, DE, IT, PT, NL, DA, SV, FI, PL, CS, SK, HU, RO, BG, HR, SL, EL, ET, LV, LT, GA, MT, ZH, AR,
}

export function getChallengeIntro(lang, key) {
  const override = CONTENT_BY_LANG[lang]?.CHALLENGE_CONTENT?.[key]?.intro
  if (override) return override
  return CHALLENGES.find((c) => c.key === key)?.intro
}

// Returns `fallbackRecipe` (the English {id,title,goal,tags} entry) with
// title/goal/tags swapped for the active language's translation, if one
// exists for this challenge/recipe combination.
export function getRecipeCard(lang, challengeKey, recipeId, fallbackRecipe) {
  const override = CONTENT_BY_LANG[lang]?.CHALLENGE_CONTENT?.[challengeKey]?.recipes?.[recipeId]
  if (!override) return fallbackRecipe
  return {
    ...fallbackRecipe,
    title: override.title ?? fallbackRecipe.title,
    goal: override.goal ?? fallbackRecipe.goal,
    tags: override.tags ?? fallbackRecipe.tags,
  }
}

function mergeIngredientGroup(baseGroup, overrideGroup) {
  return baseGroup.map((item, i) => ({
    name: overrideGroup?.[i]?.name ?? item.name,
    why: overrideGroup?.[i]?.why ?? item.why,
  }))
}

function mergeIngredients(base, override) {
  if (!override) return base
  return {
    hazard: mergeIngredientGroup(base.hazard, override.hazard),
    exposure: mergeIngredientGroup(base.exposure, override.exposure),
    vulnerability: mergeIngredientGroup(base.vulnerability, override.vulnerability),
    adaptation: mergeIngredientGroup(base.adaptation, override.adaptation),
  }
}

function mergeActions(base, override) {
  return base.map((item, i) => ({
    ...item,
    name: override?.[i]?.name ?? item.name,
    type: override?.[i]?.type ?? item.type,
  }))
}

function mergeResults(base, override) {
  return base.map((item, i) => ({
    ...item,
    label: override?.[i]?.label ?? item.label,
  }))
}

function mergeRelated(base, override) {
  return base.map((item, i) => ({
    ...item,
    action: override?.[i]?.action ?? item.action,
    outcomeLabel: override?.[i]?.outcomeLabel ?? item.outcomeLabel,
  }))
}

// Returns the full recipe evidence detail (see recipeDetails.js) for the
// active language: English fields with any available translated text
// merged in, index-aligned with the English base arrays.
export function getRecipeDetail(lang, recipeId) {
  const base = RECIPE_DETAILS[recipeId]
  if (!base) return null
  const override = CONTENT_BY_LANG[lang]?.RECIPE_DETAILS?.[recipeId]
  if (!override) return base

  return {
    region: base.region,
    baseline: {
      label: override.baselineLabel ?? base.baseline.label,
      value: base.baseline.value,
      note: override.baselineNote ?? base.baseline.note,
    },
    intro: override.intro ?? base.intro,
    ingredients: mergeIngredients(base.ingredients, override.ingredients),
    actions: mergeActions(base.actions, override.actions),
    results: mergeResults(base.results, override.results),
    insight: override.insight ?? base.insight,
    related: mergeRelated(base.related, override.related),
  }
}
