export type Benchmark = {
  metricLabel: string
  toolTime: string
  originalTime: string
  originalName: string
  ratioPercent: number
}

export type InstallOption = {
  label: string
  command?: string
}

export type ToolSpecs = {
  license?: string
  platforms?: string[]
  githubStars?: number
  repoUrl?: string
  websiteUrl?: string
}

export type Tool = {
  slug: string
  name: string
  logo?: string
  tagline: string
  description: string
  language?: string
  category: string
  replaces?: string[]
  speedupBadge?: string
  benchmark?: Benchmark
  advantages?: string[]
  specs?: ToolSpecs
  install?: InstallOption[]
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
