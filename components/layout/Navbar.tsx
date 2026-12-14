import Link from 'next/link'
import ContributeButton from '@/components/submit/ContributeButton'
import { ThemeToggle } from './ThemeToggle'
import SocialLinks from './SocialLinks'

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-2xl font-bold">
          RW
        </Link>
        <nav className="flex items-center gap-2 text-sm">
          <ContributeButton />
          <SocialLinks />
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}
