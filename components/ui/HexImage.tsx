import Image from 'next/image'

export default function HexImage({
  src,
  alt,
  className = '',
  priority = false,
  sizes = '(max-width: 980px) 90vw, 45vw',
}: {
  src: string
  alt: string
  className?: string
  priority?: boolean
  sizes?: string
}) {
  return (
    <div
      className={`hex relative aspect-square overflow-hidden bg-paper-2 ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover"
      />
    </div>
  )
}
