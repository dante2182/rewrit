'use client'

import { useEffect, useState } from 'react'
import Button from '@/components/ui/Button'
import type { InstallOption } from '@/types/tool'
import { copyToClipboard } from '@/utils/clipboard'

type InstallCommandBoxProps = {
  install: InstallOption[]
}

type CopyFeedback = 'idle' | 'copied' | 'error'

export default function InstallCommandBox({ install }: InstallCommandBoxProps) {
  const [active, setActive] = useState(0)
  const [feedback, setFeedback] = useState<CopyFeedback>('idle')

  useEffect(() => {
    if (feedback === 'idle') return

    const timer = setTimeout(() => setFeedback('idle'), 1500)
    return () => clearTimeout(timer)
  }, [feedback])

  if (install.length === 0) return null

  const current = install[active] ?? install[0]
  const copyLabel = feedback === 'copied' ? 'Copiado' : feedback === 'error' ? 'Error' : 'Copiar'

  async function handleCopy() {
    const command = current.command
    if (!command) return

    const ok = await copyToClipboard(command)
    setFeedback(ok ? 'copied' : 'error')
  }

  return (
    <section className="rounded-xl border border-border/70 bg-card/55 p-5">
      <h2 className="mb-3 text-sm font-bold">Instalación</h2>

      <div role="tablist" aria-label="Métodos de instalación" className="mb-3 flex flex-wrap gap-1">
        {install.map((option, index) => (
          <button
            key={option.label}
            type="button"
            role="tab"
            id={`install-tab-${index}`}
            aria-selected={index === active}
            aria-controls="install-panel"
            onClick={() => {
              setActive(index)
              setFeedback('idle')
            }}
            className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              index === active
                ? 'bg-foreground text-background'
                : 'text-muted-foreground hover:bg-foreground/10 hover:text-foreground'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id="install-panel"
        aria-labelledby={`install-tab-${active}`}
        className="rounded-lg border border-border/70 bg-background/40 p-3"
      >
        {current.command ? (
          <div className="flex items-center gap-3">
            <code className="min-w-0 flex-1 font-mono text-xs break-all">{current.command}</code>
            <Button size="sm" variant="secondary" onClick={() => void handleCopy()}>
              {copyLabel}
            </Button>
          </div>
        ) : (
          <p className="text-xs text-muted-foreground">Comando no disponible.</p>
        )}
      </div>
    </section>
  )
}
