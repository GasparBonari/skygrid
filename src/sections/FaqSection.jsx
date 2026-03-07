import { AnimatePresence, motion } from 'motion/react'
import SectionHeading from '../components/SectionHeading'
import { faqs } from '../data/siteContent'

const MotionDiv = motion.div

export default function FaqSection({ openFaq, setOpenFaq, reduceMotion }) {
  return (
    <section className="pixel-window overflow-hidden border-4 border-black bg-[rgba(255,255,255,0.94)] px-6 py-10 lg:px-10">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions before launch"
          copy="The accordion keeps the lower part of the page interactive. It also breaks up the visual rhythm before the final footer CTA."
        />

        <div>
          {faqs.map((item, index) => {
            const isOpen = openFaq === index

            return (
              <div key={item.question} className="border-b-2 border-black/10 py-2">
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-6 px-0 py-4 text-left"
                  onClick={() => setOpenFaq(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                >
                  <span className="text-lg font-black uppercase tracking-[-0.04em]">{item.question}</span>
                  <span className="font-[var(--font-display)] text-sm">{isOpen ? '-' : '+'}</span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <MotionDiv
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={reduceMotion ? { duration: 0 } : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 pr-8 text-sm leading-7 text-[#3d3d3d]">{item.answer}</p>
                    </MotionDiv>
                  ) : null}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
