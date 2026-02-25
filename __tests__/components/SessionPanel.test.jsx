import { render, screen, fireEvent } from '@testing-library/react'
import { createRef } from 'react'
import SessionPanel from '../../components/SessionPanel'

const makeNotes = (codes) => {
  const noteMap = {
    hs: { abbreviation: 'hs', meaning: 'happiness', category: 'emotions', sentiment: 5 },
    fr: { abbreviation: 'fr', meaning: 'fear', category: 'emotions', sentiment: 1 },
    pn: { abbreviation: 'pn', meaning: 'pain', category: 'body sensations', sentiment: 1 },
    tk: { abbreviation: 'tk', meaning: 'thinking', category: 'thoughts', sentiment: 3 },
    cr: { abbreviation: 'cr', meaning: 'curiosity', category: 'emotions', sentiment: 4 },
  }
  return codes.map((c) => noteMap[c])
}

const defaultProps = {
  notes: [],
  sessionStartRef: { current: null },
}

describe('SessionPanel', () => {
  test('shows empty message when no notes', () => {
    render(<SessionPanel {...defaultProps} />)
    expect(screen.getByText('No notes yet. Start typing to begin.')).toBeInTheDocument()
  })

  test('shows Session heading', () => {
    render(<SessionPanel {...defaultProps} />)
    expect(screen.getByText('Session')).toBeInTheDocument()
  })

  test('shows category breakdown after logging notes', () => {
    const notes = makeNotes(['hs', 'fr', 'pn'])
    render(<SessionPanel {...defaultProps} notes={notes} />)
    expect(screen.getByText('Categories')).toBeInTheDocument()
    expect(screen.getByText('emotions')).toBeInTheDocument()
    expect(screen.getByText('body sensations')).toBeInTheDocument()
  })

  test('shows stats toggle after logging notes', () => {
    const notes = makeNotes(['hs'])
    render(<SessionPanel {...defaultProps} notes={notes} />)
    expect(screen.getByText('Show detailed stats')).toBeInTheDocument()
  })

  test('does not show stats toggle with no notes', () => {
    render(<SessionPanel {...defaultProps} />)
    expect(screen.queryByText('Show detailed stats')).not.toBeInTheDocument()
  })

  test('clicking show reveals stats', () => {
    const notes = makeNotes(['hs', 'fr', 'pn', 'tk'])
    render(<SessionPanel {...defaultProps} notes={notes} />)
    fireEvent.click(screen.getByText('Show detailed stats'))

    expect(screen.getByText('Most noted')).toBeInTheDocument()
    expect(screen.getByText('Unique notes used')).toBeInTheDocument()
    expect(screen.getByText('4 / 42')).toBeInTheDocument()
  })

  test('clicking hide stats hides them', () => {
    const notes = makeNotes(['hs'])
    render(<SessionPanel {...defaultProps} notes={notes} />)
    fireEvent.click(screen.getByText('Show detailed stats'))
    expect(screen.getByText('Most noted')).toBeInTheDocument()

    fireEvent.click(screen.getByText('Hide detailed stats'))
    expect(screen.queryByText('Most noted')).not.toBeInTheDocument()
  })

  test('most noted shows top notes with counts', () => {
    const notes = makeNotes(['hs', 'hs', 'hs', 'fr'])
    render(<SessionPanel {...defaultProps} notes={notes} />)
    fireEvent.click(screen.getByText('Show detailed stats'))
    expect(screen.getByText('×3')).toBeInTheDocument()
    expect(screen.getByText('×1')).toBeInTheDocument()
  })

  test('category percentages are displayed', () => {
    const notes = makeNotes(['hs', 'pn'])
    render(<SessionPanel {...defaultProps} notes={notes} />)
    // 1 emotions (50%), 1 body sensations (50%) — both rows show same text
    const percentages = screen.getAllByText('1 (50%)')
    expect(percentages).toHaveLength(2)
  })
})
