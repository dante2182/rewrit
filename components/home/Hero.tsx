import { getCategories, getLanguages, getTools } from '@/lib/tools'
import ToolsExplorer from './ToolsExplorer'

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="flex w-full flex-col items-center gap-7 pt-12 pb-10 text-center sm:pt-16"
    >
      <div className="flex flex-col items-center gap-2">
        <h1 id="hero-title" className="text-5xl font-black tracking-tight text-balance sm:text-6xl">
          REWRIT
        </h1>
        <p className="text-base text-pretty text-muted-foreground sm:text-lg">
          Handpicked software rewritten in fast languages (Rust, Go, Zig)
        </p>
      </div>
      <ToolsExplorer tools={getTools()} categories={getCategories()} languages={getLanguages()} />
    </section>
  )
}
