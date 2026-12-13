import Link from 'next/link'
import { BorderBeam } from '../ui/border-beam'
import { GitHubIcon, XIcon } from '../icons/SocialIcons'

export default function Navbar() {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-neutral-800 bg-black/85 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-2xl font-bold">
          RW
        </Link>
        <nav className="flex items-center space-x-4 text-sm">
          <Link
            href="/"
            className="group relative isolate inline-flex rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/40"
          >
            <BorderBeam duration={6} className="z-20" />
            <span className="relative z-10 rounded-2xl bg-black px-2 py-1 font-bold">
              🚀 Contribuir
            </span>
          </Link>
          <Link href="">
            <div className="cursor-pointer rounded-sm p-1 duration-100 hover:bg-neutral-500 hover:text-white dark:text-gray-400 dark:hover:bg-neutral-700">
              <GitHubIcon width={25} />
            </div>
          </Link>
          <Link href="">
            <div className="cursor-pointer rounded-sm p-1 duration-100 hover:bg-neutral-500 hover:text-white dark:text-gray-400 dark:hover:bg-neutral-700">
              <XIcon width={25} />
            </div>
          </Link>
          <button type="button" aria-label="Cambiar tema" className="cursor-pointer">
            🌙
          </button>
        </nav>
      </div>
    </header>
  )
}
