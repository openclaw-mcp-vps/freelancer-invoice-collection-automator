import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'InvoiceFlow — Automate Invoice Follow-ups for Freelancers',
  description: 'Automated email sequences for overdue invoices, client payment tracking, and banking API integration. Stop chasing payments manually.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="bcb5aa4d-488c-474e-bb95-dccfe22981c9"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
