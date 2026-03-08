import { motion } from 'motion/react'
import HeaderLogoArt from '../components/HeaderLogoArt'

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
              className="pixel-button bg-white px-5 py-3 font-[var(--font-display)] px-5 py-3 font-[var(--font-display)] text-[10px] uppercase tracking-[0.16em] text-white"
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
          <div className="relative aspect-square w-full max-w-[28rem]">
            <HeaderLogoArt className="h-full w-full" reduceMotion={reduceMotion} />
          </div>
        </MotionDiv>
      </div>
    </section>
  )
}
