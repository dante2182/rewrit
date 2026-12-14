export type SocialIcon = 'github' | 'x'

export type SocialLink = {
  label: string
  href: string
  icon: SocialIcon
}

export const socialLinks: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/dante2182/rewrit', icon: 'github' },
  { label: 'X', href: 'https://x.com/dani218002', icon: 'x' }
]
