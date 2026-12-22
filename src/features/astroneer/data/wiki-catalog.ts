import type { Item, Recipe } from '../catalog'

export const wikiItems = [
  { id: 'automaton-009', name: 'Automaton 009', raw: false },
  { id: 'beach-ball', name: 'Beach Ball', raw: false },
  { id: 'blue-firework', name: 'Blue Firework', raw: false },
  { id: 'composter', name: 'Composter', raw: false },
  { id: 'cosmic-bauble', name: 'Cosmic Bauble', raw: false },
  { id: 'gravity-globe', name: 'Gravity Globe', raw: true },
  { id: 'green-firework', name: 'Green Firework', raw: false },
  { id: 'hybrid-rose-seed', name: 'Hybrid Rose Seed', raw: false },
  { id: 'icon-sign', name: 'Icon Sign', raw: false },
  { id: 'large-starship-horn', name: 'Large Starship Horn', raw: true },
  { id: 'mega-mini-training-shuttle', name: 'Mega-Mini Training Shuttle', raw: false },
  { id: 'mega-printer-platform', name: 'Mega-Printer Platform', raw: false },
  { id: 'mega-x-platform', name: 'Mega-X Platform', raw: false },
  { id: 'orange-firework', name: 'Orange Firework', raw: false },
  { id: 'small-squeaker-horn', name: 'Small Squeaker Horn', raw: true },
  { id: 'space-port', name: 'Space Port', raw: false },
  { id: 'stone-figurine', name: 'Stone Figurine', raw: true },
  { id: 'teal-firework', name: 'Teal Firework', raw: false },
  { id: 'tether-dropper', name: 'Tether Dropper', raw: false },
  { id: 'vehicle-port', name: 'Vehicle Port', raw: false },
  { id: 'violet-firework', name: 'Violet Firework', raw: false },
  { id: 'walkway-bundle', name: 'Walkway Bundle', raw: false },
  { id: 'yellow-firework', name: 'Yellow Firework', raw: false },
] satisfies Item[]

export const wikiRecipeNotes: Record<string, Recipe['note']> = {
  'mega-x-platform': 'megastructureAnchor',
  omnugget: 'breakdownRecipe',
  'space-port': 'megastructureAnchor',
  'vehicle-port': 'megastructureAnchor',
}

function wikiRecipe(
  item: string,
  name: string,
  station: string,
  ingredients: Record<string, number>,
  note?: Recipe['note'],
): Recipe {
  return {
    id: item,
    name,
    alternate: false,
    outputs: [{ item, quantity: 1 }],
    ingredients: Object.entries(ingredients).map(([input, quantity]) => ({
      options: [input],
      quantity,
    })),
    stations: [station],
    note,
  }
}

// Recipes from the corresponding item pages in the official Astroneer Wiki and patch notes.
export const wikiRecipes = [
  wikiRecipe('composter', 'Composter', 'medium-printer', {
    'nanocarbon-alloy': 1,
    diamond: 1,
    rubber: 1,
  }),
  {
    id: 'compost-soil',
    name: 'Compost Soil',
    alternate: true,
    outputs: [{ item: 'soil', quantity: 1 }],
    ingredients: [{ options: ['organic'], quantity: 100 }],
    stations: ['composter'],
    note: 'composterSoil',
  },
  wikiRecipe('icon-sign', 'Icon Sign', 'small-printer', { resin: 1, glass: 1 }),
  wikiRecipe('tether-dropper', 'Tether Dropper', 'small-printer', {
    compound: 1,
    'tungsten-carbide': 1,
  }),
  wikiRecipe('walkway-bundle', 'Walkway Bundle', 'small-printer', { resin: 1, aluminum: 1 }),
  wikiRecipe(
    'mega-x-platform',
    'Mega-X Platform',
    'mega-printer-platform',
    { resin: 16, iron: 4, ceramic: 4 },
    'megastructureAnchor',
  ),
  wikiRecipe(
    'space-port',
    'Space Port',
    'mega-printer-platform',
    { compound: 32, aluminum: 8, iron: 4, plastic: 4, rubber: 4 },
    'megastructureAnchor',
  ),
  wikiRecipe(
    'vehicle-port',
    'Vehicle Port',
    'mega-printer-platform',
    { resin: 32, ceramic: 8, titanium: 4, 'aluminum-alloy': 4, rubber: 4 },
    'megastructureAnchor',
  ),
  wikiRecipe(
    'mega-mini-training-shuttle',
    'Mega-Mini Training Shuttle',
    'large-printer',
    { aluminum: 1, iron: 1 },
    'intermodalMission',
  ),
  wikiRecipe(
    'cosmic-bauble',
    'Cosmic Bauble',
    'small-printer',
    { astronium: 1, scrap: 1 },
    'cheerRecipe',
  ),
  wikiRecipe(
    'automaton-009',
    'Automaton 009',
    'small-printer',
    { resipound: 1, diamond: 1 },
    'breakdownRecipe',
  ),
  wikiRecipe(
    'cosmic-automaton',
    'Cosmic Automaton',
    'small-printer',
    { 'cosmic-bauble': 1, 'automaton-009': 1 },
    'breakdownRecipe',
  ),
  wikiRecipe(
    'cosmic-squash',
    'Cosmic Squash',
    'medium-printer',
    { 'cosmic-bauble': 1, 'unknown-biofuel': 1, resipound: 1 },
    'breakdownRecipe',
  ),
  wikiRecipe(
    'noxomaton-002',
    'Noxomaton 002',
    'medium-printer',
    { noxothane: 1, 'automaton-009': 1, leek: 1 },
    'breakdownRecipe',
  ),
  wikiRecipe(
    'resipound',
    'Resipound',
    'small-printer',
    { silicone: 1, plastic: 1 },
    'breakdownRecipe',
  ),
] satisfies Recipe[]
