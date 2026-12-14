import Image from 'next/image'
import Link from 'next/link'
import { ViewTransition } from 'react'
import { getCategoryName } from '@/lib/tools'
import type { Tool } from '@/types/tool'
import { formatStars } from '@/utils/format'
import LanguageBadge from './LanguageBadge'

type ToolCardProps = {
  tool: Tool
  /** Nivel de encabezado del nombre, según el contexto donde se renderice. */
  headingAs?: 'h2' | 'h3'
}

export default function ToolCard({ tool, headingAs: Heading = 'h2' }: ToolCardProps) {
  return (
    <article className="group relative flex min-h-44 flex-col rounded-xl border border-border/70 bg-card/55 p-5 text-left">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <ViewTransition name={`tool-logo-${tool.slug}`} share="morph" default="none">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-border/70 bg-background/40 p-2">
              {tool.logo ? (
                <Image
                  src={tool.logo}
                  alt=""
                  width={32}
                  height={32}
                  unoptimized
                  className="size-full object-contain"
                />
              ) : (
                <span aria-hidden="true" className="text-sm font-bold text-orange-400">
                  {tool.name.charAt(0)}
                </span>
              )}
            </div>
          </ViewTransition>

          <div className="min-w-0">
            <ViewTransition name={`tool-name-${tool.slug}`} share="morph" default="none">
              <Heading className="truncate text-base font-bold tracking-tight text-foreground">
                <Link href={`/tools/${tool.slug}`} className="after:absolute after:inset-0">
                  {tool.name}
                </Link>
              </Heading>
            </ViewTransition>
            {tool.speedupBadge && (
              <span className="mt-1 block text-[11px] font-bold text-orange-400">
                {tool.speedupBadge}
              </span>
            )}
          </div>
        </div>

        <LanguageBadge slug={tool.language} />
      </div>

      <p className="mb-5 flex-1 text-sm leading-5 text-muted-foreground">{tool.tagline}</p>

      {tool.replaces?.length ? (
        <div className="mb-4 text-xs text-muted-foreground">
          Replaces:{' '}
          <span className="font-medium text-foreground/80">{tool.replaces.join(', ')}</span>
        </div>
      ) : null}

      <div className="flex items-center gap-3 border-t border-border/70 pt-3 text-[11px] text-muted-foreground">
        {tool.specs?.githubStars !== undefined && (
          <span>⭐ {formatStars(tool.specs.githubStars)}</span>
        )}
        <span>{getCategoryName(tool.category)}</span>
      </div>
    </article>
  )
}
