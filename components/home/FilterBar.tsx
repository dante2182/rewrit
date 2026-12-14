import { getTools } from '@/lib/tools'
import ToolsGrid from './ToolsGrid'

export default function FilterBar() {
  return (
    <section className="w-full">
      <ToolsGrid tools={getTools()} />
    </section>
  )
}
