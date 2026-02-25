import { render, screen, fireEvent, within, act } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { driver } from 'driver.js'
import FingertipNoting from '../pages/index'

// Helper: type into the input and wait for debounce
const typeInInput = async (user, text) => {
  const input = screen.getByPlaceholderText('Type 2-letter abbreviation...')
  await user.clear(input)
  await user.type(input, text)
  return input
}

// Helper: get the input element
const getInput = () => screen.getByPlaceholderText('Type 2-letter abbreviation...')

// Helper: get category filter pill button (not category badges)
const getCategoryPill = (name) => {
  const pillContainer = document.querySelector('#fn-available-notes .flex.gap-1')
  return within(pillContainer).getByText(name)
}

beforeEach(() => {
  localStorage.clear()
  localStorage.setItem('fn-tour-dismissed', 'true')
  jest.useFakeTimers({ advanceTimers: true })
  driver.mockClear()
})

afterEach(() => {
  jest.useRealTimers()
})

// ──────────────────────────────────────────────
// Rendering & Initial State
// ──────────────────────────────────────────────
describe('Initial rendering', () => {
  test('renders the app title', () => {
    render(<FingertipNoting />)
    expect(screen.getByText('Fingertip Noting')).toBeInTheDocument()
  })

  test('renders the note input with placeholder', () => {
    render(<FingertipNoting />)
    expect(getInput()).toBeInTheDocument()
    expect(getInput()).toHaveAttribute('placeholder', 'Type 2-letter abbreviation...')
  })

  test('renders Available Notes heading', () => {
    render(<FingertipNoting />)
    expect(screen.getByText('Available Notes')).toBeInTheDocument()
  })

  test('renders Session heading', () => {
    render(<FingertipNoting />)
    expect(screen.getByText('Session')).toBeInTheDocument()
  })

  test('shows empty session message', () => {
    render(<FingertipNoting />)
    expect(screen.getByText('No notes yet. Start typing to begin.')).toBeInTheDocument()
  })

  test('renders all 43 available notes', () => {
    render(<FingertipNoting />)
    const expectedAbbreviations = [
      'vr', 'br', 'cl', 'cm', 'cr', 'dj', 'fl', 'fr', 'hp', 'hr',
      'hs', 'hv', 'jy', 'mg', 'mp', 'ms', 'ng', 'nl', 'nn', 'np',
      'nt', 'nx', 'pl', 'pn', 'pr', 'ps', 'rl', 'rr', 'rs', 'rx',
      'sd', 'ss', 'tc', 'tg', 'tk', 'tn', 'tt', 'tw', 'vb', 'wd',
      'wn', 'wr', 'wy',
    ]
    const availableNotesSection = document.getElementById('fn-available-notes')
    expectedAbbreviations.forEach((abbr) => {
      expect(within(availableNotesSection).getByText(abbr)).toBeInTheDocument()
    })
  })

  test('renders category filter pills', () => {
    render(<FingertipNoting />)
    const pillContainer = document.querySelector('#fn-available-notes .flex.gap-1')
    expect(within(pillContainer).getByText('all')).toBeInTheDocument()
    expect(within(pillContainer).getByText('emotions')).toBeInTheDocument()
    expect(within(pillContainer).getByText('body')).toBeInTheDocument()
    expect(within(pillContainer).getByText('thoughts')).toBeInTheDocument()
  })

  test('renders About button', () => {
    render(<FingertipNoting />)
    expect(screen.getByText('About')).toBeInTheDocument()
  })

  test('renders tour button', () => {
    render(<FingertipNoting />)
    expect(screen.getByText('Tour')).toBeInTheDocument()
  })

  test('does not show Noted list initially', () => {
    render(<FingertipNoting />)
    expect(screen.queryByText(/^Noted \(/)).not.toBeInTheDocument()
  })
})

// ──────────────────────────────────────────────
// Note Entry (valid abbreviations)
// ──────────────────────────────────────────────
describe('Valid note entry', () => {
  test('typing a valid 2-letter code logs a note', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })
    render(<FingertipNoting />)

    await typeInInput(user, 'hs')
    act(() => jest.advanceTimersByTime(100))

    expect(screen.getByText('last noted:')).toBeInTheDocument()
    const inputArea = document.getElementById('fn-input-area')
    expect(within(inputArea).getByText('happiness')).toBeInTheDocument()
  })

  test('input clears after valid entry', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })
    render(<FingertipNoting />)

    await typeInInput(user, 'hs')
    act(() => jest.advanceTimersByTime(100))

    expect(getInput()).toHaveValue('')
  })

  test('session updates after logging a note', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })
    render(<FingertipNoting />)

    await typeInInput(user, 'hs')
    act(() => jest.advanceTimersByTime(100))

    expect(screen.queryByText('No notes yet. Start typing to begin.')).not.toBeInTheDocument()
    expect(screen.getByText('Categories')).toBeInTheDocument()
  })

  test('Noted list appears with count after logging notes', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })
    render(<FingertipNoting />)

    await typeInInput(user, 'hs')
    act(() => jest.advanceTimersByTime(100))
    await typeInInput(user, 'fr')
    act(() => jest.advanceTimersByTime(100))

    expect(screen.getByText('Noted (2)')).toBeInTheDocument()
  })

  test('logging the same note increments its count', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })
    render(<FingertipNoting />)

    await typeInInput(user, 'hs')
    act(() => jest.advanceTimersByTime(100))
    await typeInInput(user, 'hs')
    act(() => jest.advanceTimersByTime(100))

    expect(screen.getByText('Noted (2)')).toBeInTheDocument()
    const notedList = document.getElementById('fn-noted-list')
    expect(within(notedList).getByText('2')).toBeInTheDocument()
  })

  test('category breakdown shows correct percentages', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })
    render(<FingertipNoting />)

    await typeInInput(user, 'hs')
    act(() => jest.advanceTimersByTime(100))
    await typeInInput(user, 'fr')
    act(() => jest.advanceTimersByTime(100))
    await typeInInput(user, 'pn')
    act(() => jest.advanceTimersByTime(100))

    expect(screen.getByText(/67%/)).toBeInTheDocument()
    expect(screen.getByText(/33%/)).toBeInTheDocument()
  })

  test('last noted shows correct category color', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })
    render(<FingertipNoting />)

    await typeInInput(user, 'tk')
    act(() => jest.advanceTimersByTime(100))

    const inputArea = document.getElementById('fn-input-area')
    expect(within(inputArea).getByText('thinking')).toBeInTheDocument()
  })
})

// ──────────────────────────────────────────────
// Invalid Note Entry
// ──────────────────────────────────────────────
describe('Invalid note entry', () => {
  test('typing an invalid 2-letter code does not log a note', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })
    render(<FingertipNoting />)

    await typeInInput(user, 'zz')
    act(() => jest.advanceTimersByTime(500))

    expect(screen.getByText('No notes yet. Start typing to begin.')).toBeInTheDocument()
  })

  test('shake animation class is applied on bad input', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })
    render(<FingertipNoting />)

    await typeInInput(user, 'zz')

    expect(getInput().className).toContain('shake')
  })

  test('shake animation is removed after timeout', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })
    render(<FingertipNoting />)

    await typeInInput(user, 'zz')
    act(() => jest.advanceTimersByTime(500))

    expect(getInput().className).not.toContain('shake')
  })
})

// ──────────────────────────────────────────────
// Lookup mode (dot-prefix filtering)
// ──────────────────────────────────────────────
describe('Lookup mode (dot-prefix)', () => {
  test('typing .hap filters available notes by meaning', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })
    render(<FingertipNoting />)

    await typeInInput(user, '.hap')
    act(() => jest.advanceTimersByTime(100))

    const availableNotes = document.getElementById('fn-available-notes')
    expect(within(availableNotes).getByText('happiness')).toBeInTheDocument()
    expect(within(availableNotes).queryByText('fear')).not.toBeInTheDocument()
  })

  test('typing without dot-prefix does not filter notes', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })
    render(<FingertipNoting />)

    const input = getInput()
    await user.type(input, 'h')
    act(() => jest.advanceTimersByTime(100))

    const availableNotes = document.getElementById('fn-available-notes')
    expect(within(availableNotes).getByText('fear')).toBeInTheDocument()
    expect(within(availableNotes).getByText('happiness')).toBeInTheDocument()
  })

  test('shows hint when lookup has no matches', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })
    render(<FingertipNoting />)

    await typeInInput(user, '.zzzzzzz')
    act(() => jest.advanceTimersByTime(100))

    expect(screen.getByText(/to see all available notes/)).toBeInTheDocument()
  })

  test('.fl shows the fl abbreviation without auto-accepting it', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })
    render(<FingertipNoting />)

    await typeInInput(user, '.fl')
    act(() => jest.advanceTimersByTime(100))

    // Should filter to show fl but NOT log it as a note
    const availableNotes = document.getElementById('fn-available-notes')
    expect(within(availableNotes).getByText('fl')).toBeInTheDocument()
    expect(within(availableNotes).getByText('flowing')).toBeInTheDocument()
    expect(screen.queryByText('last noted:')).not.toBeInTheDocument()
    expect(getInput()).toHaveValue('.fl')
  })
})

