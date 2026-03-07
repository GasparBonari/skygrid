export default function SectionHeading({ eyebrow, title, copy }) {
  return (
    <div className="max-w-2xl">
      <p className="mb-4 font-[var(--font-display)] text-[11px] uppercase tracking-[0.25em] text-[#5a47ff]">
        {eyebrow}
      </p>
      <h2 className="text-[clamp(2rem,5vw,3.8rem)] font-black uppercase leading-[0.9] tracking-[-0.08em] text-[#111111]">
        {title}
      </h2>
      <p className="mt-5 max-w-xl text-base leading-7 text-[#363636] sm:text-lg">{copy}</p>
    </div>
  )
}
