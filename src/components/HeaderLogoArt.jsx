import { motion, useTransform } from 'motion/react'
import headerLogo from '../assets/header_logo.png'

const MotionG = motion.g
const MotionRect = motion.rect

const microPixels = [
  { x: 124, y: 146, size: 6, color: '#d49dff' },
  { x: 116, y: 154, size: 6, color: '#f2bbff' },
  { x: 406, y: 298, size: 6, color: '#a24cff' },
  { x: 398, y: 306, size: 6, color: '#f2bbff' },
  { x: 252, y: 390, size: 6, color: '#cf7dff' },
  { x: 260, y: 398, size: 6, color: '#f4b2dd' },
]

const logoParticles = [
  { x: 170, y: 150, size: 6, color: '#ffe780', driftX: -8, driftY: 10, duration: 4.2, delay: 0.2 },
  { x: 208, y: 176, size: 4, color: '#ff98ea', driftX: 9, driftY: -8, duration: 3.6, delay: 0.5 },
  { x: 326, y: 154, size: 6, color: '#f4bcff', driftX: -6, driftY: 12, duration: 4.7, delay: 1.1 },
  { x: 188, y: 196, size: 4, color: '#e6a4ff', driftX: -5, driftY: 7, duration: 3.4, delay: 0.3 },
  { x: 246, y: 158, size: 4, color: '#fff4a8', driftX: 6, driftY: -6, duration: 4.3, delay: 1.9 },
  { x: 350, y: 214, size: 4, color: '#fff2a8', driftX: -10, driftY: 8, duration: 3.9, delay: 0.8 },
  { x: 366, y: 186, size: 4, color: '#f8c3ff', driftX: -7, driftY: 6, duration: 3.8, delay: 2.3 },
  { x: 322, y: 262, size: 6, color: '#ffa1ec', driftX: 8, driftY: -10, duration: 4.4, delay: 1.6 },
  { x: 336, y: 300, size: 4, color: '#ffe780', driftX: 5, driftY: -7, duration: 3.7, delay: 1.4 },
  { x: 286, y: 318, size: 4, color: '#f7e27b', driftX: -7, driftY: -8, duration: 3.5, delay: 0.1 },
  { x: 214, y: 330, size: 6, color: '#d69dff', driftX: 6, driftY: 9, duration: 4.9, delay: 1.3 },
  { x: 156, y: 274, size: 4, color: '#f8c3ff', driftX: 10, driftY: -7, duration: 3.8, delay: 1.8 },
  { x: 236, y: 220, size: 4, color: '#fff2a8', driftX: -6, driftY: 8, duration: 4.1, delay: 2.1 },
  { x: 298, y: 194, size: 4, color: '#ffa2df', driftX: 7, driftY: -9, duration: 3.7, delay: 0.9 },
  { x: 274, y: 354, size: 4, color: '#ffb0ef', driftX: -5, driftY: 6, duration: 4.6, delay: 2.5 },
  { x: 176, y: 240, size: 4, color: '#fff0a0', driftX: 7, driftY: -5, duration: 3.9, delay: 0.7 },
]

