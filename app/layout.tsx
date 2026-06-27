import type { Metadata, Viewport } from 'next'
import { Inter, Bebas_Neue } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
})

const bebasNeue = Bebas_Neue({ 
  weight: "400",
  subsets: ["latin"],
  variable: '--font-display'
})

export const metadata: Metadata = {
  title: 'Projeto Social MMA | Marabá - PA',
  description: 'Projeto social de artes marciais em Marabá. Transformando vidas através do Jiu-Jitsu, MMA e Defesa Pessoal. Aulas para crianças, jovens e adultos.',
  keywords: ['MMA', 'Jiu-Jitsu', 'Artes Marciais', 'Marabá', 'Pará', 'Projeto Social', 'Defesa Pessoal'],
  authors: [{ name: 'Projeto Social MMA' }],
  openGraph: {
    title: 'Projeto Social MMA | Marabá - PA',
    description: 'Transformando vidas através das artes marciais. Disciplina, respeito e inclusão social.',
    type: 'website',
    locale: 'pt_BR',
  },
}

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className="bg-background">
      <body className={`${inter.variable} ${bebasNeue.variable} font-sans antialiased bg-background text-foreground`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
