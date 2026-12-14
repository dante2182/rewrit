import type { RefObject } from 'react'

type CommandSearchProps = {
  className?: string
  value: string
  onChange: (value: string) => void
  inputRef?: RefObject<HTMLInputElement | null>
}

export default function CommandSearch({
  className = '',
  value,
  onChange,
  inputRef
}: CommandSearchProps) {
  return (
    <div className={`group relative w-full ${className}`}>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-foreground"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </svg>

      <input
        ref={inputRef}
        id="search"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label="Buscar herramientas"
        placeholder="Busca una herramienta o qué reemplaza"
        autoComplete="off"
        spellCheck={false}
        enterKeyHint="search"
        className="h-14 w-full rounded-xl border border-border bg-card pr-20 pl-11 text-sm transition-all outline-none placeholder:text-muted-foreground/70 hover:border-foreground/20 focus:border-ring focus:ring-2 focus:ring-ring/30"
      />

      <kbd className="pointer-events-none absolute top-1/2 right-3 hidden -translate-y-1/2 items-center gap-1 rounded-md border border-border bg-muted px-2 py-1 text-[10px] font-medium tracking-wide text-muted-foreground shadow-sm sm:flex">
        <span>CTRL</span>
        <span className="text-muted-foreground/60">+</span>
        <span>K</span>
      </kbd>
    </div>
  )
}
