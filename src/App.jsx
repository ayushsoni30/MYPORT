import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Education from './components/Education'
import Milestones from './components/Milestones'
import Contact from './components/Contact'
import Footer from './components/Footer'
import SectionIndicator from './components/SectionIndicator'
import GlassDock from './components/GlassDock'
import PageSkeleton from './components/SkeletonLoader'
import { ReactLenis } from 'lenis/react'

const getStoredFlashlight = () => {
  try {
    const val = localStorage.getItem('flashlight')
    return val === null ? true : val === 'true'
  } catch {
    return true
  }
}

export default function App() {
  const rootRef = useRef(null)
  const [isLoading, setIsLoading] = useState(true)
  const [flashlightOn, setFlashlightOn] = useState(getStoredFlashlight)

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  })

  useEffect(() => {
    let cancelled = false
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const minDelay = new Promise((resolve) =>
      setTimeout(resolve, reducedMotion ? 120 : 650)
    )
    const fontsReady =
      typeof document !== 'undefined' && document.fonts?.ready
        ? Promise.race([
            document.fonts.ready,
            new Promise((resolve) => setTimeout(resolve, 1200)),
          ])
        : Promise.resolve()

    Promise.all([minDelay, fontsReady]).then(() => {
      if (!cancelled) setIsLoading(false)
    })

    return () => {
      cancelled = true
    }
  }, [])

  const toggleFlashlight = () => {
    setFlashlightOn((prev) => {
      const next = !prev
      try {
        localStorage.setItem('flashlight', String(next))
      } catch {
        /* private mode / restricted storage */
      }
      return next
    })
  }

  return (
    <ReactLenis
      root
      options={{
        duration: 1.2,
        lerp: 0.09,
        smoothTouch: true,
        wheelMultiplier: 0.9,
        touchMultiplier: 1.4,
        infinite: false,
      }}
    >
      <div
        ref={rootRef}
        className="min-h-screen bg-base text-ink selection:bg-accent selection:text-base relative"
      >
        <AnimatePresence mode="wait">
          {isLoading ? (
            <PageSkeleton key="skeleton" />
          ) : (
            <motion.div
              key="content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            >
              {/* Minimal Thin Top Progress Line */}
              <motion.div
                className="fixed top-0 left-0 right-0 h-[2px] bg-accent z-100 origin-left"
                style={{ scaleX }}
              />

              <main className="relative z-10">
                <Hero
                  flashlightOn={flashlightOn}
                  onToggleFlashlight={toggleFlashlight}
                />
                <About />
                <Projects flashlightOn={flashlightOn} />
                <Skills />
                <Experience />
                <Education />
                <Milestones />
                <Contact flashlightOn={flashlightOn} />
              </main>

              <Footer />

              {/* Floating Controls */}
              <SectionIndicator />
              <GlassDock
                rootRef={rootRef}
                flashlightOn={flashlightOn}
                onToggleFlashlight={toggleFlashlight}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </ReactLenis>
  )
}
