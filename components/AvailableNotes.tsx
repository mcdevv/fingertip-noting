import { Note, sortAscending, SENTIMENT_COLORS, SentimentValue } from '../data/notes'
import CategoryBadge from './CategoryBadge'

interface AvailableNotesProps {
  filteredData: Note[]
  categoryFilter: string
  onCategoryChange: (category: string) => void
}

export default function AvailableNotes({
  filteredData,
  categoryFilter,
  onCategoryChange,
}: AvailableNotesProps) {
  const categories = ['all', 'emotions', 'body sensations', 'thoughts']

  const displayData =
    categoryFilter === 'all'
      ? filteredData
      : filteredData.filter((item) => item.category === categoryFilter)

  const sorted = sortAscending({
    list: displayData,
    identifier: (item: Note) => item.meaning,
  })

  return (
    <div
      id="fn-available-notes"
      className="lg:col-span-3 bg-white rounded-xl border border-gray-200 shadow-sm p-5"
    >
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
          Available Notes
        </h2>
        <div className="flex gap-1">
          {categories.map((cat) => {
            const isActive = categoryFilter === cat
            const label =
              cat === 'all'
                ? 'all'
                : cat === 'body sensations'
                  ? 'body'
                  : cat
            return (
              <button
                key={cat}
                onClick={() => onCategoryChange(cat)}
                className={`text-[10px] px-2 py-0.5 rounded-full border transition-colors ${
                  isActive
                    ? 'bg-gray-700 text-white border-gray-700'
                    : 'bg-white text-gray-400 border-gray-200 hover:text-gray-600 hover:border-gray-300'
                }`}
              >
                {label}
              </button>
            )
          })}
        </div>
      </div>
      {sorted.length === 0 && (
        <p className="text-sm text-gray-400 italic py-4">
          Type <span className="font-mono font-bold">.</span> to see all
          available notes.
        </p>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
        {sorted.map((item) => (
          <div
            key={item.abbreviation}
            title={`${item.meaning} — ${item.category}, sentiment: ${item.sentiment}/5`}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${SENTIMENT_COLORS[item.sentiment as SentimentValue].bg} ${SENTIMENT_COLORS[item.sentiment as SentimentValue].border} border transition-colors`}
          >
            <span
              className={`font-mono font-bold text-sm ${SENTIMENT_COLORS[item.sentiment as SentimentValue].text}`}
            >
              {item.abbreviation}
            </span>
            <span className="text-sm text-gray-600">{item.meaning}</span>
            <span className="ml-auto">
              <CategoryBadge category={item.category} />
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
