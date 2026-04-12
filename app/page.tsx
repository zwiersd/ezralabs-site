import { Hero } from '@/components/sections/Hero'
import { Statement } from '@/components/sections/Statement'
import { Ventures } from '@/components/sections/Ventures'
import { Marquee } from '@/components/sections/Marquee'
import { Pact } from '@/components/sections/Pact'
import { Closer } from '@/components/sections/Closer'

export default function HomePage() {
  return (
    <main id="main">
      <Hero />
      <Statement />
      <Ventures />
      <Marquee />
      <Pact />
      <Closer />
    </main>
  )
}
