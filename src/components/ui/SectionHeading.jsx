import Reveal from './Reveal'

export default function SectionHeading({ eyebrow, title, description, align = 'center', className = '' }) {
  const centered = align === 'center'

  return (
    <div className={`${centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'} ${className}`}>
      {eyebrow ? (
        <Reveal direction="up" duration={0.6}>
          <span
            className={`inline-flex items-center gap-3 text-[0.65rem] font-medium uppercase tracking-[0.38em] text-gold ${
              centered ? 'justify-center' : ''
            }`}
          >
            <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
            {eyebrow}
            {centered ? <span className="h-px w-8 bg-gold/60" aria-hidden="true" /> : null}
          </span>
        </Reveal>
      ) : null}

      <Reveal direction="up" delay={0.08}>
        <h2 className="mt-5 text-balance text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.08]">
          {title}
        </h2>
      </Reveal>

      {description ? (
        <Reveal direction="up" delay={0.16}>
          <p className="mt-5 text-[0.95rem] leading-relaxed text-cream/55 sm:text-base">{description}</p>
        </Reveal>
      ) : null}
    </div>
  )
}
