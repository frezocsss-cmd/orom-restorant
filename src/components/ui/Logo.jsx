export default function Logo({ onClick }) {
  return (
    <a
      href="#home"
      onClick={onClick}
      aria-label="Orom Restoran — bosh sahifa"
      className="group inline-flex items-center gap-3"
    >
      <span className="relative grid h-10 w-10 place-items-center rounded-full border border-gold/45 transition-colors duration-500 group-hover:border-gold sm:h-11 sm:w-11">
        <span className="absolute inset-[3px] rounded-full border border-gold/15" aria-hidden="true" />
        <span className="font-display text-lg gold-text">O</span>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.05rem] tracking-[0.26em] text-cream">OROM</span>
        <span className="mt-1 text-[0.5rem] uppercase tracking-[0.42em] text-mist">Restoran</span>
      </span>
    </a>
  )
}
