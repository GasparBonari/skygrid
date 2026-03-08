import { AnimatePresence, motion } from 'motion/react'
import SectionHeading from '../components/SectionHeading'
import { faqs } from '../data/siteContent'

const MotionDiv = motion.div
const MotionArticle = motion.article
const MotionButton = motion.button
const revealEase = [0.22, 1, 0.36, 1]

export default function FaqSection({ openFaq, setOpenFaq, reduceMotion }) {
  const stackVariants = {
    hidden: {},
    visible: {
      transition: reduceMotion ? { duration: 0 } : { staggerChildren: 0.08, delayChildren: 0.06 },
    },
  }

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 24,
      scale: reduceMotion ? 1 : 0.97,
    },
    visible: (index) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: reduceMotion
        ? { duration: 0 }
        : {
            duration: 0.45,
            delay: index * 0.03,
            ease: revealEase,
          },
    }),
  }

  return (
    <section className="faq-shell pixel-window overflow-hidden border-4 border-black px-6 py-10 lg:px-10">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <MotionDiv
          initial={{ opacity: 0, x: reduceMotion ? 0 : -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.55, ease: revealEase }}
        >
          <SectionHeading
            eyebrow="FAQ"
            title="Questions before launch"
            copy="The accordion keeps the lower part of the page interactive. It also breaks up the visual rhythm before the final footer CTA."
          />

          <div className="faq-sidebar pixel-panel mt-8 border-4 border-black p-5">
            <div className="faq-sidebar__header">
              <div>
                <p className="font-[var(--font-display)] text-[10px] uppercase tracking-[0.22em] text-[#6d59ff]">
                  Support relay
                </p>
                <p className="mt-2 text-xs font-bold uppercase tracking-[0.18em] text-[#111111]">
                  Answers ready for launch
                </p>
              </div>
              <div className="faq-sidebar__lights" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
            </div>

            <div className="mt-5 grid gap-3">
              <div className="faq-sidebar__stat">
                <span className="faq-sidebar__label">Reply time</span>
                <strong>&lt; 1 scroll</strong>
              </div>
              <div className="faq-sidebar__stat">
                <span className="faq-sidebar__label">Coverage</span>
                <strong>{String(faqs.length).padStart(2, '0')} prompts</strong>
              </div>
              <div className="faq-sidebar__stat">
                <span className="faq-sidebar__label">Mode</span>
                <strong>Interface-first</strong>
              </div>
            </div>
          </div>
        </MotionDiv>

        <MotionDiv
          className="faq-stack"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={stackVariants}
        >
          {/* <div className="faq-stack__sweep" aria-hidden="true" /> */}
          <div className="faq-stack__grid" aria-hidden="true" />
          <div className="faq-stack__header">
            <span>Open one channel at a time</span>
            <span className="faq-stack__header-tag">LIVE FAQ</span>
          </div>

          {faqs.map((item, index) => {
            const isOpen = openFaq === index
            const answerId = `faq-answer-${index}`

            return (
              <MotionArticle
                key={item.question}
                className={`faq-item pixel-panel border-4 border-black ${isOpen ? 'is-open' : ''}`}
                custom={index}
                variants={itemVariants}
                whileHover={reduceMotion || isOpen ? undefined : { y: -4 }}
              >
                <MotionButton
                  type="button"
                  className="faq-item__trigger"
                  onClick={() => setOpenFaq(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  whileTap={reduceMotion ? undefined : { scale: 0.99 }}
                >
                  <span className="faq-item__count">{String(index + 1).padStart(2, '0')}</span>
                  <span className="faq-item__question">{item.question}</span>
                  <span className="faq-item__icon" aria-hidden="true">
                    <span />
                    <span />
                  </span>
                </MotionButton>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <MotionDiv
                      id={answerId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={reduceMotion ? { duration: 0 } : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="faq-item__answer">
                        <p className="text-sm leading-7 text-[#3d3d3d]">{item.answer}</p>
                      </div>
                    </MotionDiv>
                  ) : null}
                </AnimatePresence>
              </MotionArticle>
            )
          })}
        </MotionDiv>
      </div>
    </section>
  )
}
