import { motion } from 'motion/react'
import { navItems } from '../data/siteContent'

const MotionDiv = motion.div

export default function SiteHeader({ reduceMotion }) {
  return (
    <header className="sticky top-4 z-40 mx-auto w-[min(92vw,1180px)]">
      <MotionDiv
        className="pixel-window overflow-hidden border-4 border-black bg-[rgba(255,255,255,0.88)] backdrop-blur-sm"
        initial={{ opacity: 0, y: reduceMotion ? 0 : -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={reduceMotion ? { duration: 0 } : { duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="flex items-center gap-2 border-b-4 border-black bg-[#ece7ff] px-4 py-2">
          <div className="browser-dots flex gap-2">
            <span className="bg-[#ff8c7d]" />
            <span className="bg-[#ffd95b]" />
            <span className="bg-[#7cffb2]" />
          </div>
          <div className="ml-2 flex min-w-0 flex-1 items-center gap-3 overflow-hidden border-2 border-black bg-white px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-[#4b4b4b]">
            <span>{'<>'}</span>
            <span className="truncate">future://pixel-retro-launch</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <a href="#home" className="font-[var(--font-display)] text-[11px] uppercase tracking-[0.22em]">
            PXL.STUDIO
          </a>

          <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
            {navItems.map((item) => (
              <a key={item.label} href={item.href} className="transition-transform duration-200 hover:-translate-y-0.5">
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="#pricing"
            className="pixel-button bg-[#111111] px-4 py-2 font-[var(--font-display)] text-[10px] uppercase tracking-[0.14em] text-white"
          >
            Start Run
          </a>
        </div>
      </MotionDiv>
    </header>
  )
}
