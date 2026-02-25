import { data, sortAscending, SENTIMENT_COLORS, CATEGORY_STYLES } from '../../data/notes'

describe('notes data', () => {
  test('has 42 notes', () => {
    expect(data).toHaveLength(42)
  })

  test('every note has required fields', () => {
    data.forEach((note) => {
      expect(note).toHaveProperty('abbreviation')
      expect(note).toHaveProperty('meaning')
      expect(note).toHaveProperty('category')
      expect(note).toHaveProperty('sentiment')
      expect(note.abbreviation).toHaveLength(2)
      expect(note.sentiment).toBeGreaterThanOrEqual(1)
      expect(note.sentiment).toBeLessThanOrEqual(5)
    })
  })

  test('all abbreviations are unique', () => {
    const abbrs = data.map((n) => n.abbreviation)
    expect(new Set(abbrs).size).toBe(abbrs.length)
  })

  test('all categories are valid', () => {
    const validCategories = ['emotions', 'body sensations', 'thoughts']
    data.forEach((note) => {
      expect(validCategories).toContain(note.category)
    })
  })
})

describe('SENTIMENT_COLORS', () => {
  test('has entries for values 1 through 5', () => {
    ;[1, 2, 3, 4, 5].forEach((v) => {
      expect(SENTIMENT_COLORS[v]).toBeDefined()
      expect(SENTIMENT_COLORS[v]).toHaveProperty('bg')
      expect(SENTIMENT_COLORS[v]).toHaveProperty('text')
      expect(SENTIMENT_COLORS[v]).toHaveProperty('border')
      expect(SENTIMENT_COLORS[v]).toHaveProperty('dot')
    })
  })
})

describe('CATEGORY_STYLES', () => {
  test('has entries for all 3 categories', () => {
    ;['emotions', 'body sensations', 'thoughts'].forEach((cat) => {
      expect(CATEGORY_STYLES[cat]).toBeDefined()
      expect(CATEGORY_STYLES[cat]).toHaveProperty('bg')
      expect(CATEGORY_STYLES[cat]).toHaveProperty('text')
      expect(CATEGORY_STYLES[cat]).toHaveProperty('badge')
    })
  })
})

describe('sortAscending', () => {
  test('sorts strings alphabetically', () => {
    const list = [{ name: 'cherry' }, { name: 'apple' }, { name: 'banana' }]
    const sorted = sortAscending({ list, identifier: (x) => x.name })
    expect(sorted.map((x) => x.name)).toEqual(['apple', 'banana', 'cherry'])
  })

  test('sorts numbers ascending', () => {
    const list = [{ val: 3 }, { val: 1 }, { val: 2 }]
    const sorted = sortAscending({ list, identifier: (x) => x.val })
    expect(sorted.map((x) => x.val)).toEqual([1, 2, 3])
  })

  test('returns empty array for empty input', () => {
    expect(sortAscending({ list: [], identifier: (x) => x })).toEqual([])
  })

  test('does not mutate original array', () => {
    const list = [{ name: 'b' }, { name: 'a' }]
    const sorted = sortAscending({ list, identifier: (x) => x.name })
    expect(list[0].name).toBe('b')
    expect(sorted[0].name).toBe('a')
  })
})
