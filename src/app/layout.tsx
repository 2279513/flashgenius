import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'FlashGenius - AI Flashcard Generator',
  description: 'Upload PDF or articles, AI auto-generates Anki-ready flashcards',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}
