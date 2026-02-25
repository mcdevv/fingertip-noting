import { ChangeEvent, forwardRef, useEffect, useRef, useState } from 'react'
import { Note, CATEGORY_STYLES, Category } from '../data/notes'

interface NoteInputProps {
  input: string
  inputShake: boolean
  lastNoteUsed: Partial<Note>
  onChange: (e: ChangeEvent<HTMLInputElement>) => void
}

const NoteInput = forwardRef<HTMLInputElement, NoteInputProps>(
  function NoteInput({ input, inputShake, lastNoteUsed, onChange }, ref) {
    const [showHelp, setShowHelp] = useState(false)
    const helpRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
      const handleClick = (e: MouseEvent) => {
        if (helpRef.current && !helpRef.current.contains(e.target as Node)) {
          setShowHelp(false)
        }
      }
      if (showHelp) document.addEventListener('mousedown', handleClick)
      return () => document.removeEventListener('mousedown', handleClick)
    }, [showHelp])

    return (
      <div
        id="fn-input-area"
        className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 mb-5"
      >
        <div className="flex justify-center">
          <div className="inline-flex flex-col items-start">
            <div className="flex items-center gap-3">
              <input
                ref={ref}
                type="text"
                value={input}
                onChange={onChange}
                placeholder="Type 2-letter abbreviation..."
                className={`w-72 text-lg px-4 py-2.5 border border-gray-200 rounded-lg bg-gray-50 
                           focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet-300 focus:border-violet-300
                           placeholder:text-phi-sm placeholder:text-gray-300 transition-all font-mono tracking-widest
                           ${inputShake ? 'animate-[shake_0.3s_ease-in-out]' : ''}`}
              />
              <div ref={helpRef} className="relative">
                <button
                  onClick={() => setShowHelp((prev) => !prev)}
                  className={`w-7 h-7 flex items-center justify-center rounded-full text-sm transition-colors ${
                    showHelp
                      ? 'bg-violet-100 text-violet-600'
                      : 'bg-gray-100 text-gray-400 hover:bg-gray-200 hover:text-gray-600'
                  }`}
                >
                  ?
                </button>
                {showHelp && (
                  <div className="absolute right-0 top-9 z-50 w-80 bg-white rounded-xl border border-gray-200 shadow-lg p-4">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-sm font-semibold text-gray-800">
                        How to use the input
                      </h3>
                      <button
                        onClick={() => setShowHelp(false)}
                        className="text-gray-400 hover:text-gray-600 text-lg leading-none"
                      >
                        ✕
                      </button>
                    </div>
                    <div className="space-y-3 text-xs text-gray-600">
                      <div>
                        <h4 className="font-semibold text-gray-700 mb-1">
                          Log a note
                        </h4>
                        <p>
                          Type a{' '}
                          <span className="font-mono font-bold">2-letter abbreviation</span>{' '}
                          to instantly log what you&apos;re experiencing. Valid abbreviations
                          auto-accept with a soft click; invalid ones shake and
                          auto-clear.
                        </p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-700 mb-1">
                          Look up notes
                        </h4>
                        <p>
                          Type{' '}
                          <span className="font-mono font-bold text-violet-600">
                            .
                          </span>{' '}
                          (period) first to enter lookup mode — this filters the note
                          list without logging anything.
                        </p>
                        <ul className="mt-1.5 ml-3 space-y-1 text-gray-500">
                          <li>
                            <span className="font-mono text-gray-700">.&ensp;</span>{' '}
                            — show all notes
                          </li>
                          <li>
                            <span className="font-mono text-gray-700">.h&nbsp;</span>{' '}
                            — abbreviations starting with &quot;h&quot;
                          </li>
                          <li>
                            <span className="font-mono text-gray-700">.hs</span> —
                            abbreviation &quot;hs&quot;
                          </li>
                          <li>
                            <span className="font-mono text-gray-700">.hap</span> —
                            meanings containing &quot;hap&quot;
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
            {lastNoteUsed.abbreviation && lastNoteUsed.category && (
              <div className="mt-3 flex items-center gap-2 text-sm text-gray-500">
                <span className="text-gray-400">last noted:</span>
                <span
                  className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-sm font-medium ${CATEGORY_STYLES[lastNoteUsed.category as Category].bg} ${CATEGORY_STYLES[lastNoteUsed.category as Category].text}`}
                >
                  <span className="font-mono font-bold">
                    {lastNoteUsed.abbreviation}
                  </span>
                  <span className="font-normal">{lastNoteUsed.meaning}</span>
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }
)

export default NoteInput
