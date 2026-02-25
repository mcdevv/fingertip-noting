import { MutableRefObject, useState } from 'react'
import {
  data,
  Note,
  Category,
  SENTIMENT_COLORS,
  CATEGORY_STYLES,
  SentimentValue,
  CategoryStyleSet,
} from '../data/notes'

interface SessionPanelProps {
  notes: Note[]
  sessionStartRef: MutableRefObject<number | null>
}

export default function SessionPanel({
  notes,
  sessionStartRef,
}: SessionPanelProps) {
  const [showStats, setShowStats] = useState(false)

  const averageSentiment =
    notes.reduce((acc, note) => acc + note.sentiment, 0) / notes.length || 0

  const categoryCounts = notes.reduce<Record<string, number>>((acc, note) => {
    acc[note.category] = (acc[note.category] || 0) + 1
    return acc
  }, {})

  const noteCounts = notes.reduce<Record<string, number>>((acc, note) => {
    acc[note.abbreviation] = (acc[note.abbreviation] || 0) + 1
    return acc
  }, {})

  const sentimentColor =
    SENTIMENT_COLORS[
      Math.round(averageSentiment) as SentimentValue
    ] || SENTIMENT_COLORS[3]

  // --- Computed stats ---
  const uniqueNotesUsed = Object.keys(noteCounts).length
  const totalAvailable = data.length
  const mostNoted = Object.entries(noteCounts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3)
    .map(([abbr, count]) => {
      const item = data.find((d) => d.abbreviation === abbr)!
      return { ...item, count }
    })

  const sessionElapsed = sessionStartRef.current
    ? Math.round((Date.now() - sessionStartRef.current) / 1000)
    : 0
  const sessionMinutes = sessionElapsed / 60
  const notesPerMinute =
    sessionMinutes > 0
      ? (notes.length / sessionMinutes).toFixed(1)
      : '—'

  const formatDuration = (secs: number): string => {
    const m = Math.floor(secs / 60)
    const s = secs % 60
    return m > 0 ? `${m}m ${s}s` : `${s}s`
  }

  // Longest streak of same sentiment
  let longestStreak = 0
  let currentStreak = 1
  for (let i = 1; i < notes.length; i++) {
    if (notes[i].sentiment === notes[i - 1].sentiment) {
      currentStreak++
    } else {
      longestStreak = Math.max(longestStreak, currentStreak)
      currentStreak = 1
    }
  }
  longestStreak = Math.max(longestStreak, currentStreak)

  // Sentiment volatility
  let volatility: number | string = 0
  if (notes.length > 1) {
    let totalDiff = 0
    for (let i = 1; i < notes.length; i++) {
      totalDiff += Math.abs(notes[i].sentiment - notes[i - 1].sentiment)
    }
    volatility = (totalDiff / (notes.length - 1)).toFixed(2)
  }

  // Sentiment by category
  const sentimentByCategory = Object.entries(
    notes.reduce<Record<string, { total: number; count: number }>>(
      (acc, note) => {
        if (!acc[note.category])
          acc[note.category] = { total: 0, count: 0 }
        acc[note.category].total += note.sentiment
        acc[note.category].count++
        return acc
      },
      {}
    )
  ).map(([cat, { total, count }]) => ({
    category: cat as Category,
    avg: (total / count).toFixed(1),
  }))

  return (
    <div
      id="fn-session"
      className="bg-white rounded-xl border border-gray-200 shadow-sm p-5"
    >
      <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
        Session
      </h2>
      {notes.length === 0 ? (
        <p className="text-sm text-gray-400 italic">
          No notes yet. Start typing to begin.
        </p>
      ) : (
        <>
          {/* Categories */}
          <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
            Categories
          </h3>
          <div className="space-y-1.5 mb-4">
            {Object.entries(categoryCounts)
              .sort(([a], [b]) => a.localeCompare(b))
              .map(([category, count]) => {
                const pct = Math.round((count / notes.length) * 100)
                const style: CategoryStyleSet =
                  CATEGORY_STYLES[category as Category] ||
                  CATEGORY_STYLES.emotions
                return (
                  <div key={category}>
                    <div className="flex justify-between text-xs mb-0.5">
                      <span className={`font-medium ${style.text}`}>
                        {category}
                      </span>
                      <span className="text-gray-400 tabular-nums">
                        {count} ({pct}%)
                      </span>
                    </div>
                    <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${style.text.replace('text-', 'bg-')} transition-all`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                )
              })}
          </div>
        </>
      )}

      {/* Stats toggle */}
      {notes.length > 0 && (
        <div className="border-t border-gray-100 mt-3 pt-3">
          <button
            onClick={() => setShowStats(!showStats)}
            className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-gray-600 transition-colors w-full"
          >
            <span
              className={`transition-transform ${showStats ? 'rotate-90' : ''}`}
            >
              &#9654;
            </span>
            <span>{showStats ? 'Hide' : 'Show'} detailed stats</span>
          </button>

          {showStats && (
            <div className="mt-3 space-y-2.5 text-xs text-gray-600">
              {/* Most noted */}
              <div
                title="The notes you used most frequently this session."
                className="flex justify-between items-start cursor-help"
              >
                <span className="text-gray-500 font-medium">Most noted</span>
                <span className="text-right">
                  {mostNoted.map((n) => (
                    <span key={n.abbreviation} className="ml-1.5">
                      <span className="font-mono font-bold">
                        {n.abbreviation}
                      </span>
                      <span className="text-gray-400"> ×{n.count}</span>
                    </span>
                  ))}
                </span>
              </div>

              {/* Unique notes */}
              <div
                title="How many different note types you used vs. total available. Higher = broader awareness vocabulary."
                className="flex justify-between cursor-help"
              >
                <span className="text-gray-500 font-medium">
                  Unique notes used
                </span>
                <span className="tabular-nums">
                  {uniqueNotesUsed} / {totalAvailable}
                </span>
              </div>

              {/* Notes per minute */}
              <div
                title="Average noting pace. Higher = more frequent labeling of experiences."
                className="flex justify-between cursor-help"
              >
                <span className="text-gray-500 font-medium">
                  Notes per minute
                </span>
                <span className="tabular-nums">{notesPerMinute}</span>
              </div>

              {/* Session duration */}
              <div
                title="Time since your first note this session."
                className="flex justify-between cursor-help"
              >
                <span className="text-gray-500 font-medium">
                  Session duration
                </span>
                <span className="tabular-nums">
                  {formatDuration(sessionElapsed)}
                </span>
              </div>

              {/* Longest same-sentiment streak */}
              <div
                title="Longest consecutive run of notes with the same sentiment value. May indicate sustained states."
                className="flex justify-between cursor-help"
              >
                <span className="text-gray-500 font-medium">
                  Longest sentiment streak
                </span>
                <span className="tabular-nums">{longestStreak}</span>
              </div>

              {/* Sentiment volatility */}
              <div
                title="Average jump between consecutive sentiment values. Low = steady experience; high = fluctuating."
                className="flex justify-between cursor-help"
              >
                <span className="text-gray-500 font-medium">
                  Sentiment volatility
                </span>
                <span className="tabular-nums">{volatility}</span>
              </div>

              {/* Sentiment by category */}
              <div
                title="Average sentiment broken down by category. Shows whether certain categories trend more positive or negative."
                className="cursor-help"
              >
                <span className="text-gray-500 font-medium">
                  Sentiment by category
                </span>
                <div className="mt-1 space-y-0.5">
                  {sentimentByCategory.map(({ category, avg }) => {
                    const style: CategoryStyleSet =
                      CATEGORY_STYLES[category] || CATEGORY_STYLES.emotions
                    return (
                      <div key={category} className="flex justify-between">
                        <span className={`${style.text}`}>{category}</span>
                        <span className="tabular-nums">{avg} / 5</span>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Avg sentiment */}
              <div
                title="Average sentiment of all notes this session. 1 = negative (red), 3 = neutral (gray), 5 = positive (green)."
                className="flex justify-between cursor-help"
              >
                <span className="text-gray-500 font-medium">
                  Avg sentiment
                </span>
                <span
                  className={`tabular-nums font-bold ${sentimentColor.text}`}
                >
                  {averageSentiment.toFixed(1)} / 5
                </span>
              </div>

            </div>
          )}
        </div>
      )}
    </div>
  )
}
