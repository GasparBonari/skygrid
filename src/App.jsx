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
const BASE_ADDRESS = 'pixel-control://launch-sequence'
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
    closed: false,
    maximized: false,
    minimized: false,
  })
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 22, mass: 0.2 })
  const heroY = useTransform(progress, [0, 1], reduceMotion ? [0, 0] : [0, 180])
  const heroRotate = useTransform(progress, [0, 1], reduceMotion ? [0, 0] : [0, 12])
  const tapeShift = useTransform(progress, [0, 1], reduceMotion ? [0, 0] : [0, -180])
  const shellWidthClass = windowState.maximized ? 'w-[min(96vw,1380px)]' : 'w-[min(92vw,1180px)]'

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

    let frameId = 0
    let attempts = 0
    const maxAttempts = 45

    const syncScrollPosition = () => {
      if (routeState.section === '#home') {
        window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
        return
      }

      const target = document.querySelector(routeState.section)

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
  }, [reduceMotion, routeState.mode, routeState.section])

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
    if (typeof window !== 'undefined') {
      window.close()
    }

    setWindowState({
      closed: true,
      maximized: false,
      minimized: false,
    })
  }

  const handleReopen = () => {
    setWindowState({
      closed: false,
      maximized: false,
      minimized: false,
    })
  }

  if (windowState.closed) {
    return (
      <div className="min-h-screen overflow-x-hidden px-4 py-10 text-[#111111] sm:px-6">
        <div className="retro-vignette pointer-events-none fixed inset-0" />
        <div className="mx-auto grid min-h-[calc(100vh-5rem)] w-full max-w-xl place-items-center">
          <div className="pixel-window pixel-cut relative w-full overflow-hidden border-4 border-black bg-[rgba(255,255,255,0.94)] p-8 text-center">
            <p className="font-[var(--font-display)] text-[10px] uppercase tracking-[0.18em] text-[#6d59ff]">
              Browser state
            </p>
            <h1 className="mt-5 text-[clamp(2rem,6vw,3.75rem)] font-black uppercase leading-[0.92] tracking-[-0.08em]">
              Window closed
            </h1>
            <p className="mx-auto mt-5 max-w-md text-base leading-7 text-[#333333]">
              Your browser will block script-driven tab closing in most cases, so this page falls back to a closed
              window state instead.
            </p>
            <button
              type="button"
              onClick={handleReopen}
              className="pixel-button mt-8 bg-[linear-gradient(180deg,#7f80ff_0%,#6d59ff_52%,#f5a9db_100%)] px-5 py-3 font-[var(--font-display)] text-[10px] uppercase tracking-[0.16em] text-white"
            >
              Reopen window
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen overflow-x-hidden text-[#111111]">
      <div className="retro-vignette pointer-events-none fixed inset-0" />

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
              <main className={`mx-auto flex ${shellWidthClass} flex-col gap-8 pb-16 pt-6 transition-[width] duration-300`}>
                <HeroSection reduceMotion={reduceMotion} heroY={heroY} heroRotate={heroRotate} onNavigate={handleNavigate} />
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
              <main className={`mx-auto flex ${shellWidthClass} flex-col gap-8 pb-16 pt-6 transition-[width] duration-300`}>
                <NotFoundSection attemptedAddress={routeState.attemptedAddress} onNavigate={handleNavigate} reduceMotion={reduceMotion} />
              </main>
            </MotionDiv>
          )}
        </AnimatePresence>
      ) : null}
    </div>
  )
}
