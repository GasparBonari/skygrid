import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { useState } from 'react'
import './App.css'
import SiteHeader from './components/SiteHeader'
import BuildFlowSection from './sections/BuildFlowSection'
import FaqSection from './sections/FaqSection'
import HeroSection from './sections/HeroSection'
import PricingSection from './sections/PricingSection'
import QuotesSection from './sections/QuotesSection'
import SignalSection from './sections/SignalSection'
import SiteFooter from './sections/SiteFooter'
import TickerStrip from './sections/TickerStrip'

const MotionDiv = motion.div

export default function App() {
  const [openFaq, setOpenFaq] = useState(0)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 22, mass: 0.2 })
  const heroY = useTransform(progress, [0, 1], reduceMotion ? [0, 0] : [0, 180])
  const heroRotate = useTransform(progress, [0, 1], reduceMotion ? [0, 0] : [0, 12])
  const tapeShift = useTransform(progress, [0, 1], reduceMotion ? [0, 0] : [0, -180])

  return (
    <div className="min-h-screen overflow-x-hidden text-[#111111]">
      <MotionDiv
        className="fixed inset-x-0 top-0 z-50 h-2 origin-left bg-[linear-gradient(90deg,#111111_0%,#6d59ff_45%,#ffa8db_100%)]"
        style={{ scaleX: progress }}
      />
      <div className="retro-vignette pointer-events-none fixed inset-0" />

      <SiteHeader reduceMotion={reduceMotion} />

      <main className="mx-auto flex w-[min(92vw,1180px)] flex-col gap-8 pb-16 pt-6">
        <HeroSection reduceMotion={reduceMotion} heroY={heroY} heroRotate={heroRotate} />
        <TickerStrip tapeShift={tapeShift} />
        <BuildFlowSection reduceMotion={reduceMotion} />
        <SignalSection reduceMotion={reduceMotion} />
        <QuotesSection reduceMotion={reduceMotion} />
        <PricingSection reduceMotion={reduceMotion} />
        <FaqSection openFaq={openFaq} setOpenFaq={setOpenFaq} reduceMotion={reduceMotion} />
      </main>

      <SiteFooter />
    </div>
  )
}
