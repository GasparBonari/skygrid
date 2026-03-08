import { motion, useScroll, useSpring, useTime, useTransform } from 'motion/react'
import { useRef } from 'react'
import HeaderLogoArt from '../components/HeaderLogoArt'

const MotionDiv = motion.div

export default function HeroSection({ reduceMotion, onNavigate }) {
  const logoAnimationEnd = 0.42
  const sectionRef = useRef(null)
  const stickerTime = useTime()
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const logoProgress = useSpring(scrollYProgress, reduceMotion ? { stiffness: 320, damping: 42, mass: 0.9 } : { stiffness: 180, damping: 28, mass: 0.36 })
  const logoScale = useTransform(logoProgress, [0, logoAnimationEnd], reduceMotion ? [1, 1] : [1, 1.08])
  const logoRotate = useTransform(logoProgress, [0, logoAnimationEnd], reduceMotion ? [0, 0] : [0, 4.5])
  const logoX = useTransform(logoProgress, [0, logoAnimationEnd], reduceMotion ? [0, 0] : [0, 12])
  const logoY = useTransform(logoProgress, [0, logoAnimationEnd], reduceMotion ? [0, 0] : [0, 10])
  const newDropX = useTransform(stickerTime, (value) => (reduceMotion ? 0 : Math.sin(value / 1220) * 10))
  const newDropY = useTransform(stickerTime, (value) => (reduceMotion ? 0 : Math.cos(value / 980) * 7))
  const newDropRotate = useTransform(stickerTime, (value) => (reduceMotion ? -2 : -2 + Math.sin(value / 1680) * 1.8))
  const checkpointX = useTransform(stickerTime, (value) => (reduceMotion ? 0 : Math.cos(value / 1360) * 12))
  const checkpointY = useTransform(stickerTime, (value) => (reduceMotion ? 0 : Math.sin(value / 1040) * 8))
  const checkpointRotate = useTransform(stickerTime, (value) => (reduceMotion ? 1.5 : 1.5 + Math.cos(value / 1820) * 1.6))

  return (
    <section
      id="home"
      ref={sectionRef}
      className="pixel-window pixel-cut relative overflow-hidden border-4 border-black bg-[linear-gradient(180deg,rgba(255,255,255,0.95)_0%,rgba(239,236,250,0.95)_100%)]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(109,89,255,0.18),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(255,168,219,0.2),transparent_32%)]" />
      <div className="scanlines absolute inset-0 opacity-35" />

      <MotionDiv
        className="pointer-events-none absolute left-4 top-4 hidden border-4 border-black bg-[#ffe56f] px-3 py-3 font-[var(--font-display)] text-[10px] uppercase tracking-[0.18em] lg:block"
        style={
          reduceMotion
            ? { rotate: -2 }
            : {
                x: newDropX,
                y: newDropY,
                rotate: newDropRotate,
              }
        }
      >
        Live airspace
      </MotionDiv>

      <MotionDiv
        className="pointer-events-none absolute bottom-10 right-10 z-20 hidden border-4 border-black bg-[#111111] px-3 py-3 font-[var(--font-display)] text-[10px] uppercase tracking-[0.18em] text-white lg:block"
        style={
          reduceMotion
            ? { rotate: 1.5 }
            : {
                x: checkpointX,
                y: checkpointY,
                rotate: checkpointRotate,
              }
        }
      >
        48h report
      </MotionDiv>

      <div className="relative grid gap-10 px-5 py-8 sm:px-6 sm:py-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:px-10 lg:py-12">
        <MotionDiv
          className="lg:col-start-1 lg:row-start-1"
          initial={{ opacity: 0, y: reduceMotion ? 0 : 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
        >
          <h1 className="max-w-2xl text-[clamp(2.75rem,11vw,6.5rem)] font-black uppercase leading-[0.9] tracking-[-0.08em]">
            Drone inspections
            <span className="block text-[#6d59ff]">without shutdowns</span>
          </h1>

          <p className="mt-6 max-w-xl text-[0.95rem] leading-7 text-[#333333] sm:text-lg">
            SkyGrid coordinates licensed pilots, thermal passes, and annotated reports for roofs,
            solar arrays, warehouses, and hard-to-reach infrastructure.
          </p>
        </MotionDiv>

        <MotionDiv
          className="relative flex items-center justify-center lg:col-start-2 lg:row-span-3 lg:row-start-1"
          style={{
            x: logoX,
            y: logoY,
            rotate: logoRotate,
            scale: logoScale,
            transformOrigin: '50% 50%',
          }}
          initial={{ opacity: 0, x: reduceMotion ? 0 : 36 }}
          animate={{ opacity: 1, x: 0 }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        >
          <div className="relative aspect-square w-full max-w-[18rem] overflow-hidden sm:max-w-[22rem] lg:max-w-[28rem]">
            <HeaderLogoArt className="h-full w-full" reduceMotion={reduceMotion} scrollProgress={logoProgress} />
          </div>
        </MotionDiv>

        <MotionDiv
          className="flex flex-col gap-4 sm:flex-row sm:flex-wrap lg:col-start-1 lg:row-start-2"
          initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.62, ease: [0.22, 1, 0.36, 1], delay: 0.14 }}
        >
          <a
            href="#stack"
            className="pixel-button w-full justify-center bg-[linear-gradient(180deg,#7f80ff_0%,#6d59ff_52%,#f5a9db_100%)] px-5 py-3 font-[var(--font-display)] text-[10px] uppercase tracking-[0.16em] text-white sm:w-auto"
            onClick={(event) => {
              event.preventDefault()
              onNavigate('#stack')
            }}
          >
            See Process
          </a>
          <a
            href="#signal"
            className="pixel-button w-full justify-center bg-white px-5 py-3 font-[var(--font-display)] text-[10px] uppercase tracking-[0.16em] text-[#111111] sm:w-auto"
            onClick={(event) => {
              event.preventDefault()
              onNavigate('#signal')
            }}
          >
            View Coverage
          </a>
        </MotionDiv>

        <MotionDiv
          className="grid gap-4 sm:grid-cols-3 lg:col-start-1 lg:row-start-3"
          initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.18 }}
        >
          {['Licensed pilots', 'Thermal overlays', 'Shareable reports'].map((item) => (
            <div key={item} className="pixel-panel border-4 border-black bg-white px-4 py-4">
              <p className="font-[var(--font-display)] text-[10px] uppercase tracking-[0.18em] text-[#6d59ff]">
                Ready
              </p>
              <p className="mt-3 text-sm font-semibold uppercase leading-6">{item}</p>
            </div>
          ))}
        </MotionDiv>
      </div>
    </section>
  )
}
