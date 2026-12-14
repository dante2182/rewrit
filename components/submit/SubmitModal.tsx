'use client'

import { useState } from 'react'
import Modal from '@/components/ui/Modal'
import GithubContributeTab from './GithubContributeTab'
import QuickSubmitForm from './QuickSubmitForm'

type SubmitMode = 'quick' | 'github'

type SubmitModalProps = {
  open: boolean
  onClose: () => void
}

const modes: { id: SubmitMode; label: string }[] = [
  { id: 'quick', label: 'Envío rápido' },
  { id: 'github', label: 'Contribuir con PR' }
]

export default function SubmitModal({ open, onClose }: SubmitModalProps) {
  const [mode, setMode] = useState<SubmitMode>('quick')

  return (
    <Modal open={open} onClose={onClose} title="Enviar una herramienta">
      <p className="mb-4 text-sm text-muted-foreground">
        ¿Conoces una alternativa más rápida? Compártela con la comunidad.
      </p>

      <div role="tablist" aria-label="Método de envío" className="mb-4 flex flex-wrap gap-1">
        {modes.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            id={`submit-tab-${item.id}`}
            aria-selected={mode === item.id}
            aria-controls="submit-panel"
            onClick={() => setMode(item.id)}
            className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              mode === item.id
                ? 'bg-foreground text-background'
                : 'text-muted-foreground hover:bg-foreground/10 hover:text-foreground'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div role="tabpanel" id="submit-panel" aria-labelledby={`submit-tab-${mode}`}>
        {mode === 'quick' ? <QuickSubmitForm /> : <GithubContributeTab />}
      </div>
    </Modal>
  )
}
