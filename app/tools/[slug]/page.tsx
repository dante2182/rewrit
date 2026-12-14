import Link from 'next/link'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import BenchmarkBar from '@/components/tools/BenchmarkBar'
import RelatedTools from '@/components/tools/RelatedTools'
import ToolAbout from '@/components/tools/ToolAbout'
import ToolHeader from '@/components/tools/ToolHeader'
import ToolSpecsCard from '@/components/tools/ToolSpecsCard'
import { getRelatedTools, getTool, getTools } from '@/lib/tools'

type ToolPageProps = PageProps<'/tools/[slug]'>

export function generateStaticParams(): { slug: string }[] {
  return getTools().map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: ToolPageProps): Promise<Metadata> {
  const { slug } = await params
  const tool = getTool(slug)

  if (!tool) return { title: 'Herramienta no encontrada' }

  return {
    title: tool.name, // el sufijo " · rewrit" lo pone el template del layout
    description: tool.tagline
  }
}

// Con `cacheComponents`, leer `params` es acceso a datos de request: por eso vive
// dentro de <Suspense>. El shell (el enlace de volver) queda estático.
async function ToolDetails({ params }: Pick<ToolPageProps, 'params'>) {
  const { slug } = await params
  const tool = getTool(slug)

  if (!tool) notFound()

  return (
    <div className="mt-6 space-y-8">
      <ToolHeader tool={tool} />

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
        <div className="space-y-8">
          <ToolAbout tool={tool} />
          <BenchmarkBar tool={tool} />
          <RelatedTools tools={getRelatedTools(tool)} />
        </div>

        {/* ToolSpecsCard ya renderiza su propio <aside>; aquí solo hace falta el sticky */}
        <div className="lg:sticky lg:top-24">
          <ToolSpecsCard tool={tool} />
        </div>
      </div>
    </div>
  )
}

export default function ToolPage({ params }: ToolPageProps) {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <span aria-hidden="true">←</span>
        Volver al directorio
      </Link>

      <Suspense
        fallback={
          <div role="status" aria-label="Cargando herramienta" className="mt-6 space-y-8">
            <div className="h-24 animate-pulse rounded-lg border bg-muted/40" />
            <div className="h-64 animate-pulse rounded-lg border bg-muted/40" />
          </div>
        }
      >
        <ToolDetails params={params} />
      </Suspense>
    </div>
  )
}
