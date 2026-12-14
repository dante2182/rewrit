'use client'

import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react'
import CommandSearch from '@/components/ui/CommandSearch'
import { filterTools } from '@/lib/filter-tools'
import type { Category, Language, Tool } from '@/types/tool'
import ToolsGrid from './ToolsGrid'

type ToolsExplorerProps = {
  tools: Tool[]
  categories: Category[]
  languages: Language[]
}

export default function ToolsExplorer({ tools, categories, languages }: ToolsExplorerProps) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const [language, setLanguage] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const deferredQuery = useDeferredValue(query)

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        inputRef.current?.focus()
      }

      if (event.key === 'Escape' && document.activeElement === inputRef.current) {
        inputRef.current?.blur()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const filteredTools = useMemo(
    () => filterTools(tools, { q: deferredQuery, category, language }),
    [tools, deferredQuery, category, language]
  )

  const hasFilters = Boolean(query || category || language)

  function clearFilters() {
    setQuery('')
    setCategory('')
    setLanguage('')
  }

  return (
    <section className="flex w-full flex-col items-center gap-6">
      <CommandSearch value={query} onChange={setQuery} inputRef={inputRef} className="max-w-2xl" />

      <div className="flex w-full max-w-4xl flex-col gap-3">
        <div
          role="group"
          aria-label="Filtrar por categoría"
          className="flex flex-wrap justify-center gap-2"
        >
          <FilterPill label="Todas" active={category === ''} onClick={() => setCategory('')} />
          {categories.map((item) => (
            <FilterPill
              key={item.slug}
              label={item.name}
              active={category === item.slug}
              onClick={() => setCategory(item.slug)}
            />
          ))}
        </div>

        <div
          role="group"
          aria-label="Filtrar por lenguaje"
          className="flex flex-wrap justify-center gap-2"
        >
          <FilterPill label="Todos" active={language === ''} onClick={() => setLanguage('')} />
          {languages.map((item) => (
            <FilterPill
              key={item.slug}
              label={item.name}
              active={language === item.slug}
              onClick={() => setLanguage(item.slug)}
            />
          ))}
        </div>
      </div>

      <div className="flex w-full max-w-4xl items-center justify-between gap-3 text-xs text-muted-foreground">
        <p aria-live="polite">
          {filteredTools.length} de {tools.length} herramientas
        </p>
        {hasFilters ? (
          <button
            type="button"
            onClick={clearFilters}
            className="cursor-pointer underline underline-offset-4 transition-colors hover:text-foreground"
          >
            Limpiar filtros
          </button>
        ) : null}
      </div>

      <ToolsGrid tools={filteredTools} />
    </section>
  )
}

type FilterPillProps = {
  label: string
  active: boolean
  onClick: () => void
}

function FilterPill({ label, active, onClick }: FilterPillProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
        active
          ? 'border-foreground bg-foreground text-background'
          : 'border-border bg-card text-muted-foreground hover:border-foreground/30 hover:text-foreground'
      }`}
    >
      {label}
    </button>
  )
}
