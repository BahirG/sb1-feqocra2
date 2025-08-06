import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'PropManager AI - Gestion Immobilière Intelligente',
  description: 'Révolutionnez votre gestion immobilière avec l\'intelligence artificielle',
}

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}