import tools from '@/data/tools.json'
import languages from '@/data/languages.json'
import categories from '@/data/categories.json'

export default function ToolCard() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {tools.map((tool) => (
        <article
          key={tool.slug}
          className="group flex min-h-44 flex-col rounded-xl border border-border/70 bg-card/55 p-5 text-left"
        >
          <div className="mb-4 flex items-start justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <div className="min-w-0">
                <h2 className="truncate text-base font-bold tracking-tight text-foreground">
                  {tool.name}
                </h2>
                {tool.speedupBadge && (
                  <span className="mt-1 block text-[11px] font-bold text-orange-400">
                    {tool.speedupBadge}
                  </span>
                )}
              </div>
            </div>

            {tool.language &&
              (() => {
                const language = languages.find((item) => item.slug === tool.language)
                return (
                  <span
                    className="shrink-0 rounded-md border px-2 py-1 text-[10px] font-semibold"
                    style={{
                      color: language?.accentColor,
                      borderColor: language?.badgeBorder,
                      backgroundColor: language?.badgeBg
                    }}
                  >
                    {language?.name ?? tool.language}
                  </span>
                )
              })()}
          </div>

          <p className="mb-5 flex-1 text-sm leading-5 text-muted-foreground">{tool.tagline}</p>

          {tool.replaces && (
            <div className="mb-4 text-xs text-muted-foreground">
              Replaces:{' '}
              <span className="font-medium text-foreground/80">{tool.replaces.join(', ')}</span>
            </div>
          )}

          <div className="flex items-center gap-3 border-t border-border/70 pt-3 text-[11px] text-muted-foreground">
            {tool.specs?.githubStars && (
              <span className="inline-flex items-center gap-1">
                <span className="text-yellow-500">⭐</span>
                {(tool.specs.githubStars / 1000).toFixed(1)}k
              </span>
            )}
            <span>
              {categories.find((category) => category.slug === tool.category)?.name ??
                tool.category}
            </span>
          </div>
        </article>
      ))}
    </div>
  )
}
