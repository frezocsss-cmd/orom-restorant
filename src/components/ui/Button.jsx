const base =
  'group/btn relative inline-flex items-center justify-center gap-2.5 rounded-full text-[0.75rem] font-medium uppercase tracking-[0.18em] transition-all duration-300 active:translate-y-0 disabled:pointer-events-none disabled:opacity-40'

const sizes = {
  sm: 'px-5 py-2.5',
  md: 'px-6 py-3',
  lg: 'px-7 py-3.5 sm:px-8 sm:py-4',
}

const variants = {
  primary:
    'bg-gold text-ink shadow-[0_10px_30px_-18px_rgba(214,173,96,0.9)] hover:-translate-y-0.5 hover:bg-gold-soft hover:shadow-[0_18px_45px_-18px_rgba(214,173,96,0.75)]',
  outline:
    'border border-cream/20 text-cream/90 hover:-translate-y-0.5 hover:border-gold/70 hover:text-gold',
  subtle:
    'bg-cream/5 text-cream/85 border border-cream/10 hover:-translate-y-0.5 hover:border-gold/40 hover:text-gold',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  className = '',
  icon = null,
  ...rest
}) {
  const classes = `${base} ${sizes[size] ?? sizes.md} ${variants[variant] ?? variants.primary} ${className}`
  const content = (
    <>
      <span>{children}</span>
      {icon ? <span className="transition-transform duration-300 group-hover/btn:translate-x-1">{icon}</span> : null}
    </>
  )

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {content}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  )
}
