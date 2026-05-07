import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Shopify App Fee Calculator — Know Your Real Costs',
  description: 'Calculate real Shopify app costs before installing. Analyze pricing tiers, transaction fees, and usage limits based on your store metrics.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="415e7588-4512-47c6-ae85-5ea74b397cd5"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
