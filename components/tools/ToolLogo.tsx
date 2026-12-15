import Image from 'next/image'
import type { Tool } from '@/types/tool'

type ToolLogoProps = {
  tool: Pick<Tool, 'name' | 'logo' | 'logoLight' | 'logoDark'>
  size: number
  alt?: string
  className?: string
}

function resolveLogo(tool: Pick<Tool, 'logo' | 'logoLight' | 'logoDark'>) {
  const light = tool.logoLight ?? tool.logo ?? tool.logoDark
  const dark = tool.logoDark ?? tool.logo ?? tool.logoLight
  return { light, dark }
}

export default function ToolLogo({ tool, size, alt = '', className = '' }: ToolLogoProps) {
  const { light, dark } = resolveLogo(tool)

  if (!light && !dark) return null

  if (!light || !dark || light === dark) {
    const src = (light ?? dark) as string
    return (
      <Image src={src} alt={alt} width={size} height={size} unoptimized className={className} />
    )
  }

  return (
    <>
      <Image
        src={light}
        alt={alt}
        width={size}
        height={size}
        unoptimized
        className={`${className} dark:hidden`}
      />
      <Image
        src={dark}
        alt={alt}
        width={size}
        height={size}
        unoptimized
        className={`${className} hidden dark:block`}
      />
    </>
  )
}
