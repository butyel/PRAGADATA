import Link from 'next/link'

interface CTABoxProps {
  title: string
  description: string
  cta: string
  href: string
  variant?: 'default' | 'dark'
}

export default function CTABox({
  title,
  description,
  cta,
  href,
  variant = 'default',
}: CTABoxProps) {
  const isDark = variant === 'dark'

  return (
    <div
      className={`rounded-lg p-8 ${
        isDark ? 'bg-pragma-dark' : 'border border-pragma-light bg-white'
      }`}
    >
      <h3
        className={`text-lg font-semibold ${
          isDark ? 'text-white' : 'text-pragma-dark'
        }`}
      >
        {title}
      </h3>
      <p
        className={`mt-2 text-sm ${
          isDark ? 'text-pragma-light' : 'text-pragma-gray'
        }`}
      >
        {description}
      </p>
      <Link
        href={href}
        className={`mt-4 inline-block rounded-lg px-5 py-2.5 text-sm font-medium transition-colors ${
          isDark
            ? 'bg-pragma-accent text-pragma-dark hover:bg-pragma-accent/90'
            : 'bg-pragma-primary text-white hover:bg-pragma-dark'
        }`}
      >
        {cta}
      </Link>
    </div>
  )
}
