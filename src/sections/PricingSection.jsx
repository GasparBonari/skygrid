import { motion } from 'motion/react'
import SectionHeading from '../components/SectionHeading'
import { plans } from '../data/siteContent'

const MotionArticle = motion.article

export default function PricingSection({ reduceMotion, onNavigate }) {
  return (
    <section
      id="pricing"
      className="pixel-window pixel-cut overflow-hidden border-4 border-black bg-[rgba(255,255,255,0.94)] px-6 py-10 lg:px-10"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow="Start the run"
          title="Pricing cards that feel like unlockable modes"
          copy="A bold pricing row is part of the reference language. These cards keep the game motif, but the content stays clear and commercial."
        />

        <div className="pixel-panel inline-flex gap-2 border-4 border-black bg-white p-2">
          <button className="pixel-button bg-[#111111] px-4 py-2 font-[var(--font-display)] text-[10px] uppercase tracking-[0.16em] text-white">
            Monthly
          </button>
          <button className="pixel-button bg-white px-4 py-2 font-[var(--font-display)] text-[10px] uppercase tracking-[0.16em]">
            Annual
          </button>
        </div>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {plans.map((plan, index) => (
          <MotionArticle
            key={plan.name}
            className={`pixel-panel pixel-cut border-4 border-black p-6 ${
              plan.featured ? 'bg-[linear-gradient(180deg,#111111_0%,#6d59ff_100%)] text-white' : 'bg-white text-[#111111]'
            }`}
            initial={{ opacity: 0, y: reduceMotion ? 0 : 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
            whileHover={reduceMotion ? undefined : { y: -6 }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-[var(--font-display)] text-[10px] uppercase tracking-[0.18em]">
                  {plan.name}
                </p>
                <p className="mt-4 text-5xl font-black tracking-[-0.08em]">{plan.price}</p>
              </div>
              {plan.featured ? (
                <span className="border-2 border-white/70 px-3 py-2 font-[var(--font-display)] text-[10px] uppercase tracking-[0.16em]">
                  Popular
                </span>
              ) : null}
            </div>

            <p className={`mt-6 text-sm leading-7 ${plan.featured ? 'text-white/80' : 'text-[#3d3d3d]'}`}>{plan.copy}</p>

            <div className={`mt-8 h-px ${plan.featured ? 'bg-white/30' : 'bg-black/10'}`} />

            <ul className={`mt-8 space-y-3 text-sm font-semibold uppercase ${plan.featured ? 'text-white' : 'text-[#111111]'}`}>
              <li>Responsive build</li>
              <li>Motion transitions</li>
              <li>Tailwind component system</li>
            </ul>

            <a
              href="#home"
              className={`pixel-button mt-8 inline-flex px-4 py-3 font-[var(--font-display)] text-[10px] uppercase tracking-[0.16em] ${
                plan.featured ? 'bg-white text-[#111111]' : 'bg-[#111111] text-white'
              }`}
              onClick={(event) => {
                event.preventDefault()
                onNavigate('#home')
              }}
            >
              {plan.cta}
            </a>
          </MotionArticle>
        ))}
      </div>
    </section>
  )
}
