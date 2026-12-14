import type { Tool } from '@/types/tool'

type ToolAboutProps = {
  tool: Tool
}

export default function ToolAbout({ tool }: ToolAboutProps) {
  return (
    <section aria-labelledby="about-title" className="space-y-4">
      <h2 id="about-title" className="text-sm font-bold">
        Sobre la herramienta
      </h2>
      <p className="text-sm leading-7 text-muted-foreground">{tool.description}</p>

      {tool.advantages?.length ? (
        <ul className="space-y-2 text-sm text-muted-foreground">
          {tool.advantages.map((advantage) => (
            <li key={advantage} className="flex gap-2">
              <span aria-hidden="true" className="mt-0.5 text-orange-400">
                •
              </span>
              <span>{advantage}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  )
}
