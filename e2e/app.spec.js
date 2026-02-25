const { test, expect } = require('@playwright/test')

// ──────────────────────────────────────────────
// Setup: dismiss tour via localStorage before each test (unless testing tour)
// ──────────────────────────────────────────────
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('fn-tour-dismissed', 'true')
  })
})

// Helper: type a note abbreviation and wait for it to process
async function typeNote(page, code) {
  const input = page.getByPlaceholder('Type 2-letter abbreviation...')
  await input.fill(code)
  // Wait for the note to be processed and input cleared
  await expect(input).toHaveValue('', { timeout: 2000 })
}

// ──────────────────────────────────────────────
// Page Load
// ──────────────────────────────────────────────
test.describe('Page load', () => {
  test('page loads with correct title', async ({ page }) => {
    await page.goto('/')
    await expect(page).toHaveTitle('Fingertip Noting')
  })

  test('input is auto-focused on load', async ({ page }) => {
    await page.goto('/')
    const input = page.getByPlaceholder('Type 2-letter abbreviation...')
    await expect(input).toBeFocused()
  })

  test('all 43 note chicklets are visible', async ({ page }) => {
    await page.goto('/')
    const availableNotes = page.locator('#fn-available-notes')
    // Count the note rows (each has a font-mono abbreviation)
    const noteRows = availableNotes.locator('.grid > div')
    await expect(noteRows).toHaveCount(43)
  })
})

// ──────────────────────────────────────────────
// Note Entry E2E
// ──────────────────────────────────────────────
test.describe('Note entry', () => {
  test('typing valid abbreviation logs note and clears input', async ({ page }) => {
    await page.goto('/')

    await typeNote(page, 'hs')

    // Last noted should show
    await expect(page.getByText('last noted:')).toBeVisible()
    await expect(page.locator('#fn-input-area').getByText('happiness')).toBeVisible()
  })

  test('typing invalid abbreviation shakes input', async ({ page }) => {
    await page.goto('/')

    const input = page.getByPlaceholder('Type 2-letter abbreviation...')
    await input.fill('zz')

    // Input should have shake animation class
    await expect(input).toHaveClass(/shake/, { timeout: 1000 })

    // Shake should clear after ~400ms
    await page.waitForTimeout(500)
    await expect(input).not.toHaveClass(/shake/)
  })

  test('rapid note entry — log 10 notes quickly', async ({ page }) => {
    await page.goto('/')

    const codes = ['hs', 'fr', 'pn', 'tk', 'cr', 'hs', 'ng', 'tg', 'mp', 'rl']
    for (const code of codes) {
      await typeNote(page, code)
    }

    await expect(page.getByText('Noted (10)')).toBeVisible()
  })
})

// ──────────────────────────────────────────────
// Filtering E2E
// ──────────────────────────────────────────────
test.describe('Filtering', () => {
  test('meaning search filters notes (3+ chars after dot)', async ({ page }) => {
    await page.goto('/')

    const input = page.getByPlaceholder('Type 2-letter abbreviation...')
    await input.fill('.hap')

    // Wait for debounce
    await page.waitForTimeout(150)

    const availableNotes = page.locator('#fn-available-notes')
    await expect(availableNotes.getByText('happiness')).toBeVisible()
    // Other notes should be gone
    await expect(availableNotes.getByText('fear')).not.toBeVisible()
  })

  test('dot-search filters by abbreviation', async ({ page }) => {
    await page.goto('/')

    const input = page.getByPlaceholder('Type 2-letter abbreviation...')
    await input.fill('.t')

    await page.waitForTimeout(150)

    const availableNotes = page.locator('#fn-available-notes')
    // Should show abbreviations starting with "t"
    await expect(availableNotes.getByText('tk')).toBeVisible()
    await expect(availableNotes.getByText('tn', { exact: true })).toBeVisible()
    // Should NOT show abbreviations starting with other letters
    await expect(availableNotes.getByText('fr')).not.toBeVisible()
  })

  test('category pills filter correctly', async ({ page }) => {
    await page.goto('/')

    // Click "body" pill
    await page.getByRole('button', { name: 'body' }).click()

    const availableNotes = page.locator('#fn-available-notes')
    await expect(availableNotes.getByText('pain')).toBeVisible()
    await expect(availableNotes.getByText('happiness')).not.toBeVisible()

    // Click "all" to reset
    await page.getByRole('button', { name: 'all' }).click()
    await expect(availableNotes.getByText('happiness')).toBeVisible()
  })
})

