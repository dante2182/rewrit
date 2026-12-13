import FilterBar from './FilterBar'

export default function Hero() {
  return (
    <div className="flex h-screen flex-col items-center justify-center">
      <h1 className="text-6xl font-bold">REWRIT</h1>
      <span className="text-lg">Handpicked software rewritten in fast languages</span>
      <FilterBar />
    </div>
  )
}