export default function HeaderLogoArt({
  className = '',
  ariaLabel = 'SkyGrid Ops logo',
  reduceMotion = false,
  scrollProgress,
}) {
  const rayAnimationEnd = 0.24
  const rayX = useTransform(scrollProgress, [0, rayAnimationEnd], reduceMotion ? [0, 0] : [0, -230])
  const rayY = useTransform(scrollProgress, [0, rayAnimationEnd], reduceMotion ? [0, 0] : [0, 228])
  const rayScale = useTransform(scrollProgress, [0, rayAnimationEnd], reduceMotion ? [1, 1] : [1, 0.9])
  const rayRotate = useTransform(scrollProgress, [0, rayAnimationEnd], reduceMotion ? [0, 0] : [0, -14])

  return (
    <svg
      viewBox="0 0 512 512"
      role="img"
      aria-label={ariaLabel}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="logo-rim" x1="8%" y1="10%" x2="92%" y2="92%">
          <stop offset="0%" stopColor="#f3c2ff" />
          <stop offset="55%" stopColor="#d282ff" />
          <stop offset="100%" stopColor="#f3a8d9" />
        </linearGradient>
        <linearGradient id="logo-trace" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#f6d7ff" />
          <stop offset="48%" stopColor="#c98cff" />
          <stop offset="100%" stopColor="#5d39ff" />
        </linearGradient>
        <linearGradient id="logo-pillar" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#201a43" />
          <stop offset="62%" stopColor="#5f40ff" />
          <stop offset="100%" stopColor="#e7a0d6" />
        </linearGradient>
        <clipPath id="logo-core-clip">
          <polygon points="116,116 392,116 392,278 376,278 376,298 358,298 358,316 340,316 340,334 322,334 322,352 304,352 304,370 286,370 286,388 238,388 238,394 116,394 116,182 134,182 134,166 150,166 150,150 168,150 168,134 184,134 184,116" />
        </clipPath>
        <filter id="logo-particle-glow" x="-160%" y="-160%" width="420%" height="420%">
          <feDropShadow dx="0" dy="0" stdDeviation="2" floodColor="#ff63e6" floodOpacity="0.65" />
          <feDropShadow dx="0" dy="0" stdDeviation="5" floodColor="#fff09f" floodOpacity="0.22" />
        </filter>
      </defs>

      <g>
        <g transform="translate(10 12)" opacity="0.24" aria-hidden="true">
          <polygon
            points="86,86 432,86 432,292 416,292 416,312 398,312 398,332 380,332 380,350 362,350 362,368 344,368 344,386 326,386 326,404 274,404 274,424 86,424 86,264 102,264 102,244 118,244 118,168 136,168 136,152 152,152 152,136 170,136 170,120 186,120 186,104 202,104 202,86"
            fill="#111111"
            shapeRendering="crispEdges"
          />
          <polygon
            points="116,116 392,116 392,278 376,278 376,298 358,298 358,316 340,316 340,334 322,334 322,352 304,352 304,370 286,370 286,388 238,388 238,394 116,394 116,182 134,182 134,166 150,166 150,150 168,150 168,134 184,134 184,116"
            fill="#111111"
            shapeRendering="crispEdges"
          />
          <rect x="104" y="250" width="12" height="110" fill="#111111" shapeRendering="crispEdges" />
        </g>

        <polygon
          points="86,86 432,86 432,292 416,292 416,312 398,312 398,332 380,332 380,350 362,350 362,368 344,368 344,386 326,386 326,404 274,404 274,424 86,424 86,264 102,264 102,244 118,244 118,168 136,168 136,152 152,152 152,136 170,136 170,120 186,120 186,104 202,104 202,86"
          fill="url(#logo-rim)"
          stroke="#111111"
          strokeWidth="4"
          shapeRendering="crispEdges"
        />

        <polygon
          points="116,116 392,116 392,278 376,278 376,298 358,298 358,316 340,316 340,334 322,334 322,352 304,352 304,370 286,370 286,388 238,388 238,394 116,394 116,182 134,182 134,166 150,166 150,150 168,150 168,134 184,134 184,116"
          fill="#111111"
          stroke="#111111"
          strokeWidth="4"
          shapeRendering="crispEdges"
        />

        <g clipPath="url(#logo-core-clip)">
          {logoParticles.map((particle) => (
            <MotionRect
              key={`${particle.x}-${particle.y}`}
              x={particle.x}
              y={particle.y}
              width={particle.size}
              height={particle.size}
              fill={particle.color}
              filter="url(#logo-particle-glow)"
              shapeRendering="crispEdges"
              initial={
                reduceMotion
                  ? false
                  : {
                      opacity: 0.22,
                      x: 0,
                      y: 0,
                    }
              }
              animate={
                reduceMotion
                  ? { opacity: 0.58 }
                  : {
                      opacity: [0.18, 0.88, 0.28],
                      x: [0, particle.driftX, 0],
                      y: [0, particle.driftY, 0],
                    }
              }
              transition={
                reduceMotion
                  ? undefined
                  : {
                      duration: particle.duration,
                      delay: particle.delay,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }
              }
            />
          ))}
        </g>

        <g clipPath="url(#logo-core-clip)">
          <MotionG
            style={{
              x: rayX,
              y: rayY,
              scale: rayScale,
              rotate: rayRotate,
              transformBox: 'fill-box',
              transformOrigin: '50% 50%',
            }}
          >
            <image
              href={headerLogo}
              x="-10"
              y="20"
              width="500"
              height="500"
              preserveAspectRatio="xMidYMid meet"
            />
          </MotionG>
        </g>

        <rect x="104" y="250" width="12" height="110" fill="#c68cff" shapeRendering="crispEdges" />

        {microPixels.map((pixel) => (
          <rect
            key={`${pixel.x}-${pixel.y}`}
            x={pixel.x}
            y={pixel.y}
            width={pixel.size}
            height={pixel.size}
            fill={pixel.color}
            shapeRendering="crispEdges"
          />
        ))}
      </g>
    </svg>
  )
}
