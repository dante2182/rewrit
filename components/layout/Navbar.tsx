import Link from 'next/link'
import { BorderBeam } from '../ui/border-beam'
import { GitHubIcon, XIcon } from '../icons/SocialIcons'
import { ThemeToggle } from './ThemeToggle'

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-2xl font-bold">
          RW
        </Link>
        <nav className="flex items-center gap-2 text-sm">
          <Link
            href="/"
            className="group relative isolate inline-flex rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <BorderBeam duration={6} className="z-20" />
            <span className="relative z-10 rounded-2xl bg-black px-3 py-1.5 font-bold whitespace-nowrap text-white">
              🚀 Contribuir
            </span>
          </Link>
          <Link
            href=""
            aria-label="GitHub"
            className="grid size-9 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-foreground/10 hover:text-foreground"
          >
            <GitHubIcon width={22} height={22} />
          </Link>
          <Link
            href=""
            aria-label="X"
            className="grid size-9 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-foreground/10 hover:text-foreground"
          >
            <XIcon width={20} height={20} />
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}
