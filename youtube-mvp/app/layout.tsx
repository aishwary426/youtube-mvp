import './globals.css'
import Link from 'next/link'
import { ReactNode } from 'react'

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-neutral-950 text-neutral-100">
        <header className="border-b border-neutral-800">
          <div className="mx-auto max-w-6xl px-4 py-3 flex gap-4 items-center">
            <Link href="/" className="font-semibold">YouTube MVP</Link>
            <nav className="ml-auto flex gap-3 text-sm">
              <Link href="/upload">Upload</Link>
              <Link href="/library">Library</Link>
              <Link href="/auth">Sign in</Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-6">{children}</main>
      </body>
    </html>
  )
}
