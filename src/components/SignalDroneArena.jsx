import { motion, useMotionValue, useTime, useTransform } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

const MotionDiv = motion.div
const clamp = (value, min, max) => Math.min(max, Math.max(min, value))
const lerp = (start, end, progress) => start + (end - start) * progress
const easeOutQuad = (progress) => 1 - (1 - progress) * (1 - progress)
const easeOutCubic = (progress) => 1 - (1 - progress) ** 3
const easeOutExpo = (progress) => (progress >= 1 ? 1 : 1 - 2 ** (-10 * progress))

export default function SignalDroneArena({ reduceMotion }) {
  const arenaRef = useRef(null)
  const scannerRef = useRef(null)
  const mysteryButtonRef = useRef(null)
  const mouseRef = useRef({ active: false, x: 0, y: 0 })
  const provokedRef = useRef(false)
  const attackActiveRef = useRef(false)
  const projectileIdRef = useRef(0)
  const projectileTimeoutsRef = useRef([])
  const interactionRef = useRef({
    phase: 'idle',
    visualMode: 'idle',
    startedAt: 0,
    originX: 44,
    originY: 26,
    originRotate: -1.5,
    originVelocityX: 86,
    originVelocityY: -64,
    noticeX: 44,
    noticeY: 26,
    noticeRotate: -1.5,
    lungeX: 44,
    lungeY: 26,
    lungeRotate: -1.5,
  })
  const signalTime = useTime()
  const [droneMode, setDroneMode] = useState('idle')
  const [attackEnabled, setAttackEnabled] = useState(false)
  const [projectiles, setProjectiles] = useState([])
  const isDroneMad = droneMode === 'attack' || attackEnabled
  const droneX = useMotionValue(44)
  const droneY = useMotionValue(26)
  const droneRotate = useMotionValue(-1.5)
  const droneScale = useMotionValue(1)
  const propellerDivisor = droneMode === 'attack' ? 1.35 : droneMode === 'notice' ? 2.9 : 5.5
  const coreBoost = droneMode === 'attack' ? 0.28 : droneMode === 'notice' ? 0.1 : 0
  const propellerSpin = useTransform(signalTime, (value) => (reduceMotion ? 0 : (value / propellerDivisor) % 360))
  const coreScale = useTransform(signalTime, (value) =>
    reduceMotion ? 1 : 1 + ((Math.sin(value / 380) + 1) / 2) * (0.16 + coreBoost),
  )
  const lightOneOpacity = useTransform(signalTime, (value) => (reduceMotion ? 0.9 : 0.45 + ((Math.sin(value / 420) + 1) / 2) * 0.55))
  const lightTwoOpacity = useTransform(signalTime, (value) => (reduceMotion ? 0.85 : 0.35 + ((Math.sin(value / 530 + 1.8) + 1) / 2) * 0.6))
  const thrusterScale = useTransform(signalTime, (value) => {
    if (reduceMotion) {
      return 1
    }

    const boost = droneMode === 'attack' ? 0.36 : droneMode === 'notice' ? 0.14 : 0
    return 0.82 + ((Math.sin(value / 300) + 1) / 2) * (0.32 + boost)
  })

  useEffect(() => {
    const projectileTimeouts = projectileTimeoutsRef.current

    return () => {
      projectileTimeouts.forEach((timerId) => window.clearTimeout(timerId))
    }
  }, [])

  useEffect(() => {
    if (!attackEnabled || reduceMotion) {
      return undefined
    }

    const fireProjectile = () => {
      if (!scannerRef.current) {
        return
      }

      const originX = droneX.get() + scannerRef.current.offsetWidth / 2 - 6
      const originY = droneY.get() + scannerRef.current.offsetHeight / 2 - 2
      const targetX = mouseRef.current.active ? mouseRef.current.x : originX + 180
      const targetY = mouseRef.current.active ? mouseRef.current.y : originY
      const angle = Math.atan2(targetY - originY, targetX - originX)
      const spread = projectileIdRef.current % 2 === 0 ? -0.08 : 0.08
      const travel = 220
      const projectileId = projectileIdRef.current
      const projectile = {
        id: projectileId,
        x: originX,
        y: originY,
        travelX: Math.cos(angle + spread) * travel,
        travelY: Math.sin(angle + spread) * travel,
        tone: projectileId % 2 === 0 ? 'pink' : 'violet',
      }

      projectileIdRef.current += 1
      setProjectiles((current) => [...current.slice(-10), projectile])

      const timeoutId = window.setTimeout(() => {
        setProjectiles((current) => current.filter((shot) => shot.id !== projectile.id))
      }, 280)

      projectileTimeoutsRef.current.push(timeoutId)
    }

    fireProjectile()
    const intervalId = window.setInterval(fireProjectile, 130)

    return () => {
      window.clearInterval(intervalId)
    }
  }, [attackEnabled, droneX, droneY, reduceMotion])

  useEffect(() => {
    const arena = arenaRef.current
    const scanner = scannerRef.current

    if (!arena || !scanner) {
      return undefined
    }

    if (reduceMotion) {
      attackActiveRef.current = false
      droneX.set(44)
      droneY.set(26)
      droneRotate.set(-1.5)
      droneScale.set(1)
      interactionRef.current.phase = 'idle'
      interactionRef.current.visualMode = 'idle'
      return undefined
    }

    const state = {
      posX: 44,
      posY: 26,
      velocityX: 86,
      velocityY: -64,
      lastTime: performance.now(),
    }

    let frameId = 0

    const getBounds = () => ({
      width: Math.max(0, arena.clientWidth - scanner.offsetWidth),
      height: Math.max(0, arena.clientHeight - scanner.offsetHeight),
    })

    const syncWithinBounds = () => {
      const bounds = getBounds()
      state.posX = Math.min(bounds.width, Math.max(0, state.posX))
      state.posY = Math.min(bounds.height, Math.max(0, state.posY))
      droneX.set(state.posX)
      droneY.set(state.posY)
    }

    syncWithinBounds()

    const tick = (now) => {
      const delta = Math.min(0.033, (now - state.lastTime) / 1000)
      state.lastTime = now

      const bounds = getBounds()
      const interaction = interactionRef.current

      if (attackActiveRef.current) {
        const followX = clamp(
          (mouseRef.current.active ? mouseRef.current.x : state.posX + scanner.offsetWidth / 2) - scanner.offsetWidth / 2,
          0,
          bounds.width,
        )
        const followY = clamp(
          (mouseRef.current.active ? mouseRef.current.y : state.posY + scanner.offsetHeight / 2) - scanner.offsetHeight / 2,
          0,
          bounds.height,
        )

        state.velocityX += (followX - state.posX) * 10.5 * delta
        state.velocityY += (followY - state.posY) * 10.5 * delta

        const chaseDamping = Math.pow(0.88, delta * 60)
        state.velocityX *= chaseDamping
        state.velocityY *= chaseDamping

        const chaseSpeed = Math.hypot(state.velocityX, state.velocityY)
        const chaseMaxSpeed = 460

        if (chaseSpeed > chaseMaxSpeed) {
          const ratio = chaseMaxSpeed / chaseSpeed
          state.velocityX *= ratio
          state.velocityY *= ratio
        }

        state.posX = clamp(state.posX + state.velocityX * delta, 0, bounds.width)
        state.posY = clamp(state.posY + state.velocityY * delta, 0, bounds.height)

        droneX.set(state.posX)
        droneY.set(state.posY)
        droneRotate.set(clamp((followX - state.posX) * 0.16, -18, 18))
        droneScale.set(1.08)

        frameId = window.requestAnimationFrame(tick)
        return
      }

      if (interaction.phase !== 'idle') {
        const noticeDuration = 480
        const pauseDuration = 210
        const lungeDuration = 170
        const snapDuration = 230
        const noticeEnd = noticeDuration
        const pauseEnd = noticeEnd + pauseDuration
        const lungeEnd = pauseEnd + lungeDuration
        const snapEnd = lungeEnd + snapDuration
        const elapsed = now - interaction.startedAt

        let nextX = interaction.originX
        let nextY = interaction.originY
        let nextRotate = interaction.originRotate
        let nextScale = 1
        let nextVisualMode = 'idle'

        if (elapsed <= noticeEnd) {
          const progress = easeOutQuad(elapsed / noticeDuration)
          nextX = lerp(interaction.originX, interaction.noticeX, progress)
          nextY = lerp(interaction.originY, interaction.noticeY, progress)
          nextRotate = lerp(interaction.originRotate, interaction.noticeRotate, progress)
          nextScale = lerp(1, 1.03, progress)
          nextVisualMode = 'notice'
        } else if (elapsed <= pauseEnd) {
          nextX = interaction.noticeX
          nextY = interaction.noticeY
          nextRotate = interaction.noticeRotate
          nextScale = 1.03
          nextVisualMode = 'notice'
        } else if (elapsed <= lungeEnd) {
          const progress = easeOutExpo((elapsed - pauseEnd) / lungeDuration)
          nextX = lerp(interaction.noticeX, interaction.lungeX, progress)
          nextY = lerp(interaction.noticeY, interaction.lungeY, progress)
          nextRotate = lerp(interaction.noticeRotate, interaction.lungeRotate, progress)
          nextScale = lerp(1.03, 1.34, progress)
          nextVisualMode = 'attack'
        } else if (elapsed <= snapEnd) {
          const progress = easeOutCubic((elapsed - lungeEnd) / snapDuration)
          nextX = lerp(interaction.lungeX, interaction.originX, progress)
          nextY = lerp(interaction.lungeY, interaction.originY, progress)
          nextRotate = lerp(interaction.lungeRotate, interaction.originRotate, progress)
          nextScale = lerp(1.34, 1, progress)
          nextVisualMode = 'attack'
        } else {
          interaction.phase = 'idle'
          interaction.visualMode = 'idle'
          state.posX = interaction.originX
          state.posY = interaction.originY
          state.velocityX = interaction.originVelocityX * 0.92
          state.velocityY = interaction.originVelocityY * 0.92
          droneX.set(state.posX)
          droneY.set(state.posY)
          droneRotate.set(state.velocityX * 0.02)
          droneScale.set(1)
          setDroneMode('idle')
          frameId = window.requestAnimationFrame(tick)
          return
        }

        if (interaction.visualMode !== nextVisualMode) {
          interaction.visualMode = nextVisualMode
          setDroneMode(nextVisualMode)
        }

        state.posX = nextX
        state.posY = nextY
        droneX.set(nextX)
        droneY.set(nextY)
        droneRotate.set(nextRotate)
        droneScale.set(nextScale)

        frameId = window.requestAnimationFrame(tick)
        return
      }

      const centerX = state.posX + scanner.offsetWidth / 2
      const centerY = state.posY + scanner.offsetHeight / 2
      const driftX = Math.sin(now / 1400) * 18 + Math.cos(now / 2300) * 11
      const driftY = Math.cos(now / 1600) * 16 + Math.sin(now / 2600) * 9

      state.velocityX += driftX * delta
      state.velocityY += driftY * delta

      if (mouseRef.current.active) {
        const deltaX = centerX - mouseRef.current.x
        const deltaY = centerY - mouseRef.current.y
        const distance = Math.hypot(deltaX, deltaY)
        const pushRadius = 210

        if (distance < pushRadius) {
          const force = (1 - distance / pushRadius) * 940
          const normalizedX = distance > 0 ? deltaX / distance : 1
          const normalizedY = distance > 0 ? deltaY / distance : 0
          state.velocityX += normalizedX * force * delta
          state.velocityY += normalizedY * force * delta
        }
      }

      const damping = Math.pow(0.992, delta * 60)
      state.velocityX *= damping
      state.velocityY *= damping

      const speed = Math.hypot(state.velocityX, state.velocityY)
      const maxSpeed = 280

      if (speed > maxSpeed) {
        const ratio = maxSpeed / speed
        state.velocityX *= ratio
        state.velocityY *= ratio
      }

      if (speed < 34) {
        state.velocityX += Math.sin(now / 700) * 9 * delta
        state.velocityY += Math.cos(now / 830) * 9 * delta
      }

      state.posX += state.velocityX * delta
      state.posY += state.velocityY * delta

      if (state.posX <= 0) {
        state.posX = 0
        state.velocityX = Math.abs(state.velocityX) * 0.94
      } else if (state.posX >= bounds.width) {
        state.posX = bounds.width
        state.velocityX = -Math.abs(state.velocityX) * 0.94
      }

      if (state.posY <= 0) {
        state.posY = 0
        state.velocityY = Math.abs(state.velocityY) * 0.94
      } else if (state.posY >= bounds.height) {
        state.posY = bounds.height
        state.velocityY = -Math.abs(state.velocityY) * 0.94
      }

      droneX.set(state.posX)
      droneY.set(state.posY)
      droneRotate.set(Math.max(-6, Math.min(6, state.velocityX * 0.035)))
      droneScale.set(1)

      frameId = window.requestAnimationFrame(tick)
    }

    frameId = window.requestAnimationFrame(tick)
    window.addEventListener('resize', syncWithinBounds)

    return () => {
      window.cancelAnimationFrame(frameId)
      window.removeEventListener('resize', syncWithinBounds)
    }
  }, [droneRotate, droneScale, droneX, droneY, reduceMotion])

  const handleArenaPointerMove = (event) => {
    if (reduceMotion) {
      return
    }

    const bounds = arenaRef.current.getBoundingClientRect()
    mouseRef.current = {
      active: true,
      x: event.clientX - bounds.left,
      y: event.clientY - bounds.top,
    }
  }

  const handleArenaPointerLeave = () => {
    mouseRef.current.active = false
    attackActiveRef.current = false
    setAttackEnabled(false)
    setProjectiles([])
    setDroneMode(provokedRef.current ? 'notice' : 'idle')
  }

  const handleMysteryButtonTrigger = (event) => {
    if (reduceMotion || !arenaRef.current || !scannerRef.current || !mysteryButtonRef.current) {
      return
    }

    provokedRef.current = true

    const arenaBounds = arenaRef.current.getBoundingClientRect()
    const buttonBounds = mysteryButtonRef.current.getBoundingClientRect()
    const cursorX = event?.clientX ? event.clientX - arenaBounds.left : buttonBounds.left - arenaBounds.left + buttonBounds.width / 2
    const cursorY = event?.clientY ? event.clientY - arenaBounds.top : buttonBounds.top - arenaBounds.top + buttonBounds.height / 2
    const buttonCenterX = buttonBounds.left - arenaBounds.left + buttonBounds.width / 2
    const buttonCenterY = buttonBounds.top - arenaBounds.top + buttonBounds.height / 2
    const currentX = droneX.get()
    const currentY = droneY.get()
    const centerX = currentX + scannerRef.current.offsetWidth / 2
    const centerY = currentY + scannerRef.current.offsetHeight / 2
    const maxX = Math.max(0, arenaRef.current.clientWidth - scannerRef.current.offsetWidth)
    const maxY = Math.max(0, arenaRef.current.clientHeight - scannerRef.current.offsetHeight)
    const vectorToButtonX = buttonCenterX - centerX
    const vectorToButtonY = buttonCenterY - centerY
    const noticeX = clamp(currentX + vectorToButtonX * 0.22, 0, maxX)
    const noticeY = clamp(currentY + vectorToButtonY * 0.22, 0, maxY)
    const lungeX = clamp(cursorX - scannerRef.current.offsetWidth / 2, 0, maxX)
    const lungeY = clamp(cursorY - scannerRef.current.offsetHeight / 2, 0, maxY)

    interactionRef.current = {
      phase: 'engaged',
      visualMode: 'notice',
      startedAt: performance.now(),
      originX: currentX,
      originY: currentY,
      originRotate: droneRotate.get(),
      originVelocityX: Math.max(42, Math.abs(vectorToButtonX) * 1.2) * (vectorToButtonX >= 0 ? -1 : 1),
      originVelocityY: -Math.max(28, Math.abs(vectorToButtonY) * 0.5),
      noticeX,
      noticeY,
      noticeRotate: Math.max(-38, Math.min(38, Math.atan2(buttonCenterY - centerY, buttonCenterX - centerX) * (180 / Math.PI) * 0.35)),
      lungeX,
      lungeY,
      lungeRotate: Math.max(-42, Math.min(42, Math.atan2(cursorY - buttonCenterY, cursorX - buttonCenterX) * (180 / Math.PI) * 0.3)),
    }

    setDroneMode('notice')
  }

  const handleMysteryButtonClick = (event) => {
    if (reduceMotion || !arenaRef.current) {
      return
    }

    handleMysteryButtonTrigger(event)

    const bounds = arenaRef.current.getBoundingClientRect()
    mouseRef.current = {
      active: true,
      x: event.clientX - bounds.left,
      y: event.clientY - bounds.top,
    }

    interactionRef.current.phase = 'idle'
    interactionRef.current.visualMode = 'attack'
    attackActiveRef.current = true
    setAttackEnabled(true)
    setDroneMode('attack')
  }

  return (
    <div
      ref={arenaRef}
      className="relative hidden min-h-[15rem] flex-1 overflow-hidden lg:block"
      onPointerMove={handleArenaPointerMove}
      onPointerLeave={handleArenaPointerLeave}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_68%_50%,rgba(109,89,255,0.08),transparent_32%)]" />

      {projectiles.map((projectile) => (
        <MotionDiv
          key={projectile.id}
          className={`pointer-events-none absolute left-0 top-0 z-20 h-3 w-3 border-2 border-black ${
            projectile.tone === 'pink' ? 'bg-[#ffb5de]' : 'bg-[#6d59ff]'
          }`}
          initial={{ x: projectile.x, y: projectile.y, scale: 0.8, opacity: 1 }}
          animate={{
            x: projectile.x + projectile.travelX,
            y: projectile.y + projectile.travelY,
            scale: [0.8, 1, 0.7],
            opacity: [1, 1, 0],
          }}
          transition={{ duration: 0.28, ease: 'linear' }}
        >
          <div className="absolute inset-[1px] bg-[#ffe56f]" />
        </MotionDiv>
      ))}

      <MotionDiv
        ref={scannerRef}
        className="pointer-events-none absolute left-0 top-0"
        style={{ x: droneX, y: droneY, rotate: droneRotate, scale: droneScale }}
      >
        <div className="relative h-40 w-52">
          <MotionDiv
            className={`absolute left-4 top-5 h-4 w-16 origin-center border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] ${
              isDroneMad ? 'bg-[#ff5a54]' : 'bg-[#ffe56f]'
            }`}
            style={{ rotate: propellerSpin }}
          />
          <MotionDiv
            className={`absolute right-4 top-5 h-4 w-16 origin-center border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] ${
              isDroneMad ? 'bg-[#ff5a54]' : 'bg-[#ffe56f]'
            }`}
            style={{ rotate: propellerSpin }}
          />

          <div
            className={`absolute left-8 top-10 h-[5.5rem] w-36 border-4 border-black shadow-[8px_8px_0_0_rgba(0,0,0,1)] ${
              isDroneMad ? 'bg-[#fff1f1]' : 'bg-white'
            }`}
          >
            <div className={`absolute inset-x-0 top-0 h-5 border-b-4 border-black ${isDroneMad ? 'bg-[#8f1d1d]' : 'bg-[#111111]'}`} />
            <div className={`absolute left-4 top-9 h-5 w-5 border-4 border-black ${isDroneMad ? 'bg-[#ff5a54]' : 'bg-[#6d59ff]'}`} />
            <div className={`absolute right-4 top-9 h-5 w-5 border-4 border-black ${isDroneMad ? 'bg-[#ff5a54]' : 'bg-[#ffb5de]'}`} />
            {isDroneMad ? (
              <>
                <div className="absolute left-[0.95rem] top-[1.75rem] h-2 w-6 rotate-[14deg] border-2 border-black bg-[#8f1d1d]" />
                <div className="absolute right-[0.95rem] top-[1.75rem] h-2 w-6 rotate-[-14deg] border-2 border-black bg-[#8f1d1d]" />
              </>
            ) : null}
            <MotionDiv
              className={`absolute left-1/2 top-[2.8rem] h-7 w-7 -translate-x-1/2 border-4 border-black ${
                isDroneMad ? 'bg-[#ff7a59]' : 'bg-[#ffe56f]'
              }`}
              style={{ scale: coreScale }}
            />
            <MotionDiv
              className={`absolute bottom-3 left-5 h-2.5 w-2.5 border-2 border-black ${
                isDroneMad ? 'bg-[#ff5a54]' : 'bg-[#6d59ff]'
              }`}
              style={{ opacity: lightOneOpacity }}
            />
            <MotionDiv
              className={`absolute bottom-3 right-5 h-2.5 w-2.5 border-2 border-black ${
                isDroneMad ? 'bg-[#ff8d2b]' : 'bg-[#ffb5de]'
              }`}
              style={{ opacity: lightTwoOpacity }}
            />
          </div>

          <div className="absolute left-10 top-16 h-4 w-4 border-4 border-black bg-[#111111]" />
          <div className="absolute right-10 top-16 h-4 w-4 border-4 border-black bg-[#111111]" />
          <div className="absolute left-[3.25rem] top-20 h-9 w-4 border-4 border-black bg-[#111111]" />
          <div className="absolute right-[3.25rem] top-20 h-9 w-4 border-4 border-black bg-[#111111]" />

          <MotionDiv
            className={`absolute left-[3.4rem] top-[7.65rem] h-7 w-5 origin-top border-4 border-black ${
              isDroneMad ? 'bg-[#ff5a54]' : 'bg-[#ffe56f]'
            }`}
            style={{ scaleY: thrusterScale }}
          />
          <MotionDiv
            className={`absolute right-[3.4rem] top-[7.65rem] h-7 w-5 origin-top border-4 border-black ${
              isDroneMad ? 'bg-[#ff5a54]' : 'bg-[#ffe56f]'
            }`}
            style={{ scaleY: thrusterScale }}
          />
        </div>
      </MotionDiv>

      <div className="absolute bottom-5 right-5 z-10">
        <button
          ref={mysteryButtonRef}
          type="button"
          onPointerEnter={handleMysteryButtonTrigger}
          onFocus={handleMysteryButtonTrigger}
          onClick={handleMysteryButtonClick}
          className="pixel-button cursor-pointer bg-white px-5 py-3 font-[var(--font-display)] text-[10px] uppercase tracking-[0.16em]"
          aria-label="Provoke the drone"
          title="Provoke the drone"
        >
          ?
        </button>
      </div>
    </div>
  )
}
