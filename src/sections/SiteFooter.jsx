export default function SiteFooter({ onNavigate, shellWidthClass = 'w-[min(92vw,1180px)]' }) {
  return (
    <footer className="relative mt-8 overflow-hidden border-t-4 border-black bg-[#111111] text-white">
      <div className="pixel-skyline h-16 w-full border-b-4 border-black" />
      <div className={`mx-auto grid ${shellWidthClass} gap-10 px-0 py-12 transition-[width] duration-300 lg:grid-cols-[1.2fr_0.8fr]`}>
        <div>
          <p className="font-[var(--font-display)] text-[11px] uppercase tracking-[0.22em] text-[#bfb4ff]">
            End your creative block
          </p>
          <h2 className="mt-6 max-w-3xl text-[clamp(2.3rem,5vw,5rem)] font-black uppercase leading-[0.9] tracking-[-0.08em]">
            Ship the retro future instead of another safe SaaS page
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-7 text-white/70">
            This build is already structured for a custom product launch: strong hero, animated story flow,
            proof section, pricing, FAQ, and a final call to action.
          </p>
        </div>

        <div className="flex flex-col items-start justify-between gap-8">
          <a
            href="#home"
            className="pixel-button bg-[linear-gradient(180deg,#7f80ff_0%,#6d59ff_52%,#f5a9db_100%)] px-5 py-4 font-[var(--font-display)] text-[10px] uppercase tracking-[0.16em] text-white"
            onClick={(event) => {
              event.preventDefault()
              onNavigate('#home')
            }}
          >
            Boot Homepage
          </a>

          <div className="grid grid-cols-2 gap-8 text-sm font-semibold uppercase text-white/70">
            <a href="#stack" onClick={(event) => {
              event.preventDefault()
              onNavigate('#stack')
            }}>Stack</a>
            <a href="#signal" onClick={(event) => {
              event.preventDefault()
              onNavigate('#signal')
            }}>Signal</a>
            <a href="#pricing" onClick={(event) => {
              event.preventDefault()
              onNavigate('#pricing')
            }}>Pricing</a>
            <a href="#home" onClick={(event) => {
              event.preventDefault()
              onNavigate('#home')
            }}>Top</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
