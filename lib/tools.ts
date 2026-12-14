import categoriesData from '@/data/categories.json'
import languagesData from '@/data/languages.json'
import toolsData from '@/data/tools.json'
import type { Category, Language, Tool } from '@/types/tool'
import { filterTools } from './filter-tools'
import type { ToolFilters } from './filter-tools'

const tools: Tool[] = toolsData
const languages: Language[] = languagesData
const categories: Category[] = categoriesData

const toolsBySlug = new Map(tools.map((tool) => [tool.slug, tool]))
const languagesBySlug = new Map(languages.map((language) => [language.slug, language]))
const categoriesBySlug = new Map(categories.map((category) => [category.slug, category]))

export type { ToolFilters } from './filter-tools'
export { filterTools } from './filter-tools'

export function getTools(filters: ToolFilters = {}): Tool[] {
  return filterTools(tools, filters)
}

export function getCategories(): Category[] {
  return categories
}

export function getLanguages(): Language[] {
  return languages
}

export function getTool(slug: string): Tool | undefined {
  return toolsBySlug.get(slug)
}

export function getRelatedTools(tool: Tool): Tool[] {
  return (tool.relatedSlugs ?? [])
    .map((slug) => getTool(slug))
    .filter((item): item is Tool => item !== undefined)
}

export function getLanguage(slug?: string): Language | undefined {
  return slug ? languagesBySlug.get(slug) : undefined
}

export function getCategoryName(slug: string): string {
  return categoriesBySlug.get(slug)?.name ?? slug
}
