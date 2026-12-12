import Link from 'next/link'

export default function Navbar() {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-neutral-800 bg-black/85 text-white backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-2xl font-bold">
          RW
        </Link>
        <nav className="flex items-center space-x-4 text-sm">
          <Link href="/">+ Submit App</Link>
          <a href="">Github</a>
          <a href="">X</a>
          <button type="button" aria-label="Cambiar tema" className="cursor-pointer">
            🌙
          </button>
        </nav>
      </div>
    </header>
  )
}
