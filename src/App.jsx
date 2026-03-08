import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { useEffect, useState } from 'react'
import './App.css'
import SiteHeader from './components/SiteHeader'
import BuildFlowSection from './sections/BuildFlowSection'
import FaqSection from './sections/FaqSection'
import HeroSection from './sections/HeroSection'
import NotFoundSection from './sections/NotFoundSection'
import PricingSection from './sections/PricingSection'
import QuotesSection from './sections/QuotesSection'
import SignalSection from './sections/SignalSection'
import SiteFooter from './sections/SiteFooter'
import TickerStrip from './sections/TickerStrip'

const MotionDiv = motion.div
const BASE_ADDRESS = 'skygrid://mission-control'
const SHUTDOWN_EFFECT_DURATION_MS = 1100
const sectionRouteMap = {
  '': '#home',
  '/': '#home',
  '/home': '#home',
  '#home': '#home',
  '/stack': '#stack',
  '#stack': '#stack',
  '/signal': '#signal',
  '#signal': '#signal',
  '/pricing': '#pricing',
  '#pricing': '#pricing',
}

function scrollToSection(section, reduceMotion) {
  if (typeof window === 'undefined') {
    return () => {}
  }

  let frameId = 0
  let attempts = 0
  const maxAttempts = 45

  const syncScrollPosition = () => {
    if (section === '#home') {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
      return
    }

    const target = document.querySelector(section)

    if (target) {
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
      return
    }

    if (attempts >= maxAttempts) {
      return
    }

    attempts += 1
    frameId = window.requestAnimationFrame(syncScrollPosition)
  }

  frameId = window.requestAnimationFrame(syncScrollPosition)

  return () => {
    window.cancelAnimationFrame(frameId)
  }
}

function formatAddress(section = '#home') {
  return section === '#home' ? BASE_ADDRESS : `${BASE_ADDRESS}${section.replace('#', '/')}`
}

