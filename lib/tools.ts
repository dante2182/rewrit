import categoriesData from '@/data/categories.json'
import languagesData from '@/data/languages.json'
import toolsData from '@/data/tools.json'
import type { Category, Language, Tool } from '@/types/tool'

const tools: Tool[] = toolsData
const languages: Language[] = languagesData
const categories: Category[] = categoriesData

const languagesBySlug = new Map(languages.map((language) => [language.slug, language]))
const categoriesBySlug = new Map(categories.map((category) => [category.slug, category]))

export type ToolFilters = {
  q?: string
  category?: string
  language?: string
}

export function getTools({ q, category, language }: ToolFilters = {}): Tool[] {
  const term = q?.trim().toLowerCase()

  return tools.filter((tool) => {
    if (category && tool.category !== category) return false
    if (language && tool.language !== language) return false
    if (!term) return true

    const haystack = [tool.name, tool.tagline, tool.description, ...(tool.replaces ?? [])]
      .join(' ')
      .toLowerCase()

    return haystack.includes(term)
  })
}

export function getTool(slug: string): Tool | undefined {
  return tools.find((tool) => tool.slug === slug)
}

export function getLanguage(slug?: string): Language | undefined {
  return slug ? languagesBySlug.get(slug) : undefined
}

export function getCategoryName(slug: string): string {
  return categoriesBySlug.get(slug)?.name ?? slug
}
