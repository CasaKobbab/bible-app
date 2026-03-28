import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Link from 'next/link'
import Providers from '@/components/Providers'

const inter = Inter({ subsets: ['latin'] })

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Bible App',
  description: 'A Bible app for teenagers who want to learn the value of compassion and love',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen bg-amber-50 text-gray-900`}>
        <Providers>
          <nav className="bg-amber-800 text-amber-50 px-4 py-3 shadow-md">
            <div className="max-w-4xl mx-auto flex items-center justify-between">
              <Link href="/" className="text-xl font-bold tracking-tight">&#10013; Bible App</Link>
              <div className="flex gap-4 text-sm font-medium">
                <Link href="/" className="hover:text-amber-200 transition-colors">Home</Link>
                <Link href="/search" className="hover:text-amber-200 transition-colors">Search</Link>
                <Link href="/bookmarks" className="hover:text-amber-200 transition-colors">Bookmarks</Link>
              </div>
            </div>
          </nav>
          <main className="max-w-4xl mx-auto px-4 py-6">
            {children}
          </main>
        </Providers>
      </body>
    </html>
  )
}
