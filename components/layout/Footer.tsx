import Link from 'next/link'
import { GitHubIcon, XIcon } from '../icons/SocialIcons'

export default function Footer() {
  return (
    <footer className="w-full border-t border-border">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-6 text-sm text-muted-foreground">
        <p>© REWRIT. Todos los derechos reservados.</p>
        <div className="flex items-center gap-2">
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
        </div>
      </div>
    </footer>
  )
}