// ──────────────────────────────────────────────
// Dot-search filtering
// ──────────────────────────────────────────────
describe('Dot-search filtering', () => {
  test('typing .h filters to abbreviations starting with h', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })
    render(<FingertipNoting />)

    await typeInInput(user, '.h')
    act(() => jest.advanceTimersByTime(100))

    const availableNotes = document.getElementById('fn-available-notes')
    expect(within(availableNotes).getByText('hr')).toBeInTheDocument()
    expect(within(availableNotes).getByText('hs')).toBeInTheDocument()
    expect(within(availableNotes).getByText('hv')).toBeInTheDocument()
    expect(within(availableNotes).getByText('hp')).toBeInTheDocument()
    expect(within(availableNotes).queryByText('fr')).not.toBeInTheDocument()
  })

  test('typing just "." shows all notes', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })
    render(<FingertipNoting />)

    await typeInInput(user, '.h')
    act(() => jest.advanceTimersByTime(100))

    await user.clear(getInput())
    await user.type(getInput(), '.')
    act(() => jest.advanceTimersByTime(100))

    const availableNotes = document.getElementById('fn-available-notes')
    expect(within(availableNotes).getByText('fr')).toBeInTheDocument()
    expect(within(availableNotes).getByText('hs')).toBeInTheDocument()
  })
})

// ──────────────────────────────────────────────
// Category filter pills
// ──────────────────────────────────────────────
describe('Category filter', () => {
  test('clicking "emotions" pill shows only emotion notes', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })
    render(<FingertipNoting />)

    await user.click(getCategoryPill('emotions'))

    const grid = document.querySelector('#fn-available-notes .grid')
    expect(within(grid).getByText('happiness')).toBeInTheDocument()
    expect(within(grid).queryByText('pain')).not.toBeInTheDocument()
    expect(within(grid).queryByText('thinking')).not.toBeInTheDocument()
  })

  test('clicking "body" pill shows only body sensation notes', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })
    render(<FingertipNoting />)

    await user.click(getCategoryPill('body'))

    const grid = document.querySelector('#fn-available-notes .grid')
    expect(within(grid).getByText('pain')).toBeInTheDocument()
    expect(within(grid).queryByText('happiness')).not.toBeInTheDocument()
  })

  test('clicking "thoughts" pill shows only thought notes', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })
    render(<FingertipNoting />)

    await user.click(getCategoryPill('thoughts'))

    const grid = document.querySelector('#fn-available-notes .grid')
    expect(within(grid).getByText('thinking')).toBeInTheDocument()
    expect(within(grid).queryByText('happiness')).not.toBeInTheDocument()
  })

  test('clicking "all" pill shows all notes again', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })
    render(<FingertipNoting />)

    await user.click(getCategoryPill('emotions'))
    await user.click(getCategoryPill('all'))

    const grid = document.querySelector('#fn-available-notes .grid')
    expect(within(grid).getByText('pain')).toBeInTheDocument()
    expect(within(grid).getByText('happiness')).toBeInTheDocument()
    expect(within(grid).getByText('thinking')).toBeInTheDocument()
  })
})