// ──────────────────────────────────────────────
// About Popover E2E
// ──────────────────────────────────────────────
test.describe('About popover', () => {
  test('opens and closes via button', async ({ page }) => {
    await page.goto('/')

    await page.getByText('About').click()
    await expect(page.getByText('What is Fingertip Noting?')).toBeVisible()

    // Close via ✕ button
    await page.getByText('✕').click()
    await expect(page.getByText('What is Fingertip Noting?')).not.toBeVisible()
  })

  test('closes only via X button, not click-outside', async ({ page }) => {
    await page.goto('/')

    await page.getByText('About').click()
    await expect(page.getByText('What is Fingertip Noting?')).toBeVisible()

    // Click on the main content area — popover should stay open (click-outside removed)
    await page.locator('main').click({ position: { x: 10, y: 10 } })
    await expect(page.getByText('What is Fingertip Noting?')).toBeVisible()

    // Close via X button
    await page.getByText('✕').click()
    await expect(page.getByText('What is Fingertip Noting?')).not.toBeVisible()
  })
})

// ──────────────────────────────────────────────
// Stats Panel E2E
// ──────────────────────────────────────────────
test.describe('Stats panel', () => {
  test('expand and see correct stats after session', async ({ page }) => {
    await page.goto('/')

    // Log several notes
    const codes = ['hs', 'hs', 'hs', 'fr', 'pn', 'tk']
    for (const code of codes) {
      await typeNote(page, code)
    }

    // Expand stats
    await page.getByText('Show detailed stats').click()

    await expect(page.getByText('Most noted')).toBeVisible()
    await expect(page.getByText('Unique notes used')).toBeVisible()
    await expect(page.getByText('4 / 43')).toBeVisible() // 4 unique notes
    await expect(page.getByText('×3')).toBeVisible() // hs logged 3 times
  })

  test('collapse stats hides them', async ({ page }) => {
    await page.goto('/')

    await typeNote(page, 'hs')
    await page.getByText('Show detailed stats').click()
    await expect(page.getByText('Most noted')).toBeVisible()

    await page.getByText('Hide detailed stats').click()
    await expect(page.getByText('Most noted')).not.toBeVisible()
  })
})

// ──────────────────────────────────────────────
// Tour E2E (real browser — driver.js overlay)
// ──────────────────────────────────────────────
test.describe('Tour', () => {
  test('tour auto-shows on first visit', async ({ page }) => {
    // Do NOT set localStorage — let the tour trigger
    await page.addInitScript(() => {
      localStorage.removeItem('fn-tour-dismissed')
    })
    await page.goto('/')

    // Wait for the 600ms timer + tour animation
    await page.waitForTimeout(1200)

    // driver.js overlay should be present
    await expect(page.locator('.driver-popover')).toBeVisible()
    await expect(page.locator('.driver-popover-title')).toContainText('Welcome to Fingertip Noting')
  })

  test('tour advances through all steps', async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.removeItem('fn-tour-dismissed')
    })
    await page.goto('/')
    await page.waitForTimeout(1200)

    // Step 1: Welcome
    await expect(page.locator('.driver-popover-title')).toContainText('Welcome')
    await page.locator('.driver-popover-next-btn').click()

    // Step 2: Note Input
    await expect(page.locator('.driver-popover-title')).toContainText('Note Input')
    await page.locator('.driver-popover-next-btn').click()

    // Step 3: Quick Help
    await expect(page.locator('.driver-popover-title')).toContainText('Quick Help')
    await page.locator('.driver-popover-next-btn').click()

    // Step 4: Available Notes
    await expect(page.locator('.driver-popover-title')).toContainText('Available Notes')
    await page.locator('.driver-popover-next-btn').click()

    // Step 5: Session
    await expect(page.locator('.driver-popover-title')).toContainText('Session')
    await page.locator('.driver-popover-next-btn').click()

    // Step 6: About
    await expect(page.locator('.driver-popover-title')).toContainText('About')
  })

  test('tour can be dismissed via close button', async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.removeItem('fn-tour-dismissed')
    })
    await page.goto('/')
    await page.waitForTimeout(1200)

    await expect(page.locator('.driver-popover')).toBeVisible()

    // Close tour
    await page.locator('.driver-popover-close-btn').click()
    await expect(page.locator('.driver-popover')).not.toBeVisible()
  })

  test('tour does NOT show on revisit after dismissal', async ({ page }) => {
    // localStorage is set in beforeEach
    await page.goto('/')
    await page.waitForTimeout(1200)

    await expect(page.locator('.driver-popover')).not.toBeVisible()
  })

  test('tour can be re-triggered via ⓘ button', async ({ page }) => {
    await page.goto('/')

    await page.locator('#fn-tour-button').click()
    await page.waitForTimeout(500)

    await expect(page.locator('.driver-popover')).toBeVisible()
  })
})

