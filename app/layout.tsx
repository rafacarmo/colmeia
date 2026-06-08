import type { Metadata } from 'next'
import { Archivo, Space_Grotesk } from 'next/font/google'
import './globals.css'

import TopBar from '@/components/layout/TopBar'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import AgeGate from '@/components/ui/AgeGate'

const archivo = Archivo({
  subsets: ['latin'],
  weight: ['700', '800', '900'],
  variable: '--font-archivo',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Colmeia — Feito na colmeia. Vivido na rua.',
  description:
    'Streetwear brasileiro, Tênis Hemp e Smoking Shop. Frete grátis acima de R$199 e 5% OFF no Pix. Enviamos para todo o Brasil.',
  metadataBase: new URL('http://localhost:3000'),
  openGraph: {
    title: 'Colmeia',
    description: 'Feito na colmeia. Vivido na rua.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className={`${archivo.variable} ${spaceGrotesk.variable}`}>
      <body>
        <AgeGate />
        <TopBar />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