function parseAddress(value) {
  const rawValue = value.trim()

  if (!rawValue) {
    return { valid: false, attemptedAddress: rawValue }
  }

  const withoutProtocol = rawValue.replace(/^https?:\/\//i, '')
  const lowered = withoutProtocol.toLowerCase()

  if (!lowered.startsWith(BASE_ADDRESS)) {
    return { valid: false, attemptedAddress: rawValue }
  }

  let suffix = lowered.slice(BASE_ADDRESS.length)

  if (!suffix) {
    suffix = ''
  } else if (suffix.startsWith('/#')) {
    suffix = suffix.slice(1)
  }

  if (suffix.length > 1 && suffix.endsWith('/')) {
    suffix = suffix.slice(0, -1)
  }

  const section = sectionRouteMap[suffix]

  if (!section) {
    return { valid: false, attemptedAddress: rawValue }
  }

  return {
    valid: true,
    section,
    canonicalAddress: formatAddress(section),
  }
}

export default function App() {
  const [openFaq, setOpenFaq] = useState(0)
  const [addressValue, setAddressValue] = useState(BASE_ADDRESS)
  const [routeState, setRouteState] = useState({
    mode: 'site',
    attemptedAddress: BASE_ADDRESS,
    section: '#home',
  })
  const [windowState, setWindowState] = useState({
    closePhase: 'open',
    maximized: false,
    minimized: false,
  })
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 22, mass: 0.2 })
  const tapeShift = useTransform(progress, [0, 1], reduceMotion ? [0, 0] : [0, -180])
  const shellWidthClass = windowState.maximized
    ? 'w-[calc(100vw-1rem)] max-w-[1380px]'
    : 'w-[calc(100vw-1.5rem)] max-w-[1180px]'

  const handleNavigate = (section) => {
    const canonicalAddress = formatAddress(section)

    setRouteState({
      mode: 'site',
      attemptedAddress: canonicalAddress,
      section,
    })
    setAddressValue(canonicalAddress)

    if (typeof window === 'undefined') {
      return
    }

    const nextUrl = new URL(window.location.href)
    nextUrl.hash = section === '#home' ? '' : section
    window.history.replaceState({}, '', `${nextUrl.pathname}${nextUrl.search}${nextUrl.hash}`)

    scrollToSection(section, reduceMotion)
  }

  const handleAddressSubmit = (event) => {
    event.preventDefault()

    const result = parseAddress(addressValue)

    if (!result.valid) {
      setRouteState({
        mode: '404',
        attemptedAddress: addressValue.trim() || 'unknown://route',
        section: routeState.section,
      })
      return
    }

    handleNavigate(result.section)
  }

  useEffect(() => {
    if (typeof window === 'undefined') {
      return undefined
    }

    const syncFromHash = () => {
      const hash = window.location.hash.toLowerCase()

      if (!hash) {
        setRouteState({
          mode: 'site',
          attemptedAddress: BASE_ADDRESS,
          section: '#home',
        })
        setAddressValue(BASE_ADDRESS)
        return
      }

      const section = sectionRouteMap[hash]

      if (!section) {
        const attemptedAddress = `${BASE_ADDRESS}${hash}`
        setRouteState((current) => ({
          ...current,
          mode: '404',
          attemptedAddress,
        }))
        setAddressValue(attemptedAddress)
        return
      }

      const canonicalAddress = formatAddress(section)
      setRouteState({
        mode: 'site',
        attemptedAddress: canonicalAddress,
        section,
      })
      setAddressValue(canonicalAddress)
    }

    syncFromHash()
    window.addEventListener('hashchange', syncFromHash)
    return () => window.removeEventListener('hashchange', syncFromHash)
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined' || routeState.mode !== 'site') {
      return undefined
    }

    return scrollToSection(routeState.section, reduceMotion)
  }, [reduceMotion, routeState.mode, routeState.section])

  useEffect(() => {
    if (windowState.closePhase !== 'closing' || typeof window === 'undefined') {
      return undefined
    }

    const timeoutId = window.setTimeout(() => {
      setWindowState((current) => {
        if (current.closePhase !== 'closing') {
          return current
        }

        return {
          ...current,
          closePhase: 'closed',
        }
      })
    }, reduceMotion ? 0 : SHUTDOWN_EFFECT_DURATION_MS)

    return () => window.clearTimeout(timeoutId)
  }, [reduceMotion, windowState.closePhase])

  useEffect(() => {
    if (typeof document === 'undefined') {
      return undefined
    }

    const previousOverflow = document.body.style.overflow

    if (windowState.closePhase !== 'open') {
      document.body.style.overflow = 'hidden'
    }

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [windowState.closePhase])

  const handleToggleMinimize = () => {
    setWindowState((current) => ({
      ...current,
      minimized: !current.minimized,
    }))
  }

  const handleToggleMaximize = () => {
    setWindowState((current) => ({
      ...current,
      maximized: !current.maximized,
      minimized: false,
    }))
  }

  const handleClose = () => {
    setWindowState((current) => {
      if (current.closePhase !== 'open') {
        return current
      }

      return {
        ...current,
        closePhase: 'closing',
        maximized: false,
        minimized: false,
      }
    })
  }

  const handleReopen = () => {
    setWindowState((current) => ({
      ...current,
      closePhase: 'open',
      maximized: false,
      minimized: false,
    }))
  }

  const isDisplayClosing = windowState.closePhase === 'closing'
  const isDisplayClosed = windowState.closePhase === 'closed'

  return (
    <div className="min-h-screen overflow-x-hidden text-[#111111]">
      <div className="retro-vignette pointer-events-none fixed inset-0" />

      {!isDisplayClosed ? (
        <>
          <SiteHeader
            reduceMotion={reduceMotion}
            shellWidthClass={shellWidthClass}
            addressValue={addressValue}
            addressState={routeState.mode}
            onAddressChange={setAddressValue}
            onAddressSubmit={handleAddressSubmit}
            onNavigate={handleNavigate}
            isMaximized={windowState.maximized}
            isMinimized={windowState.minimized}
            onToggleMinimize={handleToggleMinimize}
            onToggleMaximize={handleToggleMaximize}
            onClose={handleClose}
          />

          {!windowState.minimized ? (
            <AnimatePresence mode="wait">
              {routeState.mode === 'site' ? (
                <MotionDiv
                  key="site"
                  initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: reduceMotion ? 0 : -18 }}
                  transition={reduceMotion ? { duration: 0 } : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <main className={`mx-auto flex ${shellWidthClass} flex-col gap-6 pb-14 pt-5 transition-[width] duration-300 sm:gap-8 sm:pb-16 sm:pt-6`}>
                    <HeroSection reduceMotion={reduceMotion} onNavigate={handleNavigate} />
                    <TickerStrip tapeShift={tapeShift} />
                    <BuildFlowSection reduceMotion={reduceMotion} />
                    <SignalSection reduceMotion={reduceMotion} />
                    <QuotesSection reduceMotion={reduceMotion} />
                    <PricingSection reduceMotion={reduceMotion} onNavigate={handleNavigate} />
                    <FaqSection openFaq={openFaq} setOpenFaq={setOpenFaq} reduceMotion={reduceMotion} />
                  </main>

                  <SiteFooter shellWidthClass={shellWidthClass} onNavigate={handleNavigate} />
                </MotionDiv>
              ) : (
                <MotionDiv
                  key="404"
                  initial={{ opacity: 0, y: reduceMotion ? 0 : 24, scale: reduceMotion ? 1 : 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: reduceMotion ? 0 : -18, scale: reduceMotion ? 1 : 1.01 }}
                  transition={reduceMotion ? { duration: 0 } : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <main className={`mx-auto flex ${shellWidthClass} flex-col gap-6 pb-14 pt-5 transition-[width] duration-300 sm:gap-8 sm:pb-16 sm:pt-6`}>
                    <NotFoundSection attemptedAddress={routeState.attemptedAddress} onNavigate={handleNavigate} reduceMotion={reduceMotion} />
                  </main>
                </MotionDiv>
              )}
            </AnimatePresence>
          ) : null}
        </>
      ) : null}

      <AnimatePresence>
        {windowState.closePhase !== 'open' ? (
          <MotionDiv
            key="signal-loss-overlay"
            className="signal-shutdown"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.2, ease: 'easeOut' }}
          >
            <div className={`signal-shutdown__screen ${isDisplayClosing ? 'is-closing' : 'is-closed'}`} aria-hidden="true">
              <div className="signal-shutdown__noise" />
              <div className="signal-shutdown__bars" />
              <div className="signal-shutdown__rgb" />
              <div className="signal-shutdown__status">SIGNAL LOST</div>
            </div>

            <AnimatePresence>
              {isDisplayClosed ? (
                <MotionDiv
                  key="signal-loss-dialog"
                  initial={{ opacity: 0, y: reduceMotion ? 0 : 26, scale: reduceMotion ? 1 : 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: reduceMotion ? 0 : 18, scale: reduceMotion ? 1 : 0.98 }}
                  transition={
                    reduceMotion
                      ? { duration: 0 }
                      : { delay: 0.28, duration: 0.55, ease: [0.22, 1, 0.36, 1] }
                  }
                  className="relative z-10 w-full max-w-xl"
                >
                  <div className="pixel-window pixel-cut relative overflow-hidden border-4 border-black bg-[rgba(255,255,255,0.94)] p-8 text-center">
                    <p className="font-[var(--font-display)] text-[10px] uppercase tracking-[0.18em] text-[#6d59ff]">
                      Signal state
                    </p>
                    <h1 className="mt-5 text-[clamp(2rem,6vw,3.75rem)] font-black uppercase leading-[0.92] tracking-[-0.08em]">
                      Window closed
                    </h1>
                    <p className="mx-auto mt-5 max-w-md text-base leading-7 text-[#333333]">
                      The display lost signal and the window was taken offline. Turn it back on to render the site again.
                    </p>
                    <button
                      type="button"
                      onClick={handleReopen}
                      className="pixel-button mt-8 bg-[linear-gradient(180deg,#7f80ff_0%,#6d59ff_52%,#f5a9db_100%)] px-5 py-3 font-[var(--font-display)] text-[10px] uppercase tracking-[0.16em] text-black"
                    >
                      Display again
                    </button>
                  </div>
                </MotionDiv>
              ) : null}
            </AnimatePresence>
          </MotionDiv>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
