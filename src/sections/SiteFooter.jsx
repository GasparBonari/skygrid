import PixelLogo from '../components/PixelLogo'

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

const sectionLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Stack', href: '#stack' },
  { label: 'Signal', href: '#signal' },
  { label: 'Pricing', href: '#pricing' },
]

const stackItems = ['React', 'Vite', 'Motion', 'Tailwind']

export default function SiteFooter({ onNavigate, shellWidthClass = 'w-[min(92vw,1180px)]' }) {
  return (
    <footer className="relative mt-12 overflow-hidden text-white">
      <div className="relative h-[9.5rem] sm:h-[10.5rem]" aria-hidden="true">
        <div
          className="absolute inset-0 grid"
          style={{
            gridTemplateColumns: `repeat(${skylineHeights.length}, minmax(0, 1fr))`,
            gridTemplateRows: 'repeat(8, minmax(0, 1fr))',
          }}
        >
          {skylineHeights.flatMap((height, columnIndex) =>
            Array.from({ length: 8 }, (_, rowIndex) => {
              const isFilled = rowIndex >= 8 - height && !skylineCutouts.has(`${columnIndex}-${rowIndex}`)

              return (
                <div
                  key={`${columnIndex}-${rowIndex}`}
                  className={isFilled ? 'bg-[#111111]' : 'bg-transparent'}
                />
              )
            }),
          )}
        </div>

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

        <div className={`relative mx-auto ${shellWidthClass} px-4 pb-16 pt-12 transition-[width] duration-300 sm:px-0`}>
          <div className="grid gap-10 lg:grid-cols-[1.3fr_auto] lg:items-start">
            <div>
              <p className="font-[var(--font-display)] text-[11px] uppercase tracking-[0.22em] text-[#bfb4ff]">
                Final checkpoint
              </p>
              <h2 className="mt-5 max-w-4xl text-[clamp(2.8rem,6vw,5.6rem)] font-black leading-[0.9] tracking-[-0.08em]">
                End Your Creative Block
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-7 text-white/72 sm:text-lg">
                Finish with a dense black outro, one clear CTA, and a pixel skyline that feels like the page is
                dissolving into the final screen.
              </p>
            </div>

            <a
              href="#home"
              className="pixel-button w-fit bg-[linear-gradient(180deg,#8d8fff_0%,#8f6cff_48%,#d77eff_100%)] px-6 py-4 font-[var(--font-display)] text-[10px] uppercase tracking-[0.16em]"
              onClick={(event) => {
                event.preventDefault()
                onNavigate('#home')
              }}
            >
              <span className="text-[#f4f1eb]">Boot Homepage</span>
            </a>
          </div>

          <div className="mt-16 grid gap-12 border-t border-white/10 pt-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.9fr_0.9fr]">
            <div className="max-w-sm">
              <div className="flex items-end gap-4">
                <PixelLogo variant="header" className="translate-y-[-2px]" ariaHidden />
                <p className="font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.8rem)] leading-none tracking-[-0.06em] text-[#f4f1eb]">
                  PXL Studio
                </p>
              </div>
              <p className="mt-8 text-base leading-8 text-white/70">
                The whole build stays consistent because the footer keeps the same rules: sharp borders, pixel rhythm,
                and one strong path back to the start.
              </p>
            </div>

            <div>
              <p className="font-[var(--font-display)] text-[11px] uppercase tracking-[0.2em] text-white/38">
                Sections
              </p>
              <div className="mt-6 grid gap-4">
                {sectionLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="w-fit font-[var(--font-display)] text-[1.1rem] uppercase tracking-[-0.03em] text-[#f4f1eb] transition-colors duration-200 hover:text-[#bfb4ff]"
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

            <div>
              <p className="font-[var(--font-display)] text-[11px] uppercase tracking-[0.2em] text-white/38">
                Stack
              </p>
              <div className="mt-6 grid gap-4">
                {stackItems.map((item) => (
                  <p
                    key={item}
                    className="font-[var(--font-display)] text-[1.1rem] uppercase tracking-[-0.03em] text-[#f4f1eb]"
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
