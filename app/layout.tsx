import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Cryptolancer - Decentralized Talent Marketplace',
  description: 'The future of freelance work. Connect with talent and companies through blockchain-powered smart contracts. Transparent, traceable, and trustless.',
  keywords: 'freelance, blockchain, smart contracts, decentralized, marketplace, web3, crypto',
  authors: [{ name: 'Cryptolancer Team' }],
  openGraph: {
    title: 'Cryptolancer - Decentralized Talent Marketplace',
    description: 'The future of freelance work. Connect with talent and companies through blockchain-powered smart contracts.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cryptolancer - Decentralized Talent Marketplace',
    description: 'The future of freelance work. Connect with talent and companies through blockchain-powered smart contracts.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
} 