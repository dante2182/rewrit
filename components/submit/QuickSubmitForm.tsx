'use client'

import { useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import Button from '@/components/ui/Button'

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error'

const inputClass =
  'h-10 w-full rounded-lg border border-border bg-background/40 px-3 text-sm outline-none placeholder:text-muted-foreground/70 focus:border-ring focus:ring-2 focus:ring-ring/30'

export default function QuickSubmitForm() {
  const [status, setStatus] = useState<SubmitStatus>('idle')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)

    const payload = {
      name: String(data.get('name') ?? '').trim(),
      repoUrl: String(data.get('repoUrl') ?? '').trim(),
      language: String(data.get('language') ?? '').trim(),
      replaces: String(data.get('replaces') ?? '').trim()
    }

    setStatus('submitting')

    try {
      const response = await fetch('/api/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

      if (!response.ok) throw new Error('Submission failed')

      form.reset()
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <form onSubmit={(event) => void handleSubmit(event)} className="space-y-4">
      <Field id="submit-name" label="Nombre">
        <input id="submit-name" name="name" required placeholder="ripgrep" className={inputClass} />
      </Field>

      <Field id="submit-repo" label="Repositorio">
        <input
          id="submit-repo"
          name="repoUrl"
          type="url"
          required
          placeholder="https://github.com/owner/repo"
          className={inputClass}
        />
      </Field>

      <Field id="submit-language" label="Lenguaje">
        <input
          id="submit-language"
          name="language"
          required
          placeholder="rust, go, zig…"
          className={inputClass}
        />
      </Field>

      <Field id="submit-replaces" label="¿Qué reemplaza?">
        <input
          id="submit-replaces"
          name="replaces"
          required
          placeholder="GNU grep, ack"
          className={inputClass}
        />
      </Field>

      <div className="flex items-center gap-3">
        <Button type="submit" disabled={status === 'submitting'}>
          {status === 'submitting' ? 'Enviando…' : 'Enviar propuesta'}
        </Button>
        {status === 'success' && (
          <p className="text-xs text-green-500">¡Gracias! Recibimos tu propuesta.</p>
        )}
        {status === 'error' && (
          <p className="text-xs text-red-500">No se pudo enviar. Intenta de nuevo.</p>
        )}
      </div>
    </form>
  )
}

type FieldProps = {
  id: string
  label: string
  children: ReactNode
}

function Field({ id, label, children }: FieldProps) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="text-xs font-medium text-muted-foreground">
        {label}
      </label>
      {children}
    </div>
  )
}
