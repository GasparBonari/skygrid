import { motion } from 'motion/react'
import { tickerItems } from '../data/siteContent'

const MotionDiv = motion.div

export default function TickerStrip({ tapeShift }) {
  return (
    <section className="pixel-window overflow-hidden border-4 border-black bg-[#111111] text-white">
      <MotionDiv className="overflow-hidden px-4 py-3" style={{ x: tapeShift }}>
        <div className="marquee-track">
          {[...tickerItems, ...tickerItems].map((item, index) => (
            <span key={`${item}-${index}`} className="mr-6 inline-flex items-center gap-4 font-[var(--font-display)] text-[11px] uppercase tracking-[0.18em]">
              <span>+</span>
              <span>{item}</span>
            </span>
          ))}
        </div>
      </MotionDiv>
    </section>
  )
}
