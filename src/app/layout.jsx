import { JetBrains_Mono, Source_Serif_4 } from 'next/font/google'

import { Providers } from '@/app/providers'
import { Layout } from '@/components/Layout'
import { SITE_DESCRIPTION, SITE_URL } from '@/lib/site'

import '@/styles/tailwind.css'

const jetBrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
})

const sourceSerif = Source_Serif_4({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  // Optical sizing: the large titles get the finer display cut.
  axes: ['opsz'],
  variable: '--font-source-serif',
})

const title = 'Prakhar Baveja - Full Stack Software Engineer'
const description = SITE_DESCRIPTION

export const metadata = {
  // Lets every nested page express canonical/OG URLs as plain paths.
  metadataBase: new URL(SITE_URL),
  title: {
    template: '%s - Prakhar Baveja',
    default: title,
  },
  description,
  alternates: {
    canonical: '/',
    types: {
      'application/rss+xml': '/feed.xml',
    },
  },
  openGraph: {
    type: 'website',
    siteName: 'Prakhar Baveja',
    locale: 'en_US',
    url: '/',
    title,
    description,
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
}

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`h-full antialiased ${jetBrainsMono.variable} ${sourceSerif.variable}`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full bg-paper text-body dark:bg-ink">
        <Providers>
          <div className="flex w-full">
            <Layout>{children}</Layout>
          </div>
        </Providers>
      </body>
    </html>
  )
}
