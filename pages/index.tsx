import Head from 'next/head'

import { ChangeEvent, useEffect, useRef, useState } from 'react'

import { driver } from 'driver.js'
import 'driver.js/dist/driver.css'

import AvailableNotes from '../components/AvailableNotes'
import Header from '../components/Header'
import NoteInput from '../components/NoteInput'
import NotedList from '../components/NotedList'
import SessionPanel from '../components/SessionPanel'
import { data, Note } from '../data/notes'

export default function FingertipNoting() {
  const [input, setInput] = useState('')
  const [notes, setNotes] = useState<Note[]>([])
  const [lastNoteUsed, setLastNoteUsed] = useState<Partial<Note>>({})
  const [filteredData, setFilteredData] = useState<Note[]>(data)
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [inputShake, setInputShake] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const sessionStartRef = useRef<number | null>(null)
  const audioCtxRef = useRef<AudioContext | null>(null)

  // Focus input on mount
  useEffect(() => {
    if (inputRef.current) inputRef.current.focus()
  }, [])

  // Driver.js tour — auto-show on first visit
  useEffect(() => {
    const dismissed = localStorage.getItem('fn-tour-dismissed')
    if (dismissed) return
    const timer = setTimeout(() => {
      startTour()
      localStorage.setItem('fn-tour-dismissed', 'true')
    }, 600)
    return () => clearTimeout(timer)
  }, [])

  // Re-focus input when window regains focus
  useEffect(() => {
    const handleFocus = () => {
      if (inputRef.current) inputRef.current.focus()
    }
    window.addEventListener('focus', handleFocus)
    return () => window.removeEventListener('focus', handleFocus)
  }, [])

  // Process 2-letter input as a note (skip in lookup mode)
  useEffect(() => {
    if (input.startsWith('.')) return
    if (input.length === 2) {
      const note = data.find((item) => item.abbreviation === input)
      if (note) {
        if (!sessionStartRef.current)
          sessionStartRef.current = Date.now()
        playTone('success')
        setLastNoteUsed(note)
        setNotes((prev) => [...prev, note])
        setInput('')
      }
      else {
        setInput('')
        setTimeout(() => playTone('error'), 0)
        setInputShake(true)
        setTimeout(() => setInputShake(false), 400)
      }
    }
  }, [input])

  // Audio feedback using Web Audio API
  const playTone = (type: 'success' | 'error') => {
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)()
      }
      const ctx = audioCtxRef.current
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain)
      gain.connect(ctx.destination)

      if (type === 'success') {
        osc.type = 'triangle'
        osc.frequency.setValueAtTime(800, ctx.currentTime)
        gain.gain.setValueAtTime(0.06, ctx.currentTime)
        gain.gain.exponentialRampToValueAtTime(
          0.001,
          ctx.currentTime + 0.04
        )
        osc.start(ctx.currentTime)
        osc.stop(ctx.currentTime + 0.04)
      }
      else {
        osc.type = 'sine'
        osc.frequency.setValueAtTime(220, ctx.currentTime)
        gain.gain.setValueAtTime(0.08, ctx.currentTime)
        gain.gain.exponentialRampToValueAtTime(
          0.001,
          ctx.currentTime + 0.08
        )
        osc.start(ctx.currentTime)
        osc.stop(ctx.currentTime + 0.08)
      }
    }
    catch (_) {
      // Audio not available — fail silently
    }
  }

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target

    const removeLeadingSpaceRegExp = /^\s/
    const cleanedValue = value.replace(removeLeadingSpaceRegExp, '')
    if (removeLeadingSpaceRegExp.test(value)) {
      setInput(cleanedValue)
      return
    }

    setInput(value)

    // Lookup mode: "." prefix filters the note list without logging
    if (value.startsWith('.')) {
      const searchTerm = value.slice(1).toLowerCase()

      const applyFilter = (filterFn: () => void) => {
        if (debounceRef.current) clearTimeout(debounceRef.current)
        debounceRef.current = setTimeout(() => filterFn(), 80)
      }

      if (searchTerm === '') {
        applyFilter(() => setFilteredData(data))
      }
      else if (searchTerm.length <= 2) {
        applyFilter(() =>
          setFilteredData(
            data.filter((item) =>
              item.abbreviation.startsWith(searchTerm)
            )
          )
        )
      }
      else {
        applyFilter(() =>
          setFilteredData(
            data.filter((item) =>
              item.meaning.toLowerCase().includes(searchTerm)
            )
          )
        )
      }
      return
    }

    // Note-entry mode: reset filter to show all notes
    if (debounceRef.current) clearTimeout(debounceRef.current)
    setFilteredData(data)
  }

  const startTour = () => {
    const driverObj = driver({
      showProgress: true,
      animate: true,
      overlayColor: 'rgba(0,0,0,0.35)',
      showButtons: ['next', 'previous', 'close'],
      steps: [
        {
          popover: {
            title: 'Tour — Welcome to Fingertip Noting',
            description:
              "A mindfulness tool for logging emotions, body sensations, and thoughts in real time using quick 2-letter abbreviations. Designed for desktop browsers — the practice relies on fast keyboard input while you are looking at something else, which isn't practical on a phone.",
            side: 'over',
            align: 'center',
          },
        },
        {
          element: '#fn-input-area',
          popover: {
            title: 'Note Input',
            description:
              'Type a 2-letter abbreviation to log what you\'re experiencing. Start with "." (period) to look up notes by abbreviation or meaning without logging. Click the "?" icon for detailed input help.',
            side: 'right',
            align: 'start',
          },
        },
        {
          element: '#fn-input-area .relative button',
          popover: {
            title: 'Quick Help',
            description:
              'Click this button anytime to see a cheat-sheet of input modes — note entry, lookup by abbreviation, and search by meaning.',
            side: 'right',
            align: 'start',
          },
        },
        {
          element: '#fn-available-notes h2',
          popover: {
            title: 'Available Notes',
            description:
              'All the notes you can log. Each one has a 2-letter abbreviation, a meaning, and a category.',
            side: 'right',
            align: 'start',
          },
        },
        {
          element: '#fn-session h2',
          popover: {
            title: 'Session',
            description:
              'See how your session is going — category breakdown and detailed stats. The stats panel at the bottom can be expanded for deeper insights.',
            side: 'left',
            align: 'start',
          },
        },
        {
          element: '#fn-about-button',
          popover: {
            title: 'About',
            description:
              'Learn more about fingertip noting — its lineage, how abbreviations work, and tips for practice.',
            side: 'bottom',
            align: 'end',
          },
        },
      ],
    })
    driverObj.drive()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-stone-100">
      <Head>
        <title>Fingertip Noting</title>
      </Head>

      <Header onStartTour={startTour} />

      <main className="max-w-6xl mx-auto px-6 py-6">
        <NoteInput
          ref={inputRef}
          input={input}
          inputShake={inputShake}
          lastNoteUsed={lastNoteUsed}
          onChange={handleChange}
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
          <AvailableNotes
            filteredData={filteredData}
            categoryFilter={categoryFilter}
            onCategoryChange={setCategoryFilter}
          />

          <div className="lg:col-span-2 space-y-5">
            <SessionPanel
              notes={notes}
              sessionStartRef={sessionStartRef}
            />
            <NotedList notes={notes} />
          </div>
        </div>
      </main>
    </div>
  )
}
