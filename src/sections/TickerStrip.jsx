import { motion } from 'motion/react'
import { tickerItems } from '../data/siteContent'

const MotionDiv = motion.div
const repeatedGroups = Array.from({ length: 3 })

export default function TickerStrip({ tapeShift }) {
  return (
    <section className="pixel-window overflow-hidden border-4 border-black bg-[#111111] text-white">
      <MotionDiv className="overflow-hidden px-4 py-3" style={{ x: tapeShift }}>
        <div className="marquee-track">
          {repeatedGroups.map((_, groupIndex) => (
            <div key={groupIndex} className="marquee-group" aria-hidden={groupIndex > 0}>
              {tickerItems.map((item) => (
                <span key={`${groupIndex}-${item}`} className="ticker-item">
                  <span>+</span>
                  <span>{item}</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </MotionDiv>
    </section>
  )
}
