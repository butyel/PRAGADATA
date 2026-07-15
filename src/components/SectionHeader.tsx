export default function SectionHeader({
  title,
  description,
  className = '',
}: {
  title: string
  description?: string
  className?: string
}) {
  return (
    <div className={`mb-8 ${className}`}>
      <h2 className="text-2xl font-bold text-pragma-dark sm:text-3xl">{title}</h2>
      {description && (
        <p className="mt-2 max-w-2xl text-pragma-gray">{description}</p>
      )}
    </div>
  )
}
