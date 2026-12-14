import Image from 'next/image'
import { ViewTransition } from 'react'
import type { Tool } from '@/types/tool'
import LanguageBadge from './LanguageBadge'

type ToolHeaderProps = {
  tool: Tool
}

export default function ToolHeader({ tool }: ToolHeaderProps) {
  return (
    <header className="flex items-start gap-4 border-b border-border/70 pb-8">
      <ViewTransition name={`tool-logo-${tool.slug}`} share="morph" default="none">
        <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl border border-border/70 bg-background/40 p-3">
          {tool.logo ? (
            <Image
              src={tool.logo}
              alt={`Logo de ${tool.name}`}
              width={40}
              height={40}
              unoptimized
              className="size-full object-contain"
            />
          ) : (
            <span aria-hidden="true" className="text-xl font-bold text-orange-400">
              {tool.name.charAt(0)}
            </span>
          )}
        </div>
      </ViewTransition>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <ViewTransition name={`tool-name-${tool.slug}`} share="morph" default="none">
            <h1 className="text-3xl font-black tracking-tight">{tool.name}</h1>
          </ViewTransition>
          <LanguageBadge slug={tool.language} />
          {tool.speedupBadge && (
            <span className="rounded-md bg-orange-500/10 px-2 py-1 text-[10px] font-bold text-orange-400">
              {tool.speedupBadge}
            </span>
          )}
        </div>

        <p className="mt-2 text-muted-foreground">{tool.tagline}</p>

        <div className="mt-4 flex flex-wrap gap-3 text-sm">
          {tool.specs?.repoUrl && (
            <a
              href={tool.specs.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:underline"
            >
              Repositorio
            </a>
          )}
          {tool.specs?.websiteUrl && (
            <a
              href={tool.specs.websiteUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:underline"
            >
              Sitio web
            </a>
          )}
        </div>
      </div>
    </header>
  )
}
