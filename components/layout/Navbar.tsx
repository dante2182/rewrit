import Link from 'next/link'
import { GitHubIcon, XIcon } from '../icons/SocialIcons'

export default function Navbar() {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-neutral-800 bg-black/85 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-2xl font-bold">
          RW
        </Link>
        <nav className="flex items-center space-x-4 text-sm">
          <Link href="/" className="relative isolate inline-flex overflow-hidden rounded-sm p-px">
            <span className="absolute -inset-full animate-[spin_5s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_0deg,transparent_285deg,#fff_340deg,transparent_360deg)]" />
            <span className="relative z-10 rounded-sm bg-black px-2 py-1 font-bold">
              + Contribuir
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
