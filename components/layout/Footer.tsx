import Link from 'next/link'
import Logo from '@/components/ui/Logo'

const COLUMNS = [
  {
    title: 'Loja',
    links: [
      { label: 'Colmeia Clothing', href: '/produtos?cat=clothing' },
      { label: 'Tênis Hemp', href: '/produtos?cat=tenis' },
      { label: 'Smoking Shop', href: '/produtos?cat=smoking' },
      { label: 'Novidades', href: '/produtos' },
    ],
  },
  {
    title: 'Ajuda',
    links: [
      { label: 'Frete e entrega', href: '#' },
      { label: 'Trocas e devoluções', href: '#' },
      { label: 'Formas de pagamento', href: '#' },
      { label: 'Fale com a gente', href: '#' },
    ],
  },
  {
    title: 'Institucional',
    links: [
      { label: 'Sobre a Colmeia', href: '/#sobre' },
      { label: 'Política de privacidade', href: '#' },
      { label: 'Termos de uso', href: '#' },
      { label: 'Trabalhe conosco', href: '#' },
    ],
  },
]

const SOCIALS = [
  { label: 'Instagram', href: 'https://instagram.com/colmeiabr' },
  { label: 'TikTok', href: '#' },
  { label: 'WhatsApp', href: '#' },
]

export default function Footer() {
  return (
    <footer className="mt-24 bg-ink text-paper">
      <div className="shell grid gap-12 py-16 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="max-w-xs">
          <Logo invert />
          <p className="mt-4 text-sm leading-relaxed text-paper/60">
            Feito na colmeia. Vivido na rua. Streetwear brasileiro, Tênis Hemp e
            Smoking Shop com curadoria de quem vive a cultura.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                className="rounded-full border border-paper/20 px-4 py-2 text-xs font-medium text-paper/80 transition-colors hover:border-honey hover:text-honey"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        {COLUMNS.map((col) => (
          <div key={col.title}>
            <h3 className="text-sm font-700 uppercase tracking-wider text-honey" style={{ fontWeight: 700 }}>
              {col.title}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-paper/60 transition-colors hover:text-paper"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-paper/10">
        <div className="shell flex flex-col items-center justify-between gap-4 py-6 text-xs text-paper/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Colmeia. CNPJ 00.000.000/0001-00. Todos os direitos reservados.</p>
          <p className="rounded-full border border-paper/20 px-3 py-1.5 font-semibold text-paper/70">
            Proibida a venda para menores de 18 anos
          </p>
        </div>
      </div>
    </footer>
  )
}
