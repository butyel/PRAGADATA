import { User } from 'lucide-react'

interface AuthorBoxProps {
  name: string
  role?: string
  reviewedBy?: string
  reviewerRole?: string
}

export default function AuthorBox({
  name,
  role = 'Editor do PRAGADATA',
  reviewedBy,
  reviewerRole = 'Revisora Técnica',
}: AuthorBoxProps) {
  return (
    <div className="flex flex-col gap-4 rounded-lg border border-pragma-light bg-white p-5 sm:flex-row sm:items-start">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-pragma-light">
          <User size={20} className="text-pragma-primary" />
        </div>
        <div>
          <p className="text-sm font-semibold text-pragma-dark">{name}</p>
          <p className="text-xs text-pragma-gray">{role}</p>
        </div>
      </div>
      {reviewedBy && (
        <div className="flex items-center gap-3 border-t border-pragma-light pt-3 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-pragma-light">
            <User size={20} className="text-pragma-primary" />
          </div>
          <div>
            <p className="text-sm font-semibold text-pragma-dark">{reviewedBy}</p>
            <p className="text-xs text-pragma-gray">{reviewerRole}</p>
          </div>
        </div>
      )}
    </div>
  )
}
