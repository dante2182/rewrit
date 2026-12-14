import type { ComponentType, SVGProps } from 'react'
import { GitHubIcon, XIcon } from '@/components/icons/SocialIcons'
import { socialLinks } from '@/lib/site-config'
import type { SocialIcon } from '@/lib/site-config'

const icons: Record<
  SocialIcon,
  { Component: ComponentType<SVGProps<SVGSVGElement>>; size: number }
> = {
  github: { Component: GitHubIcon, size: 22 },
  x: { Component: XIcon, size: 20 }
}

type SocialLinksProps = {
  className?: string
}

export default function SocialLinks({ className = 'gap-2' }: SocialLinksProps) {
  return (
    <div className={`flex items-center ${className}`}>
      {socialLinks.map(({ label, href, icon }) => {
        const { Component, size } = icons[icon]

        return (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="grid size-9 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-foreground/10 hover:text-foreground"
          >
            <Component width={size} height={size} />
          </a>
        )
      })}
    </div>
  )
}
