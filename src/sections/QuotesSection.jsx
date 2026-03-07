import { motion } from 'motion/react'
import { quotes } from '../data/siteContent'

const MotionArticle = motion.article
const MotionDiv = motion.div

export default function QuotesSection({ reduceMotion }) {
  return (
    <section className="grid gap-6 lg:grid-cols-[0.82fr_1.18fr]">
      <MotionArticle
        className="pixel-window overflow-hidden border-4 border-black bg-[#111111] text-white"
        initial={{ opacity: 0, y: reduceMotion ? 0 : 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={reduceMotion ? { duration: 0 } : { duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="bg-[linear-gradient(135deg,#6d59ff_0%,#ffb9e2_100%)] p-6">
          <div className="pixel-panel mx-auto aspect-[3/4] w-full max-w-[14rem] border-4 border-black bg-[linear-gradient(180deg,#f4f1eb_0%,#d7cfff_100%)] p-4 text-[#111111]">
            <div className="h-full border-4 border-black bg-[linear-gradient(180deg,#111111_0%,#313131_100%)] p-3">
              <div className="flex h-full flex-col justify-end border-4 border-black bg-[linear-gradient(180deg,#f1b6c9_0%,#f8d8a8_100%)] p-3">
                <p className="font-[var(--font-display)] text-[10px] uppercase tracking-[0.14em]">Jordan Hughes</p>
                <p className="mt-2 text-xs font-semibold uppercase">Founder / Untitled Co</p>
              </div>
            </div>
          </div>
        </div>
      </MotionArticle>

      <MotionArticle
        className="pixel-window relative overflow-hidden border-4 border-black bg-[linear-gradient(135deg,#4777ff_0%,#6d59ff_50%,#9ec6ff_100%)] p-8 text-white"
        initial={{ opacity: 0, y: reduceMotion ? 0 : 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={reduceMotion ? { duration: 0 } : { duration: 0.68, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
      >
        <div className="scanlines absolute inset-0 opacity-25" />
        <div className="relative">
          <p className="font-[var(--font-display)] text-[10px] uppercase tracking-[0.2em] text-white/90">
            They said, then shipped
          </p>
          <blockquote className="mt-8 max-w-3xl text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.06em]">
            Writing good copy is hard, even when it is placeholder text. A strong visual system makes the message land faster.
          </blockquote>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {quotes.map((quote, index) => (
              <MotionDiv
                key={quote.name}
                className="pixel-panel pixel-cut border-4 border-black bg-white p-4 text-[#111111]"
                initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={reduceMotion ? { duration: 0 } : { duration: 0.45, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="text-sm leading-7 text-[#3d3d3d]">"{quote.quote}"</p>
                <p className="mt-4 font-[var(--font-display)] text-[10px] uppercase tracking-[0.16em] text-[#6d59ff]">
                  {quote.name}
                </p>
                <p className="mt-2 text-xs font-semibold uppercase text-[#4b4b4b]">{quote.role}</p>
              </MotionDiv>
            ))}
          </div>
        </div>
      </MotionArticle>
    </section>
  )
}
