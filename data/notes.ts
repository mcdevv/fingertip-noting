// --- Types ---
export type Category = 'emotions' | 'body sensations' | 'thoughts'
export type SentimentValue = 1 | 2 | 3 | 4 | 5

export interface Note {
  abbreviation: string
  meaning: string
  category: Category
  sentiment: SentimentValue
}

export interface SentimentColorSet {
  bg: string
  text: string
  border: string
  dot: string
}

export interface CategoryStyleSet {
  bg: string
  text: string
  border: string
  badge: string
}

// --- Utility ---
export function sortAscending<T>({
  list,
  identifier,
}: {
  list: T[]
  identifier: (item: T) => string | number
}): T[] {
  if (list.length === 0) return []
  const firstValue = identifier(list[0])
  if (typeof firstValue === 'string') {
    return [...list].sort((a, b) =>
      (identifier(a) as string).localeCompare(identifier(b) as string)
    )
  }
  return [...list].sort(
    (a, b) => (identifier(a) as number) - (identifier(b) as number)
  )
}

// --- Note data ---
export const data: Note[] = [
  { abbreviation: 'vr', meaning: 'aversion', category: 'emotions', sentiment: 1 },
  { abbreviation: 'br', meaning: 'boredom', category: 'thoughts', sentiment: 2 },
  { abbreviation: 'cl', meaning: 'coolness', category: 'emotions', sentiment: 3 },
  { abbreviation: 'cm', meaning: 'calm', category: 'emotions', sentiment: 4 },
  { abbreviation: 'cr', meaning: 'curiosity', category: 'emotions', sentiment: 4 },
  { abbreviation: 'dj', meaning: 'adjusting', category: 'body sensations', sentiment: 3 },
  { abbreviation: 'fl', meaning: 'flowing', category: 'emotions', sentiment: 3 },
  { abbreviation: 'fr', meaning: 'fear', category: 'emotions', sentiment: 1 },
  { abbreviation: 'hp', meaning: 'hope', category: 'emotions', sentiment: 5 },
  { abbreviation: 'hr', meaning: 'hearing', category: 'body sensations', sentiment: 3 },
  { abbreviation: 'hs', meaning: 'happiness', category: 'emotions', sentiment: 5 },
  { abbreviation: 'hv', meaning: 'heaviness', category: 'body sensations', sentiment: 3 },
  { abbreviation: 'jy', meaning: 'joy', category: 'emotions', sentiment: 5 },
  { abbreviation: 'mg', meaning: 'imaging', category: 'thoughts', sentiment: 4 },
  { abbreviation: 'mp', meaning: 'impatience', category: 'thoughts', sentiment: 2 },
  { abbreviation: 'ms', meaning: 'amusement', category: 'emotions', sentiment: 4 },
  { abbreviation: 'ng', meaning: 'anger', category: 'emotions', sentiment: 1 },
  { abbreviation: 'nl', meaning: 'neutral', category: 'emotions', sentiment: 3 },
  { abbreviation: 'nn', meaning: 'planning', category: 'thoughts', sentiment: 3 },
  { abbreviation: 'np', meaning: 'unpleasant', category: 'emotions', sentiment: 2 },
  { abbreviation: 'nt', meaning: 'interest', category: 'emotions', sentiment: 5 },
  { abbreviation: 'nx', meaning: 'anxiety', category: 'emotions', sentiment: 2 },
  { abbreviation: 'pl', meaning: 'pleasant', category: 'emotions', sentiment: 4 },
  { abbreviation: 'pn', meaning: 'pain', category: 'body sensations', sentiment: 1 },
  { abbreviation: 'pr', meaning: 'pressure', category: 'body sensations', sentiment: 3 },
  { abbreviation: 'ps', meaning: 'pulsing', category: 'body sensations', sentiment: 3 },
  { abbreviation: 'rl', meaning: 'releasing', category: 'emotions', sentiment: 4 },
  { abbreviation: 'rr', meaning: 'irritation', category: 'emotions', sentiment: 2 },
  { abbreviation: 'rs', meaning: 'restlessness', category: 'body sensations', sentiment: 2 },
  { abbreviation: 'rx', meaning: 'relaxing', category: 'emotions', sentiment: 4 },
  { abbreviation: 'sd', meaning: 'sadness', category: 'emotions', sentiment: 1 },
  { abbreviation: 'ss', meaning: 'seeing', category: 'body sensations', sentiment: 3 },
  { abbreviation: 'tc', meaning: 'itching', category: 'body sensations', sentiment: 2 },
  { abbreviation: 'tg', meaning: 'tingling', category: 'body sensations', sentiment: 4 },
  { abbreviation: 'tk', meaning: 'thinking', category: 'thoughts', sentiment: 3 },
  { abbreviation: 'tn', meaning: 'tension', category: 'body sensations', sentiment: 2 },
  { abbreviation: 'tt', meaning: 'tightness', category: 'body sensations', sentiment: 2 },
  { abbreviation: 'tw', meaning: 'twitching', category: 'body sensations', sentiment: 2 },
  { abbreviation: 'vb', meaning: 'vibrating', category: 'body sensations', sentiment: 3 },
  { abbreviation: 'wd', meaning: 'wondering', category: 'thoughts', sentiment: 3 },
  { abbreviation: 'wn', meaning: 'wanting', category: 'emotions', sentiment: 2 },
  { abbreviation: 'wr', meaning: 'warmth', category: 'body sensations', sentiment: 3 },
  { abbreviation: 'wy', meaning: 'worry', category: 'emotions', sentiment: 2 },
]

// --- Style constants ---
export const SENTIMENT_COLORS: Record<SentimentValue, SentimentColorSet> = {
  1: { bg: 'bg-red-100', text: 'text-red-700', border: 'border-red-200', dot: 'bg-red-400' },
  2: { bg: 'bg-orange-100', text: 'text-orange-700', border: 'border-orange-200', dot: 'bg-orange-400' },
  3: { bg: 'bg-gray-100', text: 'text-gray-600', border: 'border-gray-200', dot: 'bg-gray-400' },
  4: { bg: 'bg-sky-100', text: 'text-sky-700', border: 'border-sky-200', dot: 'bg-sky-400' },
  5: { bg: 'bg-emerald-100', text: 'text-emerald-700', border: 'border-emerald-200', dot: 'bg-emerald-400' },
}

export const CATEGORY_STYLES: Record<Category, CategoryStyleSet> = {
  emotions: {
    bg: 'bg-violet-50',
    text: 'text-violet-700',
    border: 'border-violet-200',
    badge: 'bg-violet-100 text-violet-700 border-violet-200',
  },
  'body sensations': {
    bg: 'bg-amber-50',
    text: 'text-amber-700',
    border: 'border-amber-200',
    badge: 'bg-amber-100 text-amber-700 border-amber-200',
  },
  thoughts: {
    bg: 'bg-cyan-50',
    text: 'text-cyan-700',
    border: 'border-cyan-200',
    badge: 'bg-cyan-100 text-cyan-700 border-cyan-200',
  },
}
