export type Benchmark = {
  metricLabel: string
  toolTime: string
  originalTime: string
  originalName: string
  ratioPercent: number
}

export type ToolSpecs = {
  license?: string
  platforms?: string[]
  githubStars?: number | null
  repoUrl?: string
  websiteUrl?: string
}

export type Tool = {
  slug: string
  name: string
  /** Fallback logo (se usa en ambos temas si no hay variante específica). */
  logo?: string
  /** Logo para tema claro (fondo claro). */
  logoLight?: string
  /** Logo para tema oscuro (fondo oscuro). */
  logoDark?: string
  tagline: string
  description: string
  language?: string
  category: string
  replaces?: string[]
  speedupBadge?: string | null
  benchmark?: Benchmark | null
  advantages?: string[]
  specs?: ToolSpecs
  relatedSlugs?: string[]
}

export type Language = {
  slug: string
  name: string
  accentColor: string
  badgeBg: string
  badgeBorder: string
  description: string
}

export type Category = {
  slug: string
  name: string
  description: string
}
