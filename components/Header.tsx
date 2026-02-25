import { useState } from 'react'

interface HeaderProps {
  onStartTour: () => void
}

export default function Header({ onStartTour }: HeaderProps) {
  const [showAbout, setShowAbout] = useState(false)

  return (
    <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-30">
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        <h1 className="text-phi-lg font-semibold tracking-tight text-gray-800">
          Fingertip Noting
        </h1>
        <div className="flex items-center gap-3">
          <button
            id="fn-tour-button"
            onClick={onStartTour}
            className="text-sm text-gray-500 hover:text-gray-800 transition-colors"
          >
            Tour
          </button>
          <div className="relative">
            <button
              id="fn-about-button"
              onClick={() => setShowAbout(!showAbout)}
              className="text-sm text-gray-500 hover:text-gray-800 transition-colors"
            >
              About
            </button>
            {showAbout && (
              <div
                className="absolute right-0 top-full mt-2 z-50 w-[420px] max-h-[80vh] overflow-y-auto bg-white border border-gray-200 rounded-xl shadow-xl"
              >
                <div className="sticky top-0 z-10 flex justify-end bg-white pt-3 pr-4 pb-1 rounded-t-xl">
                  <button
                    onClick={() => setShowAbout(false)}
                    className="text-gray-500 hover:text-gray-800 text-lg leading-none transition-colors"
                  >
                    ✕
                  </button>
                </div>
                <div className="px-6 pb-6">

                <h2 className="font-bold text-phi-lg text-gray-800">
                  What is Fingertip Noting?
                </h2>
                <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                  Fingertip noting is a mindfulness practice where you quickly
                  log emotions, body sensations, and thoughts using 2-letter
                  abbreviations. Type the abbreviation to record a note, or
                  search by meaning. The goal is rapid, low-friction labeling of
                  moment-to-moment experience so you can stay in the flow of
                  practice rather than getting caught up in description.
                </p>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                  Try it while watching TV, a YouTube video essay, or an
                  auto-advancing Instagram slideshow of street photography or
                  portraits — anything that evokes thoughts and emotions while
                  your hands stay free on the keyboard. Whatever stirs a
                  reaction is fair game for practice.
                </p>
                <h3 className="font-semibold mt-phi-4 text-phi-base text-gray-800">
                  Abbreviations
                </h3>
                <p className="mt-1 text-sm text-gray-600 leading-relaxed">
                  Each note uses a 2-letter abbreviation — typically the first
                  two consonants of the word (e.g. <strong>tn</strong> =
                  tension, <strong>cr</strong> = curiosity). When two words
                  share the same opening consonants, one uses a different
                  consonant to stay unique — for example, both
                  &quot;hope&quot; and &quot;happiness&quot; start with h-p,
                  so hope keeps <strong>hp</strong> while happiness shifts
                  to <strong>hs</strong>.
                </p>

                <h3 className="font-semibold mt-phi-4 text-phi-base text-gray-800">
                  Designed for Desktop Browsers
                </h3>
                <p className="mt-1 text-sm text-gray-600 leading-relaxed">
                  The practice relies on fast, two-handed keyboard input
                  that isn&apos;t practical on a phone.
                </p>

                <h3 className="font-semibold mt-phi-4 text-phi-base text-gray-800">Lineage</h3>
                <p className="mt-1 text-sm text-gray-600">
                  Fingertip noting sits at the end of a long contemplative
                  lineage:
                </p>
                <ul className="mt-3 text-sm text-gray-600 list-disc pl-5 space-y-2 leading-relaxed">
                  <li>
                    <strong className="text-gray-700">Meditation</strong> —
                    Contemplative practices spanning thousands of years across
                    Buddhist, Hindu, Taoist, and other traditions. At its core:
                    training attention and awareness to achieve mental clarity,
                    emotional calm, and insight into the nature of experience.
                  </li>
                  <li>
                    <strong className="text-gray-700">
                      Insight Meditation (Vipassanā)
                    </strong>{' '}
                    — A Theravāda Buddhist practice focused on seeing things as
                    they really are. The meditator observes the three
                    characteristics of experience — impermanence (anicca),
                    suffering (dukkha), and non-self (anattā) — by paying close,
                    sustained attention to sensations, emotions, and mental
                    events as they arise and pass.
                  </li>
                  <li>
                    <strong className="text-gray-700">Noting</strong> — A
                    technique popularized by Burmese master Mahāsi Sayādaw and
                    brought to Western practice by teachers like Joseph
                    Goldstein, Sharon Salzberg, and Shinzen Young. The meditator
                    silently labels each experience as it arises —
                    &quot;thinking,&quot; &quot;hearing,&quot;
                    &quot;tightness&quot; — to sharpen awareness without getting
                    lost in the content. The label is a gentle touch, not an
                    analysis.
                  </li>
                  <li>
                    <strong className="text-gray-700">Out-Loud Noting</strong>{' '}
                    — Speaking the note aloud rather than silently thinking it.
                    Popularized by Kenneth Folk. Hearing your own voice say
                    &quot;thinking,&quot; &quot;tightness,&quot;
                    &quot;hearing&quot; anchors attention more firmly than a
                    silent note can — and if you stop speaking, the sudden
                    silence is itself a signal that attention has drifted.
                    Also opens the door to <em>pair noting</em>, where two
                    meditators note side by side, keeping both engaged and
                    accountable. See{' '}
                    <a
                      href="https://www.youtube.com/results?search_query=kenneth+folk+noting+meditation"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-violet-600 underline hover:text-violet-800"
                    >
                      Kenneth Folk on YouTube
                    </a>{' '}
                    for examples.
                  </li>
                  <li>
                    <strong className="text-gray-700">Fingertip Noting</strong>{' '}
                    — A modern adaptation that replaces the vocal or silent
                    label with a quick two-keystroke abbreviation typed on a
                    keyboard. Ideal for situations where speaking
                    isn&apos;t an option — at your desk at work, in a shared
                    space, or whenever what you&apos;re observing involves
                    sound (watching a movie, listening to music). Speaking
                    notes over audio you&apos;re trying to observe would
                    interfere, but typing doesn&apos;t. The tactile
                    feedback — fingertips striking keys — keeps the noting
                    physical and crisp.
                  </li>
                </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
