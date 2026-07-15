import type { MDXComponents } from 'mdx/types'
import Image from 'next/image'

const components: MDXComponents = {
  img: ({ src, alt, ...props }: React.ImgHTMLAttributes<HTMLImageElement>) => {
    if (!src || typeof src !== 'string') return null
    return (
      <Image
        src={src}
        alt={alt || ''}
        width={800}
        height={450}
        sizes="(max-width: 768px) 100vw, 800px"
        className="rounded-lg"
        style={{ width: '100%', height: 'auto' }}
        {...(props as Record<string, unknown>)}
      />
    )
  },
}

export function useMDXComponents(): MDXComponents {
  return components
}
