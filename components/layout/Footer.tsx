export default function Footer() {
  return (
    <footer className="w-full border-t border-neutral-200">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-6 text-sm text-neutral-500">
        <p>© REWRIT. Todos los derechos reservados.</p>
        <div className="flex items-center space-x-4">
          <a href="" target="_blank" rel="noopener noreferrer" className="hover:text-neutral-900">
            GitHub
          </a>
          <a href="" target="_blank" rel="noopener noreferrer" className="hover:text-neutral-900">
            X
          </a>
        </div>
      </div>
    </footer>
  )
}
