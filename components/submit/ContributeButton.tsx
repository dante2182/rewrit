import { BorderBeam } from '@/components/ui/border-beam'
import { repoUrl } from '@/lib/site-config'

const contributeUrl = `${repoUrl}/blob/dev/README.md#contribuir`

export default function ContributeButton() {
  return (
    <a
      href={contributeUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative isolate inline-flex cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      <BorderBeam duration={6} className="z-20" />
      <span className="relative z-10 rounded-2xl bg-black px-3 py-1.5 font-bold whitespace-nowrap text-white">
        🚀 Contribuir
      </span>
    </a>
  )
}
