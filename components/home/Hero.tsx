import FilterBar from './FilterBar'

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="flex flex-1 flex-col items-center justify-center gap-8 py-16 text-center sm:py-24"
    >
      <div className="flex flex-col items-center gap-3">
        <h1
          id="hero-title"
          className="text-5xl font-bold tracking-tight text-balance sm:text-6xl lg:text-7xl"
        >
          REWRIT
        </h1>
        <p className="max-w-md text-base text-pretty text-muted-foreground sm:text-lg">
          Handpicked software rewritten in fast languages
        </p>
      </div>
      <FilterBar className="max-w-xl" />
    </section>
  )
}
