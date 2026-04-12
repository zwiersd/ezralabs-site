import type { Metadata } from 'next'

export const SITE_URL = 'https://ezralabs.ai'
export const SITE_TITLE = 'Ezra Labs. — Agentic AI Enterprise'
export const SITE_DESCRIPTION =
  'A single operator directing a fleet of specialised AI agents. Powerful. Responsible. Truthful.'

export const rootMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  applicationName: 'Ezra Labs',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    siteName: 'Ezra Labs',
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    apple: [{ url: '/apple-icon.png' }],
  },
}