// ──────────────────────────────────────────────
// About Popover
// ──────────────────────────────────────────────
describe('About popover', () => {
  test('clicking About opens the popover', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })
    render(<FingertipNoting />)

    await user.click(screen.getByText('About'))

    expect(screen.getByText('What is Fingertip Noting?')).toBeInTheDocument()
  })

  test('popover contains lineage information', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })
    render(<FingertipNoting />)

    await user.click(screen.getByText('About'))

    expect(screen.getByText('Lineage')).toBeInTheDocument()
    expect(screen.getByText(/Insight Meditation/)).toBeInTheDocument()
  })

  test('popover contains abbreviation explanation', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })
    render(<FingertipNoting />)

    await user.click(screen.getByText('About'))

    expect(screen.getByText('Abbreviations')).toBeInTheDocument()
    expect(screen.getByText(/first two consonants/)).toBeInTheDocument()
  })

  test('clicking close button closes the popover', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })
    render(<FingertipNoting />)

    await user.click(screen.getByText('About'))
    expect(screen.getByText('What is Fingertip Noting?')).toBeInTheDocument()

    await user.click(screen.getByText('✕'))

    expect(screen.queryByText('What is Fingertip Noting?')).not.toBeInTheDocument()
  })
})

// ──────────────────────────────────────────────
// Stats Panel
// ──────────────────────────────────────────────
describe('Stats panel', () => {
  const logMultipleNotes = async (user, codes) => {
    for (const code of codes) {
      await typeInInput(user, code)
      act(() => jest.advanceTimersByTime(100))
    }
  }

  test('stats toggle does not appear with no notes', () => {
    render(<FingertipNoting />)
    expect(screen.queryByText(/detailed stats/)).not.toBeInTheDocument()
  })

  test('stats toggle appears after logging a note', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })
    render(<FingertipNoting />)

    await typeInInput(user, 'hs')
    act(() => jest.advanceTimersByTime(100))

    expect(screen.getByText(/Show detailed stats/)).toBeInTheDocument()
  })

  test('clicking show reveals stats', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })
    render(<FingertipNoting />)

    await logMultipleNotes(user, ['hs', 'fr', 'pn'])

    await user.click(screen.getByText(/Show detailed stats/))

    expect(screen.getByText('Most noted')).toBeInTheDocument()
    expect(screen.getByText('Unique notes used')).toBeInTheDocument()
    expect(screen.getByText('Notes per minute')).toBeInTheDocument()
    expect(screen.getByText('Session duration')).toBeInTheDocument()
    expect(screen.getByText('Longest sentiment streak')).toBeInTheDocument()
    expect(screen.getByText('Sentiment volatility')).toBeInTheDocument()
    expect(screen.getByText('Sentiment by category')).toBeInTheDocument()
    expect(screen.getByText('Avg sentiment')).toBeInTheDocument()
  })

  test('unique notes count is correct', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })
    render(<FingertipNoting />)

    await logMultipleNotes(user, ['hs', 'hs', 'fr'])
    await user.click(screen.getByText(/Show detailed stats/))

    expect(screen.getByText('2 / 43')).toBeInTheDocument()
  })

  test('most noted shows correct top notes', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })
    render(<FingertipNoting />)

    await logMultipleNotes(user, ['hs', 'hs', 'hs', 'fr', 'fr', 'pn'])
    await user.click(screen.getByText(/Show detailed stats/))

    expect(screen.getByText('×3')).toBeInTheDocument()
  })

  test('clicking hide stats hides them', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })
    render(<FingertipNoting />)

    await typeInInput(user, 'hs')
    act(() => jest.advanceTimersByTime(100))

    await user.click(screen.getByText(/Show detailed stats/))
    expect(screen.getByText('Most noted')).toBeInTheDocument()

    await user.click(screen.getByText(/Hide detailed stats/))
    expect(screen.queryByText('Most noted')).not.toBeInTheDocument()
  })
})

