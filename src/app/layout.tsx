import type { Metadata } from 'next'
import { Inter, DM_Sans } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Providers } from '@/components/Providers'
import { Toaster } from 'react-hot-toast'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Farmers Farm — Fresh from Farm to Your Door',
    template: '%s | Farmers Farm',
  },
  description: 'Buy fresh vegetables, fruits, grains, pulses, dairy, spices, and organic products online. Farm-fresh quality delivered to your doorstep.',
  keywords: ['fresh vegetables', 'organic fruits', 'farm products', 'dairy', 'spices', 'online grocery', 'farmers farm'],
  authors: [{ name: 'Farmers Farm' }],
  creator: 'Farmers Farm',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://farmersfarm.com',
    siteName: 'Farmers Farm',
    title: 'Farmers Farm — Fresh from Farm to Your Door',
    description: 'Buy fresh vegetables, fruits, grains, pulses, dairy, spices, and organic products online.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Farmers Farm',
    description: 'Fresh from Farm to Your Door',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${dmSans.variable} font-sans`}>
        <Providers>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
          <WhatsAppButton />
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3000,
              style: {
                borderRadius: '12px',
                background: '#fff',
                color: '#1B4332',
                fontFamily: 'Inter, sans-serif',
                boxShadow: '0 4px 20px rgba(45, 106, 79, 0.15)',
              },
              success: { iconTheme: { primary: '#2D6A4F', secondary: '#fff' } },
              error: { iconTheme: { primary: '#ef4444', secondary: '#fff' } },
            }}
          />
        </Providers>
      </body>
    </html>
  )
}
