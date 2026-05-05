import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { PersonaProvider } from '@/components/persona-context'
import { TopBar } from '@/components/top-bar'
import { Toaster } from '@/components/ui/sonner'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'ConsignLane — Wholesale Consignment Marketplace',
  description: 'The platform where independent dealerships bid on consignment inventory. No floor plan risk, no capital tied up.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <PersonaProvider>
          <TopBar />
          <main>{children}</main>
          <Toaster richColors position="bottom-right" />
        </PersonaProvider>
      </body>
    </html>
  )
}
