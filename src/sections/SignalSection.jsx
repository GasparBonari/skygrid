import { motion } from 'motion/react'
import SectionHeading from '../components/SectionHeading'
import { features } from '../data/siteContent'

const MotionDiv = motion.div

export default function SignalSection({ reduceMotion }) {
  return (
    <section
      id="signal"
      className="pixel-window overflow-hidden border-4 border-black bg-[linear-gradient(180deg,rgba(235,233,255,0.95)_0%,rgba(255,255,255,0.95)_100%)] px-6 py-10 lg:px-10"
    >
      <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <MotionDiv
          initial={{ opacity: 0, x: reduceMotion ? 0 : -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionHeading
            eyebrow="Signal board"
            title="Layered content blocks with enough variation to stay surprising"
            copy="Instead of repeating the same safe card over and over, the page shifts between a dashboard panel, stacked notes, micro-feature tiles, and a quote screen."
          />

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {features.map((feature, index) => (
              <MotionDiv
                key={feature.title}
                className="pixel-panel pixel-cut border-4 border-black bg-white p-5"
                initial={{ opacity: 0, y: reduceMotion ? 0 : 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={reduceMotion ? { duration: 0 } : { duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                whileHover={reduceMotion ? undefined : { y: -4 }}
              >
                <div className="inline-flex border-2 border-black bg-[#f4f1eb] px-2 py-1 font-[var(--font-display)] text-[10px] uppercase tracking-[0.18em] text-[#6d59ff]">
                  {feature.badge}
                </div>
                <h3 className="mt-4 text-lg font-black uppercase tracking-[-0.04em]">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#3d3d3d]">{feature.copy}</p>
              </MotionDiv>
            ))}
          </div>
        </MotionDiv>

        <MotionDiv
          className="relative"
          initial={{ opacity: 0, x: reduceMotion ? 0 : 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
        >
          <div className="pixel-panel relative overflow-hidden border-4 border-black bg-[#111111] p-6 text-white">
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(109,89,255,0.85)_0%,rgba(17,17,17,0.88)_55%,rgba(255,168,219,0.6)_100%)]" />
            <div className="scanlines absolute inset-0 opacity-30" />
            <div className="relative">
              <div className="mb-5 inline-flex border-2 border-white/70 px-3 py-2 font-[var(--font-display)] text-[10px] uppercase tracking-[0.18em] text-white">
                Live scene
              </div>

              <div className="grid gap-4">
                <div className="pixel-panel border-4 border-black bg-white p-4 text-[#111111]">
                  <p className="font-[var(--font-display)] text-[10px] uppercase tracking-[0.18em] text-[#6d59ff]">
                    Prompt lab
                  </p>
                  <h3 className="mt-3 text-2xl font-black uppercase leading-none tracking-[-0.06em]">
                    Design the hero like a game launch screen
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-[#3d3d3d]">
                    Mix thick borders, neon shadows, clipped corners, and one oversized illustration to establish the visual rules early.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="pixel-panel pixel-cut border-4 border-black bg-[#ffe56f] p-4 text-[#111111]">
                    <p className="font-[var(--font-display)] text-[10px] uppercase tracking-[0.18em]">Scene tags</p>
                    <ul className="mt-4 space-y-3 text-sm font-semibold uppercase">
                      <li>Grid paper</li>
                      <li>Pixel shadows</li>
                      <li>Desktop chrome</li>
                    </ul>
                  </div>
                  <div className="pixel-panel pixel-cut border-4 border-black bg-white p-4 text-[#111111]">
                    <p className="font-[var(--font-display)] text-[10px] uppercase tracking-[0.18em] text-[#6d59ff]">Motion loop</p>
                    <p className="mt-4 text-sm leading-7 text-[#3d3d3d]">
                      Use reveal transitions, a slow marquee, and tiny floating stickers instead of overwhelming constant motion.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="pointer-events-none absolute -bottom-5 right-5 hidden border-4 border-black bg-white px-3 py-2 font-[var(--font-display)] text-[10px] uppercase tracking-[0.18em] lg:block">
            Save State
          </div>
        </MotionDiv>
      </div>
    </section>
  )
}
