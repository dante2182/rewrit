'use client'

import { useEffect, useState } from 'react'
import Button from '@/components/ui/Button'
import { copyToClipboard } from '@/utils/clipboard'

type CopyFeedback = 'idle' | 'copied' | 'error'

const TEMPLATE = `{
  "slug": "my-tool",
  "name": "My Tool",
  "logo": "/logos/my-tool.svg",
  "tagline": "Una frase corta que explique qué hace.",
  "description": "Descripción detallada de la herramienta y por qué es más rápida.",
  "language": "rust",
  "category": "cli-terminal",
  "replaces": ["Herramienta original"],
  "speedupBadge": "10x más rápido",
  "advantages": ["Ventaja 1", "Ventaja 2"],
  "specs": {
    "license": "MIT",
    "platforms": ["Linux", "macOS", "Windows"],
    "githubStars": 0,
    "repoUrl": "https://github.com/owner/my-tool",
    "websiteUrl": "https://example.com"
  },
  "install": [{ "label": "Homebrew", "command": "brew install my-tool" }],
  "relatedSlugs": []
}`

const steps = [
  'Haz fork del repositorio y crea una rama para tu herramienta.',
  'Agrega la entrada en data/tools.json y el logo en public/logos/.',
  'Abre un Pull Request con la plantilla de abajo.'
]

export default function GithubContributeTab() {
  const [feedback, setFeedback] = useState<CopyFeedback>('idle')

  useEffect(() => {
    if (feedback === 'idle') return

    const timer = setTimeout(() => setFeedback('idle'), 1500)
    return () => clearTimeout(timer)
  }, [feedback])

  const copyLabel = feedback === 'copied' ? 'Copiado' : feedback === 'error' ? 'Error' : 'Copiar'

  async function handleCopy() {
    const ok = await copyToClipboard(TEMPLATE)
    setFeedback(ok ? 'copied' : 'error')
  }

  return (
    <div className="space-y-4">
      <ol className="list-decimal space-y-1.5 pl-5 text-sm text-muted-foreground">
        {steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>

      <div className="rounded-lg border border-border/70 bg-background/40">
        <div className="flex items-center justify-between gap-3 border-b border-border/70 px-3 py-2">
          <span className="font-mono text-[11px] text-muted-foreground">data/tools.json</span>
          <Button size="sm" variant="secondary" onClick={() => void handleCopy()}>
            {copyLabel}
          </Button>
        </div>
        <pre className="overflow-x-auto p-3 text-xs leading-5">
          <code>{TEMPLATE}</code>
        </pre>
      </div>
    </div>
  )
}
