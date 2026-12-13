import type { Tool } from '@/types/tool'

type BenchmarkBarProps = {
  tool: Tool
}

export default function BenchmarkBar({ tool }: BenchmarkBarProps) {
  const benchmark = tool.benchmark
  if (!benchmark) return null

  const toolWidth = Math.max(2, Math.min(100, benchmark.ratioPercent))

  return (
    <section className="rounded-xl border border-border/70 bg-card/55 p-5">
      <h2 className="text-sm font-bold">Benchmark</h2>
      <p className="mt-1 text-xs text-muted-foreground">{benchmark.metricLabel}</p>

      <div className="mt-4 space-y-3">
        <div>
          <div className="mb-1 flex items-center justify-between text-xs">
            <span className="font-medium">{tool.name}</span>
            <span className="text-muted-foreground">{benchmark.toolTime}</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-muted">
            <div className="h-full rounded-full bg-orange-500" style={{ width: `${toolWidth}%` }} />
          </div>
        </div>

        <div>
          <div className="mb-1 flex items-center justify-between text-xs">
            <span className="font-medium">{benchmark.originalName}</span>
            <span className="text-muted-foreground">{benchmark.originalTime}</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-muted">
            <div className="h-full w-full rounded-full bg-foreground/25" />
          </div>
        </div>
      </div>

      <p className="mt-3 text-[11px] text-muted-foreground">Menos tiempo = mejor.</p>
    </section>
  )
}
