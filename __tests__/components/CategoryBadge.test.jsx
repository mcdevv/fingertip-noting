import { render, screen } from '@testing-library/react'
import CategoryBadge from '../../components/CategoryBadge'

describe('CategoryBadge', () => {
  test('renders category text', () => {
    render(<CategoryBadge category="emotions" />)
    expect(screen.getByText('emotions')).toBeInTheDocument()
  })

  test('applies violet styles for emotions', () => {
    const { container } = render(<CategoryBadge category="emotions" />)
    const badge = container.querySelector('span')
    expect(badge.className).toContain('text-violet-700')
  })

  test('applies amber styles for body sensations', () => {
    const { container } = render(<CategoryBadge category="body sensations" />)
    const badge = container.querySelector('span')
    expect(badge.className).toContain('text-amber-700')
  })

  test('applies cyan styles for thoughts', () => {
    const { container } = render(<CategoryBadge category="thoughts" />)
    const badge = container.querySelector('span')
    expect(badge.className).toContain('text-cyan-700')
  })

  test('falls back to emotions style for unknown category', () => {
    const { container } = render(<CategoryBadge category="unknown" />)
    const badge = container.querySelector('span')
    expect(badge.className).toContain('text-violet-700')
  })
})
