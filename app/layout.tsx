import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'N.V.D.D — Nouvelle Vision pour le Développement Durable',
  description:
    'Association socio-économique et environnementale reconnue par l\'État congolais. Brazzaville, Arrondissement 8 Madibou.',
  keywords: ['NVDD', 'association', 'Congo', 'Brazzaville', 'développement durable', 'environnement'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
