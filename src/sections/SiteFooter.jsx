const skylineHeights = [4, 6, 8, 7, 5, 6, 8, 6, 5, 4, 6, 7, 8, 6, 5, 7, 6, 8, 7, 5, 6, 4, 6, 7, 5, 8, 6, 7, 8, 5, 6, 8, 7, 6, 8, 5]

const skylineCutouts = new Set([
  '2-6',
  '2-4',
  '4-5',
  '6-6',
  '6-3',
  '10-5',
  '12-6',
  '12-4',
  '15-5',
  '18-6',
  '18-3',
  '21-4',
  '23-5',
  '26-4',
  '28-6',
  '28-4',
  '31-5',
  '34-6',
  '34-3',
])

const floatingPixels = [
  { left: '7%', top: '22%' },
  { left: '17%', top: '14%' },
  { left: '29%', top: '24%' },
  { left: '45%', top: '16%' },
  { left: '58%', top: '22%' },
  { left: '71%', top: '14%' },
  { left: '83%', top: '20%' },
  { left: '94%', top: '14%' },
]

const skylineCells = skylineHeights.flatMap((height, columnIndex) =>
  Array.from({ length: 8 }, (_, rowIndex) => {
    const isFilled = rowIndex >= 8 - height && !skylineCutouts.has(`${columnIndex}-${rowIndex}`)

    return isFilled ? { x: columnIndex, y: rowIndex } : null
  }).filter(Boolean),
)

const sectionLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Process', href: '#stack' },
  { label: 'Coverage', href: '#signal' },
  { label: 'Plans', href: '#pricing' },
]

const stackItems = ['Roofs', 'Solar', 'Facades', 'Thermal']

export default function SiteFooter({ onNavigate, shellWidthClass = 'w-[calc(100vw-1.5rem)] max-w-[1180px]' }) {
  return (
    <footer className="relative mt-12 overflow-hidden text-white">
      <div className="relative h-[9.5rem] sm:h-[10.5rem]" aria-hidden="true">
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox={`0 0 ${skylineHeights.length} 8`}
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {skylineCells.map((cell) => (
            <rect
              key={`${cell.x}-${cell.y}`}
              x={cell.x}
              y={cell.y}
              width="1.02"
              height="1.02"
              fill="#111111"
              shapeRendering="crispEdges"
            />
          ))}
        </svg>

        {floatingPixels.map((pixel) => (
          <div
            key={`${pixel.left}-${pixel.top}`}
            className="absolute h-[1rem] w-[1rem] bg-[#111111] sm:h-[1.15rem] sm:w-[1.15rem]"
            style={pixel}
          />
        ))}
      </div>

      <div className="relative bg-[linear-gradient(180deg,#111111_0%,#111111_60%,#19152c_78%,#2a2451_100%)]">
        <div className="pointer-events-none absolute inset-0" />

        <div className={`relative mx-auto ${shellWidthClass} px-4 pb-14 pt-10 transition-[width] duration-300 sm:px-0 sm:pb-16 sm:pt-12`}>
          <div className="grid gap-10 lg:grid-cols-[1.3fr_auto] lg:items-start">
            <div>
              <p className="font-[var(--font-display)] text-[11px] uppercase tracking-[0.22em] text-[#bfb4ff]">
                Final checkpoint
              </p>
              <h2 className="mt-5 max-w-4xl text-[clamp(2.3rem,12vw,5.6rem)] font-black leading-[0.9] tracking-[-0.08em]">
                Book the next site sweep
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-7 text-white/72 sm:text-lg">
                Wrap the page with one clear action: schedule a drone inspection, compare plans, or return to mission control.
              </p>
            </div>

            <a
              href="#home"
              className="pixel-button w-full justify-center bg-[linear-gradient(180deg,#8d8fff_0%,#8f6cff_48%,#d77eff_100%)] px-6 py-4 font-[var(--font-display)] text-[10px] uppercase tracking-[0.16em] sm:w-fit"
              onClick={(event) => {
                event.preventDefault()
                onNavigate('#home')
              }}
            >
              <span className="text-[#f4f1eb]">Open Mission</span>
            </a>
          </div>

          <div className="mt-14 grid gap-10 border-t border-white/10 pt-10 sm:mt-16 sm:grid-cols-2 sm:gap-12 sm:pt-12 lg:grid-cols-[1.4fr_0.9fr_0.9fr]">
            <div className="max-w-sm">
              <div className="flex items-center gap-4">
                <img src="/icon.png" alt="" aria-hidden="true" className="h-12 w-12 object-contain sm:h-14 sm:w-14" />
                <p className="font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.8rem)] leading-none tracking-[-0.06em] text-[#f4f1eb]">
                  SkyGrid Ops
                </p>
              </div>
              <p className="mt-8 text-base leading-8 text-white/70">
                SkyGrid helps property, energy, and logistics teams inspect hard-to-reach assets without scaffolding, shutdowns, or blurry documentation.
              </p>
            </div>

            <div className="text-center lg:text-left">
              <p className="font-[var(--font-display)] text-[11px] uppercase tracking-[0.2em] text-white/38">
                Sections
              </p>
              <div className="mt-6 grid justify-center gap-4 lg:justify-start">
                {sectionLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="mx-auto w-fit font-[var(--font-display)] text-[1rem] uppercase tracking-[-0.03em] text-[#f4f1eb] transition-colors duration-200 hover:text-[#bfb4ff] sm:text-[1.1rem] lg:mx-0"
                    onClick={(event) => {
                      event.preventDefault()
                      onNavigate(link.href)
                    }}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="text-center lg:text-left">
              <p className="font-[var(--font-display)] text-[11px] uppercase tracking-[0.2em] text-white/38">
                Coverage
              </p>
              <div className="mt-6 grid justify-center gap-4 lg:justify-start">
                {stackItems.map((item) => (
                  <p
                    key={item}
                    className="mx-auto w-fit font-[var(--font-display)] text-[1rem] uppercase tracking-[-0.03em] text-[#f4f1eb] sm:text-[1.1rem] lg:mx-0"
                  >
                    {item}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
