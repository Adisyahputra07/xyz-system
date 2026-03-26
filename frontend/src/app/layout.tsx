import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'PT XYZ - Kendaraan Bekas',
  description: 'Sistem Manajemen Inventori Kendaraan Bekas PT XYZ',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  )
}