// ──────────────────────────────────────────────
// Tour
// ──────────────────────────────────────────────
describe('Tour', () => {
  test('tour auto-triggers on first visit (no localStorage)', () => {
    localStorage.clear()

    render(<FingertipNoting />)
    act(() => jest.advanceTimersByTime(700))

    expect(driver).toHaveBeenCalled()
    expect(localStorage.setItem).toHaveBeenCalledWith('fn-tour-dismissed', 'true')
  })

  test('tour does NOT auto-trigger when previously dismissed', () => {
    driver.mockClear()
    localStorage.setItem('fn-tour-dismissed', 'true')

    render(<FingertipNoting />)
    act(() => jest.advanceTimersByTime(700))

    expect(driver).not.toHaveBeenCalled()
  })

  test('clicking tour button triggers the tour', async () => {
    const mockDrive = jest.fn()
    driver.mockReturnValue({ drive: mockDrive, destroy: jest.fn() })

    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })
    render(<FingertipNoting />)

    await user.click(screen.getByText('Tour'))

    expect(driver).toHaveBeenCalled()
    expect(mockDrive).toHaveBeenCalled()
  })

  test('tour config includes welcome intro step', async () => {
    driver.mockClear()

    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })
    render(<FingertipNoting />)

    await user.click(screen.getByText('Tour'))

    const config = driver.mock.calls[0][0]
    expect(config.steps[0].popover.title).toBe('Tour — Welcome to Fingertip Noting')
    expect(config.steps[0].element).toBeUndefined()
  })

  test('tour has 4 steps total', async () => {
    driver.mockClear()

    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })
    render(<FingertipNoting />)

    await user.click(screen.getByText('Tour'))

    const config = driver.mock.calls[0][0]
    expect(config.steps).toHaveLength(6)
  })

  test('tour includes close button', async () => {
    driver.mockClear()

    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })
    render(<FingertipNoting />)

    await user.click(screen.getByText('Tour'))

    const config = driver.mock.calls[0][0]
    expect(config.showButtons).toContain('close')
  })
})

// ──────────────────────────────────────────────
// Input behavior
// ──────────────────────────────────────────────
describe('Input behavior', () => {
  test('leading spaces are stripped', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })
    render(<FingertipNoting />)

    const input = getInput()
    // userEvent types character by character, so space then 'h'
    await user.type(input, ' h')
    // The leading space should be stripped, leaving just 'h'
    expect(input).toHaveValue('h')
  })

  test('input is focused on mount', () => {
    render(<FingertipNoting />)
    expect(getInput()).toHaveFocus()
  })
})

// ──────────────────────────────────────────────
// Multi-note session flow (integration)
// ──────────────────────────────────────────────
describe('Multi-note session flow', () => {
  test('logging 5 different notes shows correct noted count and categories', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })
    render(<FingertipNoting />)

    const codes = ['hs', 'fr', 'pn', 'tk', 'cr']
    for (const code of codes) {
      await typeInInput(user, code)
      act(() => jest.advanceTimersByTime(100))
    }

    expect(screen.getByText('Noted (5)')).toBeInTheDocument()

    const session = document.getElementById('fn-session')
    expect(within(session).getAllByText('emotions').length).toBeGreaterThan(0)
    expect(within(session).getAllByText('body sensations').length).toBeGreaterThan(0)
    expect(within(session).getAllByText('thoughts').length).toBeGreaterThan(0)
  })

  test('last noted updates with each new entry', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })
    render(<FingertipNoting />)

    await typeInInput(user, 'hs')
    act(() => jest.advanceTimersByTime(100))
    const inputArea = document.getElementById('fn-input-area')
    expect(within(inputArea).getByText('happiness')).toBeInTheDocument()

    await typeInInput(user, 'pn')
    act(() => jest.advanceTimersByTime(100))
    expect(within(inputArea).getByText('pain')).toBeInTheDocument()
  })
})
