import { AnimatePresence, LayoutGroup, motion, useTime, useTransform } from 'motion/react'
import { useState } from 'react'
import { quotes } from '../data/siteContent'

const MotionArticle = motion.article
const MotionButton = motion.button
const MotionDiv = motion.div

const voiceSlots = [
  { key: 'featured', containerClassName: 'absolute inset-x-0 top-3 z-30 flex justify-center' },
  {
    key: 'left',
    containerClassName: 'absolute left-[4%] top-[17%] z-10',
    widthClassName: 'w-[10.75rem] sm:w-[11.5rem]',
  },
  {
    key: 'right',
    containerClassName: 'absolute right-[4%] top-[20%] z-20',
    widthClassName: 'w-[10.75rem] sm:w-[11.5rem]',
  },
]

function VoiceSwapCard({ isFeatured, onSelect, quote, reduceMotion }) {
  const initials = quote.name.slice(0, 2).toUpperCase()

  return (
    <MotionButton
      type="button"
      layout
      layoutId={`voice-card-${quote.index}`}
      onClick={onSelect}
      disabled={isFeatured}
      className={`pixel-panel border-4 border-black text-left text-[#111111] ${
        isFeatured
          ? 'w-[16.5rem] cursor-default bg-[linear-gradient(180deg,#f4f1eb_0%,#d7cfff_100%)] p-4 shadow-[10px_10px_0_#000] sm:w-[18rem]'
          : 'w-full cursor-pointer bg-[linear-gradient(180deg,#f8f4ff_0%,#f0b7cb_100%)] p-3 shadow-[8px_8px_0_#000] transition-transform'
      }`}
      transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 280, damping: 26 }}
      whileHover={reduceMotion || isFeatured ? undefined : { y: -6, scale: 1.02 }}
      whileTap={reduceMotion || isFeatured ? undefined : { scale: 0.985 }}
      aria-label={isFeatured ? `${quote.name} is currently featured` : `Feature ${quote.name}`}
    >
      <div className={`flex items-center justify-between border-4 border-black px-3 py-2 ${isFeatured ? 'bg-[#111111] text-white' : 'bg-white'}`}>
        <p className="font-[var(--font-display)] text-[10px] uppercase tracking-[0.18em]">
          {isFeatured ? 'Voice card' : 'Standby voice'}
        </p>
        <div className="browser-dots flex gap-1.5">
          <span className="bg-[#ffe56f]" />
          <span className="bg-[#ffb9e2]" />
        </div>
      </div>

      <AnimatePresence initial={false} mode="wait">
        {isFeatured ? (
          <MotionDiv
            key="featured"
            className="mt-4 border-4 border-black bg-[linear-gradient(180deg,#111111_0%,#313131_100%)] p-3"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -18 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex min-h-[17rem] flex-col justify-between border-4 border-black bg-[linear-gradient(180deg,#f1b6c9_0%,#f8d8a8_100%)] p-4">
              <div className="inline-flex w-fit border-2 border-black bg-white px-2 py-1 font-[var(--font-display)] text-[10px] uppercase tracking-[0.16em] text-[#6d59ff]">
                Primary source
              </div>

              <div className="mt-6 grid h-24 w-24 place-items-center border-4 border-black bg-white text-3xl font-black uppercase tracking-[-0.08em]">
                {initials}
              </div>

              <div className="mt-6">
                <p className="font-[var(--font-display)] text-[10px] uppercase tracking-[0.16em]">{quote.name}</p>
                <p className="mt-2 text-xs font-semibold uppercase">{quote.role}</p>
                <p className="mt-4 text-sm leading-6 text-[#3d3d3d]">"{quote.quote}"</p>
              </div>
            </div>
          </MotionDiv>
        ) : (
          <MotionDiv
            key="preview"
            className="mt-4 border-4 border-black bg-[linear-gradient(180deg,#fffaf0_0%,#f4f1eb_100%)] p-3"
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -14 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex min-h-[12rem] flex-col justify-between border-4 border-black bg-[linear-gradient(180deg,#f6d8eb_0%,#f4e8ff_100%)] p-3">
              <div className="inline-flex w-fit border-2 border-black bg-white px-2 py-1 font-[var(--font-display)] text-[10px] uppercase tracking-[0.16em] text-[#6d59ff]">
                Click to feature
              </div>

              <div className="mt-5 grid h-16 w-16 place-items-center border-4 border-black bg-white text-2xl font-black uppercase tracking-[-0.08em]">
                {initials}
              </div>

              <div className="mt-5">
                <p className="font-[var(--font-display)] text-[10px] uppercase tracking-[0.16em]">{quote.name}</p>
                <p className="mt-2 text-[11px] font-semibold uppercase leading-5 text-[#444444]">{quote.role}</p>
                <p className="mt-3 text-xs leading-5 text-[#3d3d3d]">
                  "{quote.quote.split(' ').slice(0, 8).join(' ')}..."
                </p>
              </div>
            </div>
          </MotionDiv>
        )}
      </AnimatePresence>
    </MotionButton>
  )
}

function QuoteSelectionCard({ isActive, onSelect, quote, reduceMotion }) {
  return (
    <MotionButton
      type="button"
      onClick={onSelect}
      className={`group pixel-panel pixel-cut cursor-pointer border-4 border-black p-4 text-left transition-colors duration-200 ${
        isActive ? 'bg-[#111111] text-white' : 'bg-white text-[#111111] hover:bg-[#111111] hover:text-white'
      }`}
      whileHover={reduceMotion ? undefined : { y: -4 }}
      whileTap={reduceMotion ? undefined : { scale: 0.99 }}
      aria-pressed={isActive}
      aria-label={isActive ? `${quote.name} is currently featured` : `Feature ${quote.name}`}
    >
      <p className={`text-sm leading-7 transition-colors duration-200 ${isActive ? 'text-white/84' : 'group-hover:text-white/84'}`}>
        {quote.quote}
      </p>
      <p
        className={`mt-4 font-[var(--font-display)] text-[10px] uppercase tracking-[0.16em] transition-colors duration-200 ${
          isActive ? 'text-[#ffe56f]' : 'text-[#6d59ff] group-hover:text-[#ffe56f]'
        }`}
      >
        {quote.name}
      </p>
      <p
        className={`mt-2 text-xs font-semibold uppercase transition-colors duration-200 ${
          isActive ? 'text-white' : 'text-[#4b4b4b] group-hover:text-white'
        }`}
      >
        {quote.role}
      </p>
    </MotionButton>
  )
}

export default function QuotesSection({ reduceMotion }) {
  const [selectedQuoteIndex, setSelectedQuoteIndex] = useState(0)
  const featuredQuote = quotes[selectedQuoteIndex]
  const stackedQuoteIndices = [selectedQuoteIndex, ...quotes.map((_, index) => index).filter((index) => index !== selectedQuoteIndex)]
  const stickerTime = useTime()
  const stickerY = useTransform(stickerTime, (value) => (reduceMotion ? 0 : Math.sin(value / 960) * 6))
  const stickerRotate = useTransform(stickerTime, (value) => (reduceMotion ? -3 : -3 + Math.cos(value / 1450) * 2.2))
  const backCardOneY = useTransform(stickerTime, (value) => (reduceMotion ? 0 : Math.sin(value / 1120) * 8))
  const backCardOneRotate = useTransform(stickerTime, (value) => (reduceMotion ? -8 : -8 + Math.sin(value / 1600) * 1.8))
  const backCardTwoY = useTransform(stickerTime, (value) => (reduceMotion ? 0 : Math.cos(value / 1240) * 7))
  const backCardTwoRotate = useTransform(stickerTime, (value) => (reduceMotion ? 7 : 7 + Math.cos(value / 1720) * 1.6))
  const statCards = [
    { label: 'Satisfaction', value: featuredQuote.messageFit, tone: 'bg-[#ffe56f] text-[#111111]' },
    { label: 'Case notes', value: featuredQuote.proofPoints, tone: 'bg-white text-[#111111]' },
  ]

  const handleSelectQuote = (selectedIndex) => {
    setSelectedQuoteIndex(selectedIndex)
  }

  return (
    <LayoutGroup id="quotes-section">
      <section className="grid gap-6 lg:grid-cols-[0.88fr_1.12fr]">
        <MotionArticle
          className="pixel-window relative overflow-hidden border-4 border-black bg-[#111111] text-white"
          initial={{ opacity: 0, y: reduceMotion ? 0 : 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(109,89,255,0.4),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(255,185,226,0.26),transparent_28%)]" />
          <div className="scanlines absolute inset-0 opacity-20" />

          <MotionDiv
            className="pointer-events-none absolute right-5 top-5 z-10 border-4 border-black bg-[#ffe56f] px-3 py-2 font-[var(--font-display)] text-[10px] uppercase tracking-[0.18em] text-[#111111]"
            style={{
              y: stickerY,
              rotate: stickerRotate,
            }}
          >
            Featured client
          </MotionDiv>

          <div className="relative">
            <div className="grid gap-0 border-b-4 border-black bg-[linear-gradient(90deg,#f4f1eb_0%,#d9d0ff_100%)] px-5 py-4 text-[#111111] sm:grid-cols-[1fr_auto] sm:items-center">
              <div>
                <p className="font-[var(--font-display)] text-[10px] uppercase tracking-[0.18em] text-[#6d59ff]">Field proof</p>
                <p className="mt-2 max-w-sm text-sm leading-6 text-[#3d3d3d]">
                  Teams use the reports to justify repairs, plan maintenance windows, and document site conditions without manual climbs.
                </p>
              </div>
              <div className="mt-4 inline-flex items-center gap-2 border-4 border-black bg-white px-3 py-2 text-xs font-semibold uppercase sm:mt-0">
                <span className="h-2.5 w-2.5 border-2 border-black bg-[#6d59ff]" />
                {quotes.length} field notes
              </div>
            </div>

            <div className="grid gap-5 p-5">
              <div className="relative min-h-[30rem] overflow-hidden border-4 border-black bg-[linear-gradient(180deg,#ffb9e2_0%,#c0b3ff_56%,#111111_56%,#111111_100%)] p-4">
                {voiceSlots.map((slot, slotIndex) => {
                  const quoteIndex = stackedQuoteIndices[slotIndex]
                  const quote = quotes[quoteIndex]
                  const floatingStyle =
                    slotIndex === 1
                      ? { y: backCardOneY, rotate: backCardOneRotate }
                      : slotIndex === 2
                        ? { y: backCardTwoY, rotate: backCardTwoRotate }
                        : undefined

                  return (
                    <MotionDiv
                      key={slot.key}
                      className={slot.containerClassName}
                      style={floatingStyle}
                      transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 280, damping: 24 }}
                    >
                      <div className={slot.widthClassName}>
                        <VoiceSwapCard
                          isFeatured={slotIndex === 0}
                          onSelect={() => handleSelectQuote(quoteIndex)}
                          quote={{ ...quote, index: quoteIndex }}
                          reduceMotion={reduceMotion}
                        />
                      </div>
                    </MotionDiv>
                  )
                })}

                <div className="absolute bottom-4 left-4 right-4 z-40 grid gap-3 sm:grid-cols-2">
                  {statCards.map((card) => (
                    <div key={card.label} className={`pixel-panel border-4 border-black px-4 py-3 ${card.tone}`}>
                      <p className="font-[var(--font-display)] text-[10px] uppercase tracking-[0.18em]">{card.label}</p>
                      <p className="mt-2 text-2xl font-black uppercase tracking-[-0.08em]">{card.value}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                {featuredQuote.notes.map((item) => (
                  <div key={item} className="pixel-panel border-4 border-black bg-white px-4 py-4 text-[#111111]">
                    <p className="font-[var(--font-display)] text-[10px] uppercase tracking-[0.18em] text-[#6d59ff]">Takeaway</p>
                    <p className="mt-3 text-sm font-semibold uppercase leading-6">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </MotionArticle>

        <MotionArticle
          className="pixel-window relative overflow-hidden border-4 border-black bg-[linear-gradient(135deg,#4777ff_0%,#6d59ff_45%,#9ec6ff_100%)] p-8 text-white"
          initial={{ opacity: 0, y: reduceMotion ? 0 : 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.68, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
        >
          <div className="scanlines absolute inset-0 opacity-25" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.26),transparent_26%),radial-gradient(circle_at_bottom_left,rgba(255,168,219,0.22),transparent_24%)]" />

          <div className="relative">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-[var(--font-display)] text-[10px] uppercase tracking-[0.2em] text-white/90">
                Operators, not theorists
              </p>
              <div className="inline-flex border-4 border-black bg-white px-3 py-2 font-[var(--font-display)] text-[10px] uppercase tracking-[0.16em] text-[#111111]">
                3 voices, one service
              </div>
            </div>

            <AnimatePresence initial={false} mode="wait">
              <MotionDiv
                key={featuredQuote.name}
                initial={reduceMotion ? false : { opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -28 }}
                transition={reduceMotion ? { duration: 0 } : { duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <blockquote className="mt-8 max-w-3xl text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.06em]">
                  "{featuredQuote.quote}"
                </blockquote>

                <div className="mt-6 inline-flex border-4 border-black bg-[rgba(17,17,17,0.3)] px-4 py-3 backdrop-blur-sm">
                  <div>
                    <p className="font-[var(--font-display)] text-[10px] uppercase tracking-[0.18em] text-white/80">{featuredQuote.name}</p>
                    <p className="mt-2 text-xs font-semibold uppercase">{featuredQuote.role}</p>
                  </div>
                </div>
              </MotionDiv>
            </AnimatePresence>

            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-white/72">
              Click any standby voice or quote card to swap the featured field note.
            </p>

              <div className="mt-10 grid gap-4 md:grid-cols-3">
              {quotes.map((quote, index) => (
                <QuoteSelectionCard
                  key={quote.name}
                  isActive={index === selectedQuoteIndex}
                  onSelect={() => handleSelectQuote(index)}
                  quote={{ ...quote, quote: `"${quote.quote}"` }}
                  reduceMotion={reduceMotion}
                />
              ))}
            </div>
          </div>
        </MotionArticle>
      </section>
    </LayoutGroup>
  )
}
