import { useState, useEffect } from 'react'
import { FiArrowUpRight, FiFileText } from 'react-icons/fi'
import GridGlow from './GridGlow'
import FlashlightOverlay from './FlashlightOverlay'

const ROLES = [
  'AI SOFTWARE ENGINEER',
  'GENAI DEVELOPER',
  'LLM & AGENT SYSTEMS ENGINEER',
]

export default function Hero({ flashlightOn = true, onToggleFlashlight }) {
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length)
    }, 3200)
    return () => clearInterval(timer)
  }, [])

  return (
    <section
      id="home"
      className="pt-16 md:pt-20 pb-28 border-b border-line relative overflow-hidden"
    >
      <GridGlow />
      <FlashlightOverlay active={flashlightOn} variant="hero" radius={340} />
      <div className="px-6 md:px-12 max-w-7xl mx-auto relative z-10">
        <div className="text-left">
          {/* Eyebrow Label + Flashlight Mode Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="eyebrow-label">
              <span className="eyebrow-marker" />
              <span>AYUSH SONI — AI SOFTWARE ENGINEER, LUCKNOW</span>
            </div>

            {onToggleFlashlight && (
              <button
                type="button"
                onClick={onToggleFlashlight}
                aria-pressed={flashlightOn}
                aria-label={flashlightOn ? 'Disable flashlight mode' : 'Enable flashlight mode'}
                className="relative z-30 inline-flex items-center gap-2 px-3 py-1 rounded-full border border-line-strong bg-base/80 backdrop-blur-sm font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted hover:text-ink hover:border-accent transition-colors duration-150 cursor-pointer"
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full transition-colors duration-200 ${
                    flashlightOn ? 'bg-accent shadow-[0_0_8px_var(--accent)]' : 'bg-ink-faint'
                  }`}
                />
                <span>FLASHLIGHT: {flashlightOn ? 'ON' : 'OFF'}</span>
              </button>
            )}
          </div>

          {/* Huge Display Headline */}
          <h1 className="display text-5xl sm:text-7xl md:text-[5.5rem] lg:text-[7rem] max-w-5xl mb-8">
            I'm Ayush — I engineer AI software & GenAI systems.
          </h1>

          {/* Dynamic Role Indicator in Monospace */}
          <div className="font-mono text-xs uppercase tracking-[0.16em] text-accent mb-8 flex items-center gap-2">
            <span>→</span>
            <span>{ROLES[roleIndex]}</span>
          </div>

          {/* Supporting Copy */}
          <p className="font-sans text-lg md:text-xl text-ink-muted max-w-2xl leading-relaxed mb-12">
            AI Software Engineer &amp; GenAI Developer building LLM applications, RAG pipelines,
            AI agents, and resilient FastAPI &amp; Node.js backends.
          </p>

          {/* CTA Row */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="btn-primary"
              aria-label="Explore Projects"
            >
              <span>SEE THE WORK</span>
              <FiArrowUpRight className="text-base" />
            </a>

            <a
              href="https://drive.google.com/file/d/1wtExcvr6XurNOxyNZ2V_7-7bb7iicPnK/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              aria-label="Download Resume"
            >
              <FiFileText />
              <span>VIEW RESUME</span>
            </a>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-2 mt-14 pt-6 border-t border-line font-mono text-[11px] uppercase tracking-[0.14em] text-ink-faint">
            <span>EMAIL — ayushsoni55aa@gmail.com</span>
            <span>GITHUB — github.com/ayushsoni30</span>
            <span>LINKEDIN — linkedin.com/in/ayushsoni3030</span>
          </div>
        </div>
      </div>
    </section>
  )
}