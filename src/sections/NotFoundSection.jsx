import { motion } from 'motion/react'

const MotionDiv = motion.div

const digits = {
  0: ['01110', '10001', '10011', '10101', '11001', '10001', '01110'],
  4: ['00010', '00110', '01010', '10010', '11111', '00010', '00010'],
}

function PixelDigit({ value, delay = 0, reduceMotion }) {
  const pattern = digits[value]

  return (
    <MotionDiv
      className="pixel-error__digit"
      initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {pattern.flatMap((row) => row.split('')).map((cell, index) => (
        <MotionSpan
          key={`${value}-${index}`}
          className={`pixel-error__cell ${cell === '1' ? 'is-on' : ''}`}
          animate={cell === '1' && !reduceMotion ? { opacity: [0.72, 1, 0.82] } : undefined}
          transition={cell === '1' && !reduceMotion ? { duration: 1.8, repeat: Infinity, delay: delay + index * 0.01 } : undefined}
        />
      ))}
    </MotionDiv>
  )
}

const MotionSpan = motion.span

export default function NotFoundSection({ attemptedAddress, onNavigate, reduceMotion }) {
  return (
    <section className="pixel-window pixel-cut relative overflow-hidden border-4 border-black bg-[linear-gradient(180deg,rgba(17,17,17,0.97)_0%,rgba(51,32,92,0.96)_60%,rgba(245,169,219,0.88)_100%)] px-6 py-10 text-white lg:px-10">
      <div className="scanlines absolute inset-0 opacity-20" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(127,128,255,0.22),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(255,185,226,0.24),transparent_24%)]" />

      <div className="relative grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div>
          <p className="font-[var(--font-display)] text-[10px] uppercase tracking-[0.2em] text-[#c8bcff]">Route rejected</p>
          <h1 className="mt-5 text-[clamp(2.6rem,7vw,5.5rem)] font-black uppercase leading-[0.9] tracking-[-0.08em]">
            SkyGrid 404
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-white/78 sm:text-lg">
            That address does not exist inside mission control. Type a valid route or jump back into the live survey page.
          </p>

          <div className="pixel-panel mt-8 border-4 border-black bg-white/12 p-4 text-left backdrop-blur-sm">
            <p className="font-[var(--font-display)] text-[10px] uppercase tracking-[0.18em] text-[#c8bcff]">Attempted address</p>
            <p className="mt-4 break-all text-sm font-semibold uppercase leading-6 text-white">{attemptedAddress || 'unknown://route'}</p>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => onNavigate('#home')}
              className="pixel-button bg-[linear-gradient(180deg,#7f80ff_0%,#6d59ff_52%,#f5a9db_100%)] px-5 py-3 font-[var(--font-display)] text-[10px] uppercase tracking-[0.16em] text-white"
            >
              Open home
            </button>
            <button
              type="button"
              onClick={() => onNavigate('#pricing')}
              className="pixel-button bg-white px-5 py-3 font-[var(--font-display)] text-[10px] uppercase tracking-[0.16em] text-[#111111]"
            >
              View plans
            </button>
          </div>
        </div>

        <div className="pixel-panel relative overflow-hidden border-4 border-black bg-[rgba(255,255,255,0.08)] p-6 backdrop-blur-sm">
          <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.04)_0%,rgba(127,128,255,0.16)_42%,rgba(0,0,0,0)_100%)]" />
          <div className="relative flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <PixelDigit value="4" delay={0.02} reduceMotion={reduceMotion} />
            <PixelDigit value="0" delay={0.12} reduceMotion={reduceMotion} />
            <PixelDigit value="4" delay={0.22} reduceMotion={reduceMotion} />
          </div>
          <div className="mt-8 flex items-center justify-center gap-3 font-[var(--font-display)] text-[10px] uppercase tracking-[0.18em] text-[#efe7ff]">
            <span className="inline-block h-3 w-3 border border-white bg-[#7f80ff] shadow-[2px_2px_0_#000000]" />
            <span>Recovered through mission console</span>
          </div>
        </div>
      </div>
    </section>
  )
}
