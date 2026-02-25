import { render, screen } from '@testing-library/react'
import NotedList from '../../components/NotedList'

const makeNotes = (codes) => {
  const noteMap = {
    hs: { abbreviation: 'hs', meaning: 'happiness', category: 'emotions', sentiment: 5 },
    fr: { abbreviation: 'fr', meaning: 'fear', category: 'emotions', sentiment: 1 },
    pn: { abbreviation: 'pn', meaning: 'pain', category: 'body sensations', sentiment: 1 },
  }
  return codes.map((c) => noteMap[c])
}

describe('NotedList', () => {
  test('renders nothing when no notes', () => {
    const { container } = render(<NotedList notes={[]} />)
    expect(container.innerHTML).toBe('')
  })

  test('renders heading with count', () => {
    const notes = makeNotes(['hs', 'fr'])
    render(<NotedList notes={notes} />)
    expect(screen.getByText('Noted (2)')).toBeInTheDocument()
  })

  test('shows abbreviation and meaning for each unique note', () => {
    const notes = makeNotes(['hs', 'fr', 'pn'])
    render(<NotedList notes={notes} />)
    expect(screen.getByText('hs')).toBeInTheDocument()
    expect(screen.getByText('happiness')).toBeInTheDocument()
    expect(screen.getByText('fr')).toBeInTheDocument()
    expect(screen.getByText('fear')).toBeInTheDocument()
    expect(screen.getByText('pn')).toBeInTheDocument()
    expect(screen.getByText('pain')).toBeInTheDocument()
  })

  test('shows correct count for repeated notes', () => {
    const notes = makeNotes(['hs', 'hs', 'hs', 'fr'])
    render(<NotedList notes={notes} />)
    expect(screen.getByText('Noted (4)')).toBeInTheDocument()
    // hs should show count=3, fr should show count=1
    expect(screen.getByText('3')).toBeInTheDocument()
    expect(screen.getByText('1')).toBeInTheDocument()
  })

  test('updates heading when count changes', () => {
    const notes1 = makeNotes(['hs'])
    const { rerender } = render(<NotedList notes={notes1} />)
    expect(screen.getByText('Noted (1)')).toBeInTheDocument()

    const notes2 = makeNotes(['hs', 'fr', 'pn'])
    rerender(<NotedList notes={notes2} />)
    expect(screen.getByText('Noted (3)')).toBeInTheDocument()
  })

  test('sorts entries alphabetically by abbreviation', () => {
    const notes = makeNotes(['pn', 'hs', 'fr'])
    const { container } = render(<NotedList notes={notes} />)
    const abbrs = Array.from(
      container.querySelectorAll('.font-mono.font-bold')
    ).map((el) => el.textContent)
    expect(abbrs).toEqual(['fr', 'hs', 'pn'])
  })
})
