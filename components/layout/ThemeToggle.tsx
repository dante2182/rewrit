'use client'

import { useTheme } from 'next-themes'
import { MoonIcon, SunIcon } from '../icons/ToggleIcons'

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <button
      type="button"
      aria-label="Cambiar tema"
      title="Cambiar tema"
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
      className="grid size-9 cursor-pointer place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-foreground/10 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      <SunIcon width={20} height={20} className="hidden dark:block" />
      <MoonIcon width={20} height={20} className="block dark:hidden" />
    </button>
  )
}
