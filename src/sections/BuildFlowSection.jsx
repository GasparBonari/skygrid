import { motion } from 'motion/react'
import SectionHeading from '../components/SectionHeading'
import { steps } from '../data/siteContent'

const MotionArticle = motion.article

export default function BuildFlowSection({ reduceMotion }) {
  return (
    <section
      id="stack"
      className="pixel-window pixel-cut overflow-hidden border-4 border-black bg-[rgba(255,255,255,0.92)] px-6 py-10 lg:px-10"
    >
      <SectionHeading
        eyebrow="Build flow"
        title="A one-page layout that reads like a playable interface"
        copy="The reference leans on scrolling story beats, clipped panels, and nostalgic micro-details. This build mirrors that structure, but keeps it clean enough to ship."
      />

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {steps.map((step, index) => (
          <MotionArticle
            key={step.title}
            className="pixel-panel pixel-cut relative border-4 border-black bg-white p-5"
            initial={{ opacity: 0, y: reduceMotion ? 0 : 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.55, delay: index * 0.09, ease: [0.22, 1, 0.36, 1] }}
            whileHover={reduceMotion ? undefined : { y: -6 }}
          >
            <div className="mb-5 inline-flex border-4 border-black bg-[#111111] px-3 py-2 font-[var(--font-display)] text-lg text-white">
              {step.number}
            </div>
            <h3 className="text-xl font-black uppercase tracking-[-0.04em]">{step.title}</h3>
            <p className="mt-4 text-sm leading-7 text-[#3d3d3d]">{step.copy}</p>
          </MotionArticle>
        ))}
      </div>
    </section>
  )
}
