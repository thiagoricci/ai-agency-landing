import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { LenisWrapper } from '@/components/LenisWrapper'
import { Navigation } from '@/components/Navigation'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'AI Agency - Building Intelligent Digital Systems',
  description: 'Transforming businesses through neural networks and predictive interfaces. The future isn\'t just automated; it\'s understood.',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=5',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable}`}>
      <body className="bg-deep-space text-white antialiased">
        <Navigation />
        <LenisWrapper>
          {children}
        </LenisWrapper>
      </body>
    </html>
  )
}
