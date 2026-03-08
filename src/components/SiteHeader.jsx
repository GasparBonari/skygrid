import { Fragment } from 'react'
import { motion } from 'motion/react'
import headerLogo from '../../public/icon.png'
import { navItems } from '../data/siteContent'

const MotionDiv = motion.div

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
        <div className="flex flex-wrap items-center gap-3 border-b-4 border-black bg-[#ece7ff] px-3 py-3 sm:px-4">
          <form
            className="address-bar flex min-w-0 flex-1 items-center gap-3 overflow-hidden border-2 border-black bg-white px-3 py-2 text-[10px] font-medium uppercase tracking-[0.18em] text-[#4b4b4b]"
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
          <div className="ml-auto flex items-center gap-1.5">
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
          <div className="flex flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <a
              href="#home"
              className="flex items-center gap-3"
              onClick={(event) => {
                event.preventDefault()
                onNavigate('#home')
              }}
            >
              <img
                src={headerLogo}
                alt="logo"
                aria-hidden="true"
                className="h-12 w-12 object-contain"
              />
            </a>

            <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
              {navItems.map((item, index) => (
                <Fragment key={item.label}>
                  {index > 0 ? <span className="font-[var(--font-display)] text-[8px] text-[#6d59ff]">+</span> : null}
                  <a
                    href={item.href}
                    className="transition-transform duration-200 hover:-translate-y-0.5"
                    onClick={(event) => {
                      event.preventDefault()
                      onNavigate(item.href)
                    }}
                  >
                    {item.label}
                  </a>
                </Fragment>
              ))}
            </nav>

            <a
              href="#pricing"
              className="pixel-button bg-[linear-gradient(180deg,#7f80ff_0%,#6d59ff_52%,#f5a9db_100%)] px-4 py-2 font-[var(--font-display)] text-[10px] uppercase tracking-[0.14em] text-white"
              onClick={(event) => {
                event.preventDefault()
                onNavigate('#pricing')
              }}
            >
              Book Survey
            </a>
          </div>
        ) : null}
      </MotionDiv>
    </header>
  )
}
