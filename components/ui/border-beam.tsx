import type { CSSProperties } from 'react'

type BorderBeamProps = {
  /** Duración de una vuelta completa, en segundos. */
  duration?: number
  /** Retardo inicial, en segundos. */
  delay?: number
  /** Grosor del haz, en píxeles. */
  width?: number
  /** Color del haz. */
  color?: string
  /** Invierte el sentido de giro. */
  reverse?: boolean
  className?: string
}

/**
 * Haz de luz que recorre el borde del elemento que lo contiene.
 *
 * CSS puro: no necesita "use client" ni dependencias. El contenedor debe ser
 * `relative` y tener el radio de borde deseado; el beam hereda ese radio.
 */
export function BorderBeam({
  duration = 6,
  delay = 0,
  width = 1,
  color = '#ffffff',
  reverse = false,
  className = ''
}: BorderBeamProps) {
  return (
    <span
      aria-hidden="true"
      className={`border-beam-frame pointer-events-none absolute inset-0 rounded-[inherit] ${className}`}
      style={
        {
          '--beam-width': `${width}px`,
          '--beam-duration': `${duration}s`,
          '--beam-delay': `${delay}s`,
          '--beam-color': color,
          '--beam-direction': reverse ? 'reverse' : 'normal'
        } as CSSProperties
      }
    >
      <span className="border-beam-spinner" />
    </span>
  )
}
