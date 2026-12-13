import { getLanguage } from '@/lib/tools'

type LanguageBadgeProps = {
  slug?: string
  className?: string
}

export default function LanguageBadge({ slug, className = '' }: LanguageBadgeProps) {
  const language = getLanguage(slug)
  if (!language) return null

  return (
    <span
      className={`shrink-0 rounded-md border px-2 py-1 text-[10px] font-semibold ${className}`}
      style={{
        color: language.accentColor,
        borderColor: language.badgeBorder,
        backgroundColor: language.badgeBg
      }}
    >
      {language.name}
    </span>
  )
}
