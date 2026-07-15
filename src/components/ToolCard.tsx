import Link from 'next/link'
import type { Tool } from '@/types'
import { Calculator, Clock } from 'lucide-react'

const iconMap: Record<Tool['icon'], React.ReactNode> = {
  calculator: <Calculator size={24} />,
  search: <Calculator size={24} />,
  shield: <Calculator size={24} />,
}

export default function ToolCard({ tool }: { tool: Tool }) {
  return (
    <Link
      href={`/ferramentas/${tool.slug}`}
      className="group block rounded-lg border border-pragma-light bg-white p-6 transition-colors hover:border-pragma-primary"
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-pragma-light text-pragma-primary">
        {iconMap[tool.icon] || <Calculator size={24} />}
      </div>
      <h3 className="text-base font-semibold text-pragma-dark transition-colors group-hover:text-pragma-primary">
        {tool.title}
      </h3>
      <p className="mt-2 text-sm text-pragma-gray">
        {tool.description}
      </p>
      <div className="mt-4 flex items-center gap-1 text-xs text-pragma-gray">
        <Clock size={14} />
        <span>{tool.time}</span>
      </div>
    </Link>
  )
}
