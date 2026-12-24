import type { Metadata } from 'next'
import { Archivo } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import './site.css'

const archivo = Archivo({ subsets: ['latin', 'latin-ext', 'vietnamese'], axes: ['wdth'], variable: '--font-archivo' })

export const metadata: Metadata = {
  title: 'Ngô Nhật Quân',
  description: 'Information Systems student at UIT, VNU-HCM. I build models that read brainwaves and Vietnamese, then go looking for where they break.',
  generator: 'By Him Self',
  icons: {
    icon: '/icon.svg',
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={archivo.variable}>
      <body>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
