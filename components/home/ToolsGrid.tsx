import ToolCard from '@/components/tools/ToolCard'
import type { Tool } from '@/types/tool'

type ToolsGridProps = {
  tools: Tool[]
}

export default function ToolsGrid({ tools }: ToolsGridProps) {
  if (tools.length === 0) {
    return (
      <p className="py-16 text-center text-sm text-muted-foreground">
        No hay herramientas que coincidan con tu búsqueda.
      </p>
    )
  }

  return (
    <section
      aria-label="Herramientas"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
    >
      {tools.map((tool) => (
        <ToolCard key={tool.slug} tool={tool} />
      ))}
    </section>
  )
}
