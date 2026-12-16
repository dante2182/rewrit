import { getLanguage } from '@/lib/tools'
import type { Tool } from '@/types/tool'
import { formatStars } from '@/utils/format'

type ToolSpecsCardProps = {
  tool: Tool
}

export default function ToolSpecsCard({ tool }: ToolSpecsCardProps) {
  const rows = [
    { label: 'Lenguaje', value: getLanguage(tool.language)?.name },
    { label: 'Licencia', value: tool.specs?.license },
    { label: 'Plataformas', value: tool.specs?.platforms?.join(' · ') },
    { label: 'Reemplaza', value: tool.replaces?.join(', ') },
    {
      label: 'Estrellas',
      value: typeof tool.specs?.githubStars === 'number'
        ? formatStars(tool.specs.githubStars)
        : undefined
    }
  ].filter((row): row is { label: string; value: string } => Boolean(row.value))

  return (
    <aside className="rounded-xl border border-border/70 bg-card/55 p-5">
      <h2 className="mb-2 text-sm font-bold">Especificaciones</h2>
      <dl className="divide-y divide-border/70">
        {rows.map((row) => (
          <SpecRow key={row.label} {...row} />
        ))}
      </dl>
    </aside>
  )
}

type SpecRowProps = {
  label: string
  value: string
}

function SpecRow({ label, value }: SpecRowProps) {
  return (
    <div className="flex justify-between gap-4 py-2 text-sm">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right font-medium">{value}</dd>
    </div>
  )
}
