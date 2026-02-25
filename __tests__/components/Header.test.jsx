import { render, screen, fireEvent } from '@testing-library/react'
import Header from '../../components/Header'

describe('Header', () => {
  test('renders the app title', () => {
    render(<Header onStartTour={jest.fn()} />)
    expect(screen.getByText('Fingertip Noting')).toBeInTheDocument()
  })

  test('renders About button', () => {
    render(<Header onStartTour={jest.fn()} />)
    expect(screen.getByText('About')).toBeInTheDocument()
  })

  test('renders tour button', () => {
    render(<Header onStartTour={jest.fn()} />)
    expect(screen.getByText('Tour')).toBeInTheDocument()
  })

  test('clicking tour button calls onStartTour', () => {
    const onStartTour = jest.fn()
    render(<Header onStartTour={onStartTour} />)
    fireEvent.click(screen.getByText('Tour'))
    expect(onStartTour).toHaveBeenCalledTimes(1)
  })

  test('clicking About opens the popover', () => {
    render(<Header onStartTour={jest.fn()} />)
    fireEvent.click(screen.getByText('About'))
    expect(screen.getByText('What is Fingertip Noting?')).toBeInTheDocument()
  })

  test('clicking ✕ closes the popover', () => {
    render(<Header onStartTour={jest.fn()} />)
    fireEvent.click(screen.getByText('About'))
    expect(screen.getByText('What is Fingertip Noting?')).toBeInTheDocument()

    fireEvent.click(screen.getByText('✕'))
    expect(screen.queryByText('What is Fingertip Noting?')).not.toBeInTheDocument()
  })

  test('popover contains lineage information', () => {
    render(<Header onStartTour={jest.fn()} />)
    fireEvent.click(screen.getByText('About'))
    expect(screen.getByText('Lineage')).toBeInTheDocument()
    expect(screen.getByText(/Insight Meditation/)).toBeInTheDocument()
  })

  test('popover contains abbreviation explanation', () => {
    render(<Header onStartTour={jest.fn()} />)
    fireEvent.click(screen.getByText('About'))
    expect(screen.getByText('Abbreviations')).toBeInTheDocument()
  })
})
