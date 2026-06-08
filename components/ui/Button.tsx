import Link from 'next/link'
import type { ComponentProps, ReactNode } from 'react'

type Variant = 'solid' | 'honey' | 'ghost'

const variantClass: Record<Variant, string> = {
  solid: 'btn--solid',
  honey: 'btn--honey',
  ghost: 'btn--ghost',
}

type BaseProps = {
  variant?: Variant
  children: ReactNode
  className?: string
}

type ButtonAsLink = BaseProps & { href: string } & Omit<
    ComponentProps<typeof Link>,
    'href' | 'className'
  >

type ButtonAsButton = BaseProps & { href?: undefined } & Omit<
    ComponentProps<'button'>,
    'className'
  >

export default function Button(props: ButtonAsLink | ButtonAsButton) {
  const { variant = 'solid', className = '', children } = props
  const classes = `btn ${variantClass[variant]} ${className}`

  if (props.href !== undefined) {
    const { href, variant: _v, className: _c, children: _ch, ...rest } = props
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    )
  }

  const { variant: _v, className: _c, children: _ch, href: _h, ...rest } = props
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  )
}
