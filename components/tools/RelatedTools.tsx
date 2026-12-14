import type { Tool } from '@/types/tool'
import ToolCard from './ToolCard'

type RelatedToolsProps = {
  tools: Tool[]
}

export default function RelatedTools({ tools }: RelatedToolsProps) {
  if (tools.length === 0) return null

  return (
    <section aria-labelledby="related-title" className="space-y-4">
      <h2 id="related-title" className="text-sm font-bold">
        Alternativas relacionadas
      </h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {tools.map((tool) => (
          <ToolCard key={tool.slug} tool={tool} headingAs="h3" />
        ))}
      </div>
    </section>
  )
}
