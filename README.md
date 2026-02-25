# Fingertip Noting

**Live:** [fingertip-noting.vercel.app](https://fingertip-noting.vercel.app)

A mindfulness tool for logging emotions, body sensations, and thoughts in real time using quick 2-letter keyboard abbreviations. Designed for desktop browsers.

## What it does

- Type a 2-letter abbreviation (e.g. **tn** = tension, **hs** = happiness) to instantly log what you're experiencing.
- Start with `.` (period) to search notes by abbreviation or meaning without logging.
- View session stats — category breakdown, pace, and most-noted experiences.
- Guided tour on first visit explains how everything works.

## Lineage

Fingertip noting adapts the contemplative practice of *noting* — labeling moment-to-moment experience — from its roots in Vipassanā meditation and out-loud noting (popularized by Kenneth Folk) into a keyboard-based format. It's ideal when speaking isn't an option: at your desk, in shared spaces, or while observing audio/video content.

## Tech stack

- **Next.js 15** (Pages Router) + **React 19** + **TypeScript**
- **Tailwind CSS 3** for styling
- **Driver.js** for the onboarding tour
- **Jest** + **React Testing Library** for unit tests
- **Playwright** for end-to-end tests
- Deployed on **Vercel**

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm test` | Run unit tests |
| `npx playwright test` | Run E2E tests |

## License

[CC BY-NC 4.0](LICENSE) — free to use and adapt with attribution; no commercial use without permission.
