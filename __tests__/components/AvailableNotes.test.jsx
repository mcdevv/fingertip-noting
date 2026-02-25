import { render, screen, fireEvent, within } from '@testing-library/react'
import AvailableNotes from '../../components/AvailableNotes'
import { data } from '../../data/notes'

const defaultProps = {
  filteredData: data,
  categoryFilter: 'all',
  onCategoryChange: jest.fn(),
}

describe('AvailableNotes', () => {
  test('renders Available Notes heading', () => {
    render(<AvailableNotes {...defaultProps} />)
    expect(screen.getByText('Available Notes')).toBeInTheDocument()
  })

  test('renders all 43 note rows', () => {
    const { container } = render(<AvailableNotes {...defaultProps} />)
    const grid = container.querySelector('.grid.grid-cols-1')
    const rows = grid.querySelectorAll(':scope > div')
    expect(rows).toHaveLength(43)
  })

  test('renders category filter pills', () => {
    render(<AvailableNotes {...defaultProps} />)
    expect(screen.getByText('all')).toBeInTheDocument()
    expect(screen.getByText('body')).toBeInTheDocument()
  })

  test('clicking a category pill calls onCategoryChange', () => {
    const onCategoryChange = jest.fn()
    render(<AvailableNotes {...defaultProps} onCategoryChange={onCategoryChange} />)

    // Find pill buttons in the flex gap-1 container
    const pillContainer = document.querySelector('#fn-available-notes .flex.gap-1')
    const emotionsButton = within(pillContainer).getByText('emotions')
    fireEvent.click(emotionsButton)
    expect(onCategoryChange).toHaveBeenCalledWith('emotions')
  })

  test('filters to only emotions when categoryFilter is emotions', () => {
    const { container } = render(
      <AvailableNotes {...defaultProps} categoryFilter="emotions" />
    )
    const grid = container.querySelector('.grid.grid-cols-1')
    const rows = grid.querySelectorAll(':scope > div')
    // All displayed items should be emotions (check title attribute)
    rows.forEach((row) => {
      expect(row.getAttribute('title')).toContain('emotions')
    })
  })

  test('shows empty message when filteredData is empty', () => {
    render(<AvailableNotes {...defaultProps} filteredData={[]} />)
    expect(screen.getByText(/to see all available notes/)).toBeInTheDocument()
  })

  test('displays abbreviations and meanings', () => {
    render(<AvailableNotes {...defaultProps} />)
    expect(screen.getByText('hs')).toBeInTheDocument()
    expect(screen.getByText('happiness')).toBeInTheDocument()
  })

  test('sorts notes alphabetically by meaning', () => {
    const { container } = render(<AvailableNotes {...defaultProps} />)
    const grid = container.querySelector('.grid.grid-cols-1')
    const meanings = Array.from(
      grid.querySelectorAll('span.text-sm:not(.font-mono)')
    ).map((el) => el.textContent)
    const sorted = [...meanings].sort((a, b) => a.localeCompare(b))
    expect(meanings).toEqual(sorted)
  })

  test('active pill has different styling', () => {
    const { container } = render(
      <AvailableNotes {...defaultProps} categoryFilter="all" />
    )
    const pillContainer = container.querySelector('#fn-available-notes .flex.gap-1')
    const allButton = within(pillContainer).getByText('all')
    expect(allButton.className).toContain('bg-gray-700')
    expect(allButton.className).toContain('text-white')
  })
})
