import { data, Note, SENTIMENT_COLORS, SentimentValue } from '../data/notes'

interface NotedListProps {
  notes: Note[]
}

export default function NotedList({ notes }: NotedListProps) {
  const noteCounts = notes.reduce<Record<string, number>>((acc, note) => {
    acc[note.abbreviation] = (acc[note.abbreviation] || 0) + 1
    return acc
  }, {})

  if (notes.length === 0) return null

  return (
    <div
      id="fn-noted-list"
      className="bg-white rounded-xl border border-gray-200 shadow-sm p-5"
    >
      <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
        Noted ({notes.length})
      </h2>
      <div className="space-y-1">
        {Object.entries(noteCounts)
          .sort(([a], [b]) => a.localeCompare(b))
          .map(([abbreviation, count]) => {
            const item = data.find((d) => d.abbreviation === abbreviation)!
            return (
              <div
                key={abbreviation}
                title={`${item.meaning} — ${item.category}, sentiment: ${item.sentiment}/5`}
                className="flex items-center justify-between py-1 px-2 rounded-md hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`font-mono font-bold text-sm ${SENTIMENT_COLORS[item.sentiment as SentimentValue].text}`}
                  >
                    {abbreviation}
                  </span>
                  <span className="text-sm text-gray-600">
                    {item.meaning}
                  </span>
                </div>
                <span className="text-xs font-medium text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full tabular-nums">
                  {count}
                </span>
              </div>
            )
          })}
      </div>
    </div>
  )
}
