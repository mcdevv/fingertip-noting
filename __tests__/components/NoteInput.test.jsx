import { render, screen, fireEvent } from '@testing-library/react'
import { createRef } from 'react'
import NoteInput from '../../components/NoteInput'

const defaultProps = {
  input: '',
  inputShake: false,
  lastNoteUsed: {},
  onChange: jest.fn(),
}

describe('NoteInput', () => {
  test('renders the text input with placeholder', () => {
    render(<NoteInput {...defaultProps} />)
    expect(
      screen.getByPlaceholderText('Type 2-letter abbreviation...')
    ).toBeInTheDocument()
  })

  test('renders the help button', () => {
    render(<NoteInput {...defaultProps} />)
    expect(screen.getByText('?')).toBeInTheDocument()
  })

  test('clicking ? opens the help popover', () => {
    render(<NoteInput {...defaultProps} />)
    fireEvent.click(screen.getByText('?'))
    expect(screen.getByText('How to use the input')).toBeInTheDocument()
  })

  test('help popover explains note entry', () => {
    render(<NoteInput {...defaultProps} />)
    fireEvent.click(screen.getByText('?'))
    expect(screen.getByText('Log a note')).toBeInTheDocument()
    expect(screen.getByText(/2-letter abbreviation/)).toBeInTheDocument()
  })

  test('help popover explains lookup mode', () => {
    render(<NoteInput {...defaultProps} />)
    fireEvent.click(screen.getByText('?'))
    expect(screen.getByText('Look up notes')).toBeInTheDocument()
    expect(screen.getByText(/period/)).toBeInTheDocument()
    expect(screen.getByText(/lookup mode/)).toBeInTheDocument()
  })

  test('help popover shows lookup examples', () => {
    render(<NoteInput {...defaultProps} />)
    fireEvent.click(screen.getByText('?'))
    expect(screen.getByText(/show all notes/)).toBeInTheDocument()
    expect(screen.getByText(/meanings containing/)).toBeInTheDocument()
  })

  test('clicking \u2715 closes the help popover', () => {
    render(<NoteInput {...defaultProps} />)
    fireEvent.click(screen.getByText('?'))
    expect(screen.getByText('How to use the input')).toBeInTheDocument()

    // The NoteInput close button
    const closeBtn = screen
      .getByText('How to use the input')
      .closest('div')
      .querySelector('button:last-child')
    fireEvent.click(closeBtn)
    expect(screen.queryByText('How to use the input')).not.toBeInTheDocument()
  })

  test('shows last noted when a note has been used', () => {
    const lastNote = {
      abbreviation: 'hs',
      meaning: 'happiness',
      category: 'emotions',
      sentiment: 5,
    }
    render(<NoteInput {...defaultProps} lastNoteUsed={lastNote} />)
    expect(screen.getByText('last noted:')).toBeInTheDocument()
    expect(screen.getByText('happiness')).toBeInTheDocument()
    expect(screen.getByText('hs')).toBeInTheDocument()
  })

  test('does not show last noted when empty', () => {
    render(<NoteInput {...defaultProps} />)
    expect(screen.queryByText('last noted:')).not.toBeInTheDocument()
  })

  test('applies shake class when inputShake is true', () => {
    render(<NoteInput {...defaultProps} inputShake={true} />)
    const input = screen.getByPlaceholderText('Type 2-letter abbreviation...')
    expect(input.className).toContain('shake')
  })

  test('does not apply shake class when inputShake is false', () => {
    render(<NoteInput {...defaultProps} inputShake={false} />)
    const input = screen.getByPlaceholderText('Type 2-letter abbreviation...')
    expect(input.className).not.toContain('shake')
  })

  test('forwards ref to the input element', () => {
    const ref = createRef()
    render(<NoteInput {...defaultProps} ref={ref} />)
    expect(ref.current).toBe(
      screen.getByPlaceholderText('Type 2-letter abbreviation...')
    )
  })

  test('displays the current input value', () => {
    render(<NoteInput {...defaultProps} input="fr" />)
    expect(
      screen.getByPlaceholderText('Type 2-letter abbreviation...')
    ).toHaveValue('fr')
  })

  test('renders last noted chip without separate category badge', () => {
    const lastNote = {
      abbreviation: 'pn',
      meaning: 'pain',
      category: 'body sensations',
      sentiment: 1,
    }
    render(<NoteInput {...defaultProps} lastNoteUsed={lastNote} />)
    expect(screen.getByText('pain')).toBeInTheDocument()
    expect(screen.queryByText('body sensations')).not.toBeInTheDocument()
  })
})
