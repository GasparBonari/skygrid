import { motion } from 'motion/react'
import PixelLogo from '../components/PixelLogo'

const MotionDiv = motion.div

export default function HeroSection({ reduceMotion, heroY, heroRotate, onNavigate }) {
  return (
    <section
      id="home"
      className="pixel-window pixel-cut relative overflow-hidden border-4 border-black bg-[linear-gradient(180deg,rgba(255,255,255,0.95)_0%,rgba(239,236,250,0.95)_100%)]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(109,89,255,0.18),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(255,168,219,0.2),transparent_32%)]" />
      <div className="scanlines absolute inset-0 opacity-35" />

      <MotionDiv
        className="pointer-events-none absolute -left-5 top-28 hidden border-4 border-black bg-[#ffe56f] px-3 py-3 font-[var(--font-display)] text-[10px] uppercase tracking-[0.18em] lg:block"
        animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
        transition={reduceMotion ? undefined : { repeat: Infinity, duration: 4.2, ease: 'easeInOut' }}
      >
        New Drop
      </MotionDiv>

      <MotionDiv
        className="pointer-events-none absolute right-5 top-24 hidden border-4 border-black bg-[#111111] px-3 py-3 font-[var(--font-display)] text-[10px] uppercase tracking-[0.18em] text-white md:block"
        animate={reduceMotion ? undefined : { y: [0, 10, 0] }}
        transition={reduceMotion ? undefined : { repeat: Infinity, duration: 5.6, ease: 'easeInOut' }}
      >
        Checkpoint
      </MotionDiv>

      <div className="relative grid gap-12 px-6 py-10 lg:grid-cols-[1.05fr_0.95fr] lg:px-10 lg:py-12">
        <MotionDiv
          initial={{ opacity: 0, y: reduceMotion ? 0 : 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
        >
          <div className="mb-6 inline-flex border-2 border-black bg-white px-3 py-2 font-[var(--font-display)] text-[10px] uppercase tracking-[0.18em]">
            Scroll into the future
          </div>

          <h1 className="max-w-2xl text-[clamp(3rem,8vw,6.5rem)] font-black uppercase leading-[0.88] tracking-[-0.08em]">
            Pixel retro
            <span className="block text-[#6d59ff]">with motion</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-[#333333] sm:text-lg">
            A Vite-powered React landing page with browser chrome, sticker layers, neon gradients,
            game-like panels, and animated transitions that feel custom instead of template-made.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#stack"
              className="pixel-button bg-[linear-gradient(180deg,#7f80ff_0%,#6d59ff_52%,#f5a9db_100%)] px-5 py-3 font-[var(--font-display)] text-[10px] uppercase tracking-[0.16em] text-white"
              onClick={(event) => {
                event.preventDefault()
                onNavigate('#stack')
              }}
            >
              Explore Build
            </a>
            <a
              href="#signal"
              className="pixel-button bg-white px-5 py-3 font-[var(--font-display)] text-[10px] uppercase tracking-[0.16em]"
              onClick={(event) => {
                event.preventDefault()
                onNavigate('#signal')
              }}
            >
              Watch Scroll
            </a>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {['Layered stickers', 'Parallax motion', 'Responsive grids'].map((item) => (
              <div key={item} className="pixel-panel border-4 border-black bg-white px-4 py-4">
                <p className="font-[var(--font-display)] text-[10px] uppercase tracking-[0.18em] text-[#6d59ff]">
                  Ready
                </p>
                <p className="mt-3 text-sm font-semibold uppercase leading-6">{item}</p>
              </div>
            ))}
          </div>
        </MotionDiv>

        <MotionDiv
          className="relative flex items-center justify-center"
          style={{ y: heroY, rotate: heroRotate }}
          initial={{ opacity: 0, x: reduceMotion ? 0 : 36 }}
          animate={{ opacity: 1, x: 0 }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        >
          <div className="absolute inset-x-10 top-1/2 h-10 -translate-y-1/2 bg-[#6d59ff]/25 blur-3xl" />
          <div className="relative aspect-square w-full max-w-[28rem]">
            <div className="absolute bottom-4 left-5 right-5 top-10 border-4 border-black bg-[#ffdcf1]" />
            <div className="absolute bottom-8 left-8 right-8 top-6 border-4 border-black bg-[#c0b3ff]" />
            <div className="absolute inset-x-10 bottom-12 top-0 border-4 border-black bg-[#111111] shadow-[12px_12px_0_#000000]">
              <div className="absolute inset-0 bg-[linear-gradient(135deg,#111111_8%,#6d59ff_38%,#111111_72%,#ffb9e2_100%)] opacity-95" />
            <div className="absolute inset-y-0 right-[18%] w-[12%] bg-[rgba(255,255,255,0.2)]" />
            <div className="absolute inset-y-0 right-[34%] w-[8%] bg-[rgba(255,255,255,0.12)]" />
            <div className="absolute inset-y-0 right-[50%] w-[6%] bg-[rgba(255,255,255,0.08)]" />
            <div className="absolute inset-0 grid place-items-center">
              <div className="border-4 border-black/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.06)_0%,rgba(109,89,255,0.18)_55%,rgba(255,185,226,0.32)_100%)] px-5 py-6 shadow-[8px_8px_0_rgba(0,0,0,0.28)]">
                <PixelLogo variant="hero" ariaHidden />
              </div>
            </div>
          </div>

            <div className="absolute left-0 top-8 border-4 border-black bg-white px-3 py-2 font-[var(--font-display)] text-[10px] uppercase tracking-[0.16em]">
              LVL 09
            </div>
            <div className="absolute bottom-3 right-0 border-4 border-black bg-[#111111] px-3 py-2 font-[var(--font-display)] text-[10px] uppercase tracking-[0.16em] text-white">
              00:42
            </div>
          </div>
        </MotionDiv>
      </div>
    </section>
  )
}
