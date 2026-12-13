import Link from 'next/link'
import { GitHubIcon, XIcon } from '../icons/SocialIcons'

export default function Footer() {
  return (
    <footer className="w-full border-t border-neutral-200">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-6 text-sm text-neutral-500">
        <p>© REWRIT. Todos los derechos reservados.</p>
        <div className="flex items-center space-x-4">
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
        </div>
      </div>
    </footer>
  )
}