// ──────────────────────────────────────────────
// Keyboard-only workflow E2E
// ──────────────────────────────────────────────
test.describe('Keyboard workflow', () => {
  test('can log notes using only keyboard', async ({ page }) => {
    await page.goto('/')
    const input = page.getByPlaceholder('Type 2-letter abbreviation...')

    // Ensure input is focused before typing
    await expect(input).toBeFocused({ timeout: 3000 })

    // Type via keyboard (character by character, simulating real user)
    await input.pressSequentially('hs')
    // Wait for processing — input should clear after note is processed
    await page.waitForTimeout(500)
    await expect(input).toHaveValue('', { timeout: 3000 })

    await expect(page.getByText('last noted:')).toBeVisible()
    await expect(page.locator('#fn-input-area').getByText('happiness')).toBeVisible()

    // Type another
    await input.pressSequentially('fr')
    await page.waitForTimeout(500)
    await expect(input).toHaveValue('', { timeout: 3000 })

    await expect(page.getByText('Noted (2)')).toBeVisible()
  })

  test('input re-focuses when window regains focus', async ({ page }) => {
    await page.goto('/')

    // Blur the input
    await page.evaluate(() => document.activeElement.blur())
    // Simulate focus event
    await page.evaluate(() => window.dispatchEvent(new Event('focus')))

    const input = page.getByPlaceholder('Type 2-letter abbreviation...')
    await expect(input).toBeFocused()
  })
})

// ──────────────────────────────────────────────
// localStorage persistence E2E
// ──────────────────────────────────────────────
test.describe('localStorage persistence', () => {
  test('tour dismissed flag persists across page reload', async ({ page }) => {
    // beforeEach's addInitScript sets fn-tour-dismissed = true
    await page.goto('/')

    // Verify the flag is present in localStorage
    const dismissed = await page.evaluate(() => localStorage.getItem('fn-tour-dismissed'))
    expect(dismissed).toBe('true')

    // Reload — flag should persist and tour should stay hidden
    await page.reload()
    await page.waitForTimeout(1200)
    await expect(page.locator('.driver-popover')).not.toBeVisible()
  })
})

// ──────────────────────────────────────────────
// Help Popover E2E
// ──────────────────────────────────────────────
test.describe('Help popover', () => {
  test('opens and closes via ? button', async ({ page }) => {
    await page.goto('/')

    await page.locator('#fn-input-area button:has-text("?")').click()
    await expect(page.getByText('How to use the input')).toBeVisible()
    await expect(page.getByText('Log a note')).toBeVisible()
    await expect(page.getByText('Look up notes')).toBeVisible()

    // Close via ✕ button within the help popover
    await page.locator('#fn-input-area').getByText('✕').click()
    await expect(page.getByText('How to use the input')).not.toBeVisible()
  })
})

// ──────────────────────────────────────────────
// Full session flow E2E
// ──────────────────────────────────────────────
test.describe('Full session flow', () => {
  test('complete user journey: load → note → filter → stats → about', async ({ page }) => {
    await page.goto('/')

    // 1. Verify initial state
    await expect(page.getByText('No notes yet. Start typing to begin.')).toBeVisible()

    // 2. Log several notes
    const codes = ['hs', 'fr', 'pn', 'tk', 'cr', 'hs', 'ng', 'tg']
    for (const code of codes) {
      await typeNote(page, code)
    }

    // 3. Verify session state
    await expect(page.getByText('Noted (8)')).toBeVisible()
    await expect(page.getByText('No notes yet.')).not.toBeVisible()

    // 4. Filter by category
    await page.getByRole('button', { name: 'emotions' }).click()
    const availableNotes = page.locator('#fn-available-notes')
    await expect(availableNotes.getByText('pain')).not.toBeVisible()
    await page.getByRole('button', { name: 'all' }).click()

    // 5. Use meaning search (dot-prefix lookup)
    const input = page.getByPlaceholder('Type 2-letter abbreviation...')
    await input.fill('.hap')
    await page.waitForTimeout(150)
    await expect(availableNotes.getByText('happiness')).toBeVisible()
    await input.fill('')

    // 6. Expand stats
    await page.getByText('Show detailed stats').click()
    await expect(page.getByText('Most noted')).toBeVisible()
    // 7. Open about
    await page.getByText('About').click()
    await expect(page.getByText('What is Fingertip Noting?')).toBeVisible()
    await page.getByText('✕').click()
    await expect(page.getByText('What is Fingertip Noting?')).not.toBeVisible()
  })
})
