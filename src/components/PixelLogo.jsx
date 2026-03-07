const glyphs = {
  A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
  I: ['111', '010', '010', '010', '010', '010', '111'],
}

const variants = {
  header: {
    gap: '2px',
    widths: {
      A: '18px',
      I: '10px',
    },
  },
  hero: {
    gap: 'clamp(4px,0.55vw,7px)',
    widths: {
      A: 'clamp(92px,12vw,136px)',
      I: 'clamp(54px,7vw,76px)',
    },
  },
}

export default function PixelLogo({ variant = 'hero', className = '', ariaHidden = false }) {
  const config = variants[variant] ?? variants.hero

  return (
    <span className={`pixel-logo pixel-logo--${variant} ${className}`.trim()} aria-hidden={ariaHidden}>
      {Object.entries(glyphs).map(([letter, pattern]) => (
        <span
          key={letter}
          className={`pixel-logo__glyph pixel-logo__glyph--${letter.toLowerCase()}`}
          style={{
            gap: config.gap,
            gridTemplateColumns: `repeat(${pattern[0].length}, minmax(0, 1fr))`,
            width: config.widths[letter],
          }}
        >
          {pattern.flatMap((row) => row.split('')).map((cell, index) => (
            <span key={`${letter}-${index}`} className={`pixel-logo__cell ${cell === '1' ? 'is-on' : ''}`} />
          ))}
        </span>
      ))}
    </span>
  )
}
