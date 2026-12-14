import type { Tool } from '@/types/tool'

export type ToolFilters = {
  q?: string
  category?: string
  language?: string
}

function normalize(value: string): string {
  return value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}

export function filterTools(tools: Tool[], filters: ToolFilters = {}): Tool[] {
  const { q, category, language } = filters
  const term = q ? normalize(q.trim()) : ''

  return tools.filter((tool) => {
    if (category && tool.category !== category) return false
    if (language && tool.language !== language) return false
    if (!term) return true

    const haystack = [tool.name, tool.tagline, tool.description, ...(tool.replaces ?? [])]
      .join(' ')
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()

    return haystack.includes(term)
  })
}
