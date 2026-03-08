import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import SectionHeading from '../components/SectionHeading'
import { plans } from '../data/siteContent'

const MotionArticle = motion.article
const MotionButton = motion.button
const MotionDiv = motion.div

const billingOptions = [
  { id: 'monthly', label: 'Monthly' },
  { id: 'annual', label: 'Annual' },
]

const planAccentStyles = [
  {
    ticketClassName: 'bg-[#ffe56f] text-[#111111]',
    markerClassName: 'bg-[#111111]',
  },
  {
    ticketClassName: 'bg-[#d9d0ff] text-[#111111]',
    markerClassName: 'bg-[#6d59ff]',
  },
  {
    ticketClassName: 'bg-[#ffb9e2] text-[#111111]',
    markerClassName: 'bg-[#111111]',
  },
]

export default function PricingSection({ reduceMotion, onNavigate }) {
  const [billingCycle, setBillingCycle] = useState('monthly')

  return (
    <section
      id="pricing"
      className="pixel-window pixel-cut overflow-hidden border-4 border-black bg-[rgba(255,255,255,0.94)] px-5 py-8 sm:px-6 sm:py-10 lg:px-10"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow="Plans"
          title="Subscription tiers for one site, a growing portfolio, or a full regional operation"
          copy="Billing still toggles the same way, but the plans now describe inspection coverage, reporting depth, and scheduling priority."
        />

        <div className="pixel-panel inline-flex w-full gap-2 border-4 border-black bg-white p-2 sm:w-auto">
          {billingOptions.map((option) => {
            const isActive = option.id === billingCycle

            return (
              <MotionButton
                key={option.id}
                type="button"
                className={`pixel-button flex-1 px-4 py-2 font-[var(--font-display)] text-[10px] uppercase tracking-[0.16em] cursor-pointer sm:flex-none ${
                  isActive ? 'bg-[#111111] text-[#f4f1eb]' : 'bg-white text-[#111111]'
                }`}
                onClick={() => setBillingCycle(option.id)}
                whileHover={reduceMotion ? undefined : { y: -1 }}
                whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                aria-pressed={isActive}
              >
                {option.label}
              </MotionButton>
            )
          })}
        </div>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {plans.map((plan, index) => {
          const accent = planAccentStyles[index % planAccentStyles.length]
          const price = billingCycle === 'monthly' ? plan.monthlyPrice : plan.annualPrice

          return (
            <MotionArticle
              key={plan.name}
              className="group pixel-panel pixel-cut relative overflow-hidden border-4 border-black bg-white p-5 text-[#111111] sm:p-6"
              initial={{ opacity: 0, y: reduceMotion ? 0 : 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={reduceMotion ? undefined : { y: -10, scale: 1.01 }}
              whileTap={reduceMotion ? undefined : { scale: 0.995 }}
            >
              <div className="absolute inset-0 bg-[linear-gradient(180deg,#111111_0%,#30115f_42%,#7d00ff_100%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.24),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(158,198,255,0.22),transparent_26%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

              <div className="relative z-10 flex h-full flex-col">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div
                      className={`inline-flex border-2 border-black px-3 py-2 font-[var(--font-display)] text-[10px] uppercase tracking-[0.16em] transition-colors duration-300 group-hover:border-white ${accent.ticketClassName}`}
                    >
                      {plan.modeLabel}
                    </div>
                    <p className="mt-5 font-[var(--font-display)] text-[10px] uppercase tracking-[0.18em] transition-colors duration-300 group-hover:text-white/82">
                      {plan.name}
                    </p>
                  </div>
                  {plan.featured ? (
                    <MotionDiv
                      className="border-2 border-black px-3 py-2 font-[var(--font-display)] text-[10px] uppercase tracking-[0.16em] transition-colors duration-300 group-hover:border-white/70 group-hover:bg-white/10 group-hover:text-white"
                      whileHover={reduceMotion ? undefined : { rotate: -3, y: -2 }}
                    >
                      Popular
                    </MotionDiv>
                  ) : null}
                </div>

                <AnimatePresence initial={false} mode="wait">
                  <MotionDiv
                    key={`${plan.name}-${billingCycle}`}
                    className="mt-6"
                    initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -14 }}
                    transition={reduceMotion ? { duration: 0 } : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="flex items-end gap-3">
                      <p className="text-4xl font-black tracking-[-0.08em] transition-colors duration-300 group-hover:text-white sm:text-5xl">{price}</p>
                      <p className="pb-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#4b4b4b] transition-colors duration-300 group-hover:text-white/74">
                        {plan.priceSuffix}
                      </p>
                    </div>
                    <p className="mt-3 font-[var(--font-display)] text-[10px] uppercase tracking-[0.16em] text-[#6d59ff] transition-colors duration-300 group-hover:text-[#ffe56f]">
                      {billingCycle === 'annual' ? plan.annualSavings : 'Switch to annual to save'}
                    </p>
                  </MotionDiv>
                </AnimatePresence>

                <p className="mt-6 text-sm leading-7 text-[#3d3d3d] transition-colors duration-300 group-hover:text-white/84">{plan.copy}</p>

                <div className="mt-8 h-px bg-black/10 transition-colors duration-300 group-hover:bg-white/28" />

                <ul className="mt-8 space-y-3 text-sm font-semibold uppercase text-[#111111] transition-colors duration-300 group-hover:text-white">
                  {plan.features.map((feature, featureIndex) => (
                    <li
                      key={feature}
                      className="flex items-center gap-3 transition-transform duration-300 group-hover:translate-x-2"
                      style={{ transitionDelay: `${featureIndex * 45}ms` }}
                    >
                      <span
                        className={`h-2.5 w-2.5 border-2 border-black transition-colors duration-300 group-hover:border-white group-hover:bg-white ${accent.markerClassName}`}
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-8">
                  <a
                    href="#home"
                    className="pixel-button inline-flex w-full justify-center bg-[#111111] px-4 py-3 font-[var(--font-display)] text-[10px] uppercase tracking-[0.16em] transition-colors duration-300 group-hover:bg-white"
                    onClick={(event) => {
                      event.preventDefault()
                      onNavigate('#home')
                    }}
                  >
                    <span className="text-[#f4f1eb] transition-colors duration-300 group-hover:text-[#111111]">{plan.cta}</span>
                  </a>
                </div>
              </div>
            </MotionArticle>
          )
        })}
      </div>
    </section>
  )
}
