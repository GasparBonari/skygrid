import { Fragment, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { navItems } from '../data/siteContent'

const MotionDiv = motion.div
const MotionButton = motion.button
const headerLogo = '/icon.png'

function HeaderNavigation({ reduceMotion, onNavigate }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') {
      return undefined
    }

    const syncMenuState = () => {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false)
      }
    }

    window.addEventListener('resize', syncMenuState)
    return () => window.removeEventListener('resize', syncMenuState)
  }, [])

  const handleNavigateTo = (href) => {
    setIsMobileMenuOpen(false)
    onNavigate(href)
  }

  return (
    <div className="px-4 py-3 sm:px-6">
      <div className="flex items-center justify-between gap-4 md:grid md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:items-center">
        <a
          href="#home"
          className="flex items-center gap-3 md:justify-self-start"
          onClick={(event) => {
            event.preventDefault()
            handleNavigateTo('#home')
          }}
        >
          <img
            src={headerLogo}
            alt="logo"
            aria-hidden="true"
            className="h-10 w-10 object-contain sm:h-12 sm:w-12"
          />
        </a>

        <nav className="hidden items-center gap-6 text-sm font-medium md:flex md:justify-self-center">
          {navItems.map((item, index) => (
            <Fragment key={item.label}>
              {index > 0 ? <span className="font-[var(--font-display)] text-[8px] text-[#6d59ff]">+</span> : null}
              <a
                href={item.href}
                className="transition-transform duration-200 hover:-translate-y-0.5"
                onClick={(event) => {
                  event.preventDefault()
                  handleNavigateTo(item.href)
                }}
              >
                {item.label}
              </a>
            </Fragment>
          ))}
        </nav>

        <a
          href="#pricing"
          className="header-survey-link pixel-button bg-[linear-gradient(180deg,#7f80ff_0%,#6d59ff_52%,#f5a9db_100%)] px-4 py-2 font-[var(--font-display)] text-[10px] uppercase tracking-[0.14em] text-white md:justify-self-end"
          onClick={(event) => {
            event.preventDefault()
            handleNavigateTo('#pricing')
          }}
        >
          Book Survey
        </a>

        <MotionButton
          type="button"
          className={`pixel-panel flex items-center gap-2 border-4 border-black px-2.5 py-1.5 font-[var(--font-display)] text-[9px] uppercase tracking-[0.14em] focus-visible:outline-3 focus-visible:outline-[#6d59ff] focus-visible:outline-offset-4 sm:gap-3 sm:px-3 sm:py-2 sm:text-[10px] sm:tracking-[0.16em] md:hidden ${
            isMobileMenuOpen ? 'bg-[#111111] text-white' : 'bg-white text-[#111111]'
          }`}
          onClick={() => setIsMobileMenuOpen((current) => !current)}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-nav-panel"
          whileTap={reduceMotion ? undefined : { scale: 0.98 }}
        >
          <span className="relative flex h-3.5 w-3.5 flex-col items-center justify-center sm:h-4 sm:w-4" aria-hidden="true">
            <span className={`absolute h-[2px] w-3.5 bg-current transition-transform duration-200 sm:w-4 ${isMobileMenuOpen ? 'rotate-45' : '-translate-y-1'}`} />
            <span className={`absolute h-[2px] w-3.5 bg-current transition-opacity duration-200 sm:w-4 ${isMobileMenuOpen ? 'opacity-0' : 'opacity-100'}`} />
            <span className={`absolute h-[2px] w-3.5 bg-current transition-transform duration-200 sm:w-4 ${isMobileMenuOpen ? '-rotate-45' : 'translate-y-1'}`} />
          </span>
          {isMobileMenuOpen ? 'Close' : 'Menu'}
        </MotionButton>
      </div>

      <AnimatePresence initial={false}>
        {isMobileMenuOpen ? (
          <MotionDiv
            id="mobile-nav-panel"
            className="pixel-panel mt-4 overflow-hidden border-4 border-black bg-[#111111] text-white md:hidden"
            initial={reduceMotion ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between gap-3 border-b-4 border-black bg-[linear-gradient(90deg,#d9d0ff_0%,#ffb9e2_100%)] px-4 py-3 text-[#111111]">
              <div>
                <p className="font-[var(--font-display)] text-[10px] uppercase tracking-[0.18em] text-[#6d59ff]">
                  Mission routes
                </p>
                <p className="mt-2 text-xs font-semibold uppercase">Jump to any section</p>
              </div>
              <div className="border-2 border-black bg-white px-2 py-1 font-[var(--font-display)] text-[10px] uppercase tracking-[0.16em]">
                {String(navItems.length).padStart(2, '0')}
              </div>
            </div>

            <div className="grid gap-2.5 p-3 sm:gap-3 sm:p-4">
              {navItems.map((item, index) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="flex items-center justify-between gap-3 border-4 border-black bg-white px-3 py-2.5 text-black transition-transform duration-200 hover:-translate-y-0.5 sm:gap-4 sm:px-4 sm:py-3"
                  onClick={(event) => {
                    event.preventDefault()
                    handleNavigateTo(item.href)
                  }}
                >
                  <div>
                    <p className="font-[var(--font-display)] text-[10px] uppercase tracking-[0.18em] text-[#6d59ff]">
                      {String(index + 1).padStart(2, '0')}
                    </p>
                    <p className="mt-1.5 text-base font-black uppercase tracking-[-0.04em] text-black sm:mt-2 sm:text-lg">{item.label}</p>
                  </div>
                  <span className="font-[var(--font-display)] text-[10px] uppercase tracking-[0.18em] text-black sm:text-xs">
                    Open
                  </span>
                </a>
              ))}

              <a
                href="#pricing"
                className="pixel-button mt-1 w-full justify-center bg-[linear-gradient(180deg,#7f80ff_0%,#6d59ff_52%,#f5a9db_100%)] px-3 py-2.5 font-[var(--font-display)] text-[9px] uppercase tracking-[0.16em] text-white sm:px-4 sm:py-3 sm:text-[10px]"
                onClick={(event) => {
                  event.preventDefault()
                  handleNavigateTo('#pricing')
                }}
              >
                Book Survey
              </a>
            </div>
          </MotionDiv>
        ) : null}
      </AnimatePresence>
    </div>
  )
}

export default function SiteHeader({
  reduceMotion,
  shellWidthClass,
  addressValue,
  addressState,
  onAddressChange,
  onAddressSubmit,
  onNavigate,
  isMaximized,
  isMinimized,
  onToggleMinimize,
  onToggleMaximize,
  onClose,
}) {
  return (
    <header className={`sticky ${isMaximized ? 'top-2' : 'top-4'} z-40 mx-auto ${shellWidthClass} transition-all duration-300`}>
      <MotionDiv
        className="pixel-window overflow-hidden border-4 border-black bg-[rgba(255,255,255,0.88)] backdrop-blur-sm"
        initial={{ opacity: 0, y: reduceMotion ? 0 : -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={reduceMotion ? { duration: 0 } : { duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="flex flex-col gap-3 border-b-4 border-black bg-[#ece7ff] px-3 py-3 sm:flex-row sm:items-center sm:px-4">
          <form
            className="address-bar order-2 flex min-w-0 flex-1 items-center gap-3 overflow-hidden border-2 border-black bg-white px-3 py-2 text-[10px] font-medium uppercase tracking-[0.18em] text-[#4b4b4b] sm:order-1"
            onSubmit={onAddressSubmit}
          >
            <span className="font-[var(--font-display)] text-[9px] text-[#6d59ff]">https://</span>
            <input
              aria-label="Browser address"
              className="address-bar__input min-w-0 flex-1 bg-transparent text-[10px] font-medium uppercase tracking-[0.18em] text-[#4b4b4b]"
              type="text"
              spellCheck="false"
              autoComplete="off"
              value={addressValue}
              onChange={(event) => onAddressChange(event.target.value)}
            />
            <button type="submit" className={`address-status cursor-pointer ${addressState === '404' ? 'address-status--error' : 'address-status--live'}`}>
              {addressState === '404' ? '404' : 'GO'}
            </button>
          </form>
          <div className="order-1 flex items-center justify-end gap-1.5 sm:order-2 sm:ml-auto">
            <button
              type="button"
              aria-label={isMinimized ? 'Restore window' : 'Minimize window'}
              aria-pressed={isMinimized}
              onClick={onToggleMinimize}
              className="window-control window-control--minimize cursor-pointer"
            >
              _
            </button>
            <button
              type="button"
              aria-label={isMaximized ? 'Restore window size' : 'Maximize window'}
              aria-pressed={isMaximized}
              onClick={onToggleMaximize}
              className="window-control window-control--maximize cursor-pointer"
            >
              O
            </button>
            <button type="button" aria-label="Close window" onClick={onClose} className="window-control window-control--close cursor-pointer">
              X
            </button>
          </div>
        </div>

        {!isMinimized ? (
          <HeaderNavigation reduceMotion={reduceMotion} onNavigate={onNavigate} />
        ) : null}
      </MotionDiv>
    </header>
  )
}
