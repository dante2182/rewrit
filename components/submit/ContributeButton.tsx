'use client'

import { useState } from 'react'
import { BorderBeam } from '@/components/ui/border-beam'
import SubmitModal from './SubmitModal'

export default function ContributeButton() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group relative isolate inline-flex cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        <BorderBeam duration={6} className="z-20" />
        <span className="relative z-10 rounded-2xl bg-black px-3 py-1.5 font-bold whitespace-nowrap text-white">
          🚀 Contribuir
        </span>
      </button>
      <SubmitModal open={open} onClose={() => setOpen(false)} />
    </>
  )
}
