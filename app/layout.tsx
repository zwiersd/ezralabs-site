import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { rootMetadata } from '@/lib/metadata'
import { TopNav } from '@/components/nav/TopNav'

// Inter weights (audited in use): 300 (body, t-medium, t-small), 400 (LABS,
// Hero subline, Capability tile body), 700 (strong leads, tile titles),
// 900 (t-giant, t-large, EZRA, closer tagline).
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
  weight: ['300', '400', '700', '900'],
})

// JetBrains Mono: only weight in use is 500 (t-label). .mono utility inherits.
const jbMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono-jb',
  weight: ['500'],
})

export const metadata: Metadata = rootMetadata

export const viewport: Viewport = {
  themeColor: '#000000',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
}

// Inline, self-contained reveal observer. Attaches once on DOMContentLoaded.
// Zero client-component overhead.
const REVEAL_SCRIPT = `(function(){
if(typeof IntersectionObserver==='undefined'){
document.querySelectorAll('.reveal,.reveal-tile').forEach(function(el){el.classList.add('is-visible')});
return}
var io=new IntersectionObserver(function(entries){
entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-visible');io.unobserve(e.target)}})
},{rootMargin:'0px 0px -15% 0px',threshold:0});
document.querySelectorAll('.reveal,.reveal-tile').forEach(function(el){io.observe(el)})
})();`

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${jbMono.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <TopNav />
        {children}
        <script dangerouslySetInnerHTML={{ __html: REVEAL_SCRIPT }} />
      </body>
    </html>
  )
}
