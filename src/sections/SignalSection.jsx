import { motion } from 'motion/react'
import SectionHeading from '../components/SectionHeading'
import SignalDroneArena from '../components/SignalDroneArena'
import { features } from '../data/siteContent'

const MotionDiv = motion.div
const MotionArticle = motion.article
const revealEase = [0.22, 1, 0.36, 1]

export default function SignalSection({ reduceMotion }) {
  const staggerTransition = reduceMotion
    ? { duration: 0 }
    : { staggerChildren: 0.08, delayChildren: 0.08 }

  const featureRackVariants = {
    hidden: {},
    visible: {
      transition: staggerTransition,
    },
  }

  const featureCardVariants = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 26,
      scale: reduceMotion ? 1 : 0.94,
      filter: reduceMotion ? 'blur(0px)' : 'blur(6px)',
    },
    visible: (index) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      filter: 'blur(0px)',
      transition: reduceMotion
        ? { duration: 0 }
        : {
            duration: 0.55,
            delay: index * 0.03,
            ease: revealEase,
          },
    }),
  }

  const displayCardVariants = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 22,
      scale: reduceMotion ? 1 : 0.97,
    },
    visible: (index) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: reduceMotion
        ? { duration: 0 }
        : {
            duration: 0.5,
            delay: 0.1 + index * 0.08,
            ease: revealEase,
          },
    }),
  }

  return (
    <section
      id="signal"
      className="pixel-window overflow-hidden border-4 border-black bg-[linear-gradient(180deg,rgba(235,233,255,0.95)_0%,rgba(255,255,255,0.95)_100%)] px-5 py-8 sm:px-6 sm:py-10 lg:px-10"
    >
      <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <MotionDiv
          initial={{ opacity: 0, x: reduceMotion ? 0 : -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionHeading
            eyebrow="Coverage board"
            title="Inspection programs built for roofs, facades, solar fields, and repeat visits"
            copy="Instead of selling one generic drone package, the board breaks coverage into clear job types so teams can choose what matters fast."
          />

          <MotionDiv
            className="signal-rack mt-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={featureRackVariants}
          >
            <div className="signal-rack__sweep" aria-hidden="true" />
            <div className="signal-rack__grid" aria-hidden="true" />

            <div className="signal-rack__header">
              <div>
                <p className="font-[var(--font-display)] text-[10px] uppercase tracking-[0.22em] text-[#6d59ff]">
                  Coverage rack
                </p>
                <p className="mt-2 text-xs font-bold uppercase tracking-[0.18em] text-[#111111]">
                  Signal channel live
                </p>
              </div>
              <div className="signal-rack__meter" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
              </div>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {features.map((feature, index) => (
                <MotionArticle
                  key={feature.title}
                  className="signal-feature-card pixel-panel pixel-cut border-4 border-black p-5"
                  custom={index}
                  variants={featureCardVariants}
                  whileHover={reduceMotion ? undefined : { y: -6, rotate: index % 2 === 0 ? -1 : 1 }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="inline-flex border-2 border-black bg-[#f4f1eb] px-2 py-1 font-[var(--font-display)] text-[10px] uppercase tracking-[0.18em] text-[#6d59ff]">
                      {feature.badge}
                    </div>
                    <div className="signal-card-dots" aria-hidden="true">
                      <span />
                      <span />
                      <span />
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-3" aria-hidden="true">
                    <span className="signal-feature-card__index">{String(index + 1).padStart(2, '0')}</span>
                    <span className="h-[2px] flex-1 bg-black/10" />
                  </div>

                  <h3 className="mt-4 text-lg font-black uppercase tracking-[-0.04em]">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#3d3d3d]">{feature.copy}</p>
                </MotionArticle>
              ))}
            </div>
          </MotionDiv>
        </MotionDiv>

        <MotionDiv
          className="relative flex flex-col"
          initial={{ opacity: 0, x: reduceMotion ? 0 : 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.7, ease: revealEase, delay: 0.05 }}
        >
          <MotionDiv
            className="signal-display pixel-panel relative overflow-hidden border-4 border-black bg-[#111111] p-6 text-white"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={featureRackVariants}
          >
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(109,89,255,0.85)_0%,rgba(17,17,17,0.88)_55%,rgba(255,168,219,0.6)_100%)]" />
            <div className="signal-display__grid" aria-hidden="true" />
            <div className="signal-display__sweep" aria-hidden="true" />
            <div className="scanlines absolute inset-0 opacity-30" />
            <div className="relative">
              <div className="grid gap-4">
                <MotionArticle
                  className="signal-display-card pixel-panel border-4 border-black bg-white p-4 text-[#111111]"
                  custom={0}
                  variants={displayCardVariants}
                  whileHover={reduceMotion ? undefined : { y: -4 }}
                >
                  <p className="font-[var(--font-display)] text-[10px] uppercase tracking-[0.18em] text-[#6d59ff]">
                    Mission brief
                  </p>
                  <h3 className="mt-3 text-2xl font-black uppercase leading-none tracking-[-0.06em]">
                    Capture the roof before the next storm cycle
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-[#3d3d3d]">
                    The dispatch board combines site notes, asset priorities, and flight windows so the pilot arrives with a route instead of improvising on site.
                  </p>
                </MotionArticle>

                <div className="grid gap-4 sm:grid-cols-2">
                  <MotionArticle
                    className="signal-mini-card pixel-panel pixel-cut border-4 border-black bg-[#ffe56f] p-4 text-[#111111]"
                    custom={1}
                    variants={displayCardVariants}
                    whileHover={reduceMotion ? undefined : { y: -4, rotate: -1 }}
                  >
                    <p className="font-[var(--font-display)] text-[10px] uppercase tracking-[0.18em]">Asset tags</p>
                    <ul className="mt-4 space-y-3 text-sm font-semibold uppercase">
                      <li>Roof decks</li>
                      <li>Solar strings</li>
                      <li>Facades</li>
                    </ul>
                  </MotionArticle>
                  <MotionArticle
                    className="signal-mini-card pixel-panel pixel-cut border-4 border-black bg-white p-4 text-[#111111]"
                    custom={2}
                    variants={displayCardVariants}
                    whileHover={reduceMotion ? undefined : { y: -4, rotate: 1 }}
                  >
                    <p className="font-[var(--font-display)] text-[10px] uppercase tracking-[0.18em] text-[#6d59ff]">Delivery loop</p>
                    <p className="mt-4 text-sm leading-7 text-[#3d3d3d]">
                      Imagery, annotations, and thermal overlays are packaged into one report the same team can review, share, and compare later.
                    </p>
                  </MotionArticle>
                </div>
              </div>
            </div>
          </MotionDiv>

          <SignalDroneArena reduceMotion={reduceMotion} />
        </MotionDiv>
      </div>
    </section>
  )
}
