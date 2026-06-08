'use client'

import { useState } from 'react'

export default function FavoriteButton({ name }: { name: string }) {
  const [active, setActive] = useState(false)

  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={active ? `Remover ${name} dos favoritos` : `Adicionar ${name} aos favoritos`}
      onClick={(e) => {
        e.preventDefault()
        setActive((v) => !v)
      }}
      className="grid h-9 w-9 place-items-center rounded-full bg-paper/90 text-ink shadow-sm backdrop-blur transition-transform hover:scale-110"
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill={active ? 'currentColor' : 'none'}
        className={active ? 'text-honey-deep' : 'text-ink'}
        aria-hidden="true"
      >
        <path
          d="M12 20.5l-1.45-1.32C5.4 14.5 2 11.4 2 7.6 2 5 4 3 6.5 3c1.54 0 3.04.74 4 1.9C11.46 3.74 12.96 3 14.5 3 17 3 19 5 19 7.6c0 3.8-3.4 6.9-8.55 11.58L12 20.5z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  )
}
