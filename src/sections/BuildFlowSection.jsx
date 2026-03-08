import { Fragment } from 'react'
import { motion } from 'motion/react'
import SectionHeading from '../components/SectionHeading'
import { steps } from '../data/siteContent'

const MotionArticle = motion.article
const MotionDiv = motion.div
const revealEase = [0.22, 1, 0.36, 1]
const stepLabels = ['Foundation', 'Composition', 'Interaction']

export default function BuildFlowSection({ reduceMotion }) {
  const hasStepLinks = steps.length > 1

  return (
    <section
      id="stack"
      className="build-flow-shell pixel-window pixel-cut overflow-hidden border-4 border-black px-6 py-10 lg:px-10"
    >
      <MotionDiv
        initial={{ opacity: 0, x: reduceMotion ? 0 : -24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={reduceMotion ? { duration: 0 } : { duration: 0.55, ease: revealEase }}
      >
        <SectionHeading
          eyebrow="Build flow"
          title="A one-page layout that reads like a playable interface"
          copy="The reference leans on scrolling story beats, clipped panels, and nostalgic micro-details. This build mirrors that structure, but keeps it clean enough to ship."
        />
      </MotionDiv>

      <div className="build-flow-board">
        <div className="build-flow-board__header">
          <div>
            <p className="font-[var(--font-display)] text-[10px] uppercase tracking-[0.22em] text-[#6d59ff]">
              Workflow map
            </p>
            <p className="mt-2 text-xs font-bold uppercase tracking-[0.18em] text-[#111111]">
              One connected route
            </p>
          </div>
          <div className="build-flow-board__status" aria-hidden="true">
            <span>03 stages</span>
            <span>linked</span>
          </div>
        </div>

        <div className="build-flow-board__grid">
          {steps.map((step, index) => (
            <Fragment key={step.title}>
              <MotionArticle
                className={`build-flow-card build-flow-card--${index + 1} pixel-panel pixel-cut relative border-4 border-black p-5`}
                initial={{ opacity: 0, y: reduceMotion ? 0 : 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={reduceMotion ? { duration: 0 } : { duration: 0.55, delay: index * 0.09, ease: revealEase }}
                whileHover={reduceMotion ? undefined : { y: -6 }}
              >
                <div className="build-flow-card__top">
                  <div className="build-flow-card__badge">{step.number}</div>
                  <div className="build-flow-card__meta">
                    <p className="build-flow-card__label">{stepLabels[index]}</p>
                    <div className="build-flow-card__dots" aria-hidden="true">
                      <span />
                      <span />
                      <span />
                    </div>
                  </div>
                </div>

                <h3 className="text-xl font-black uppercase tracking-[-0.04em]">{step.title}</h3>
                <p className="mt-4 text-sm leading-7 text-[#3d3d3d]">{step.copy}</p>

                <div className="build-flow-card__footer">
                  <span className="build-flow-card__footer-label">Stage {step.number}</span>
                  <span className="build-flow-card__footer-line" aria-hidden="true" />
                </div>
              </MotionArticle>

              {hasStepLinks && index < steps.length - 1 ? (
                <MotionDiv
                  className="build-flow-link"
                  aria-hidden="true"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={reduceMotion ? { duration: 0 } : { duration: 0.3, delay: index * 0.09 + 0.12 }}
                >
                  <span className="build-flow-link__line" />
                  <span className="build-flow-link__arrow" />
                </MotionDiv>
              ) : null}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  )
}
