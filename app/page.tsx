import { Hero } from '@/components/sections/Hero'
import { WhatThisIs } from '@/components/sections/WhatThisIs'
import { Capability } from '@/components/sections/Capability'
import { OperatingPrinciple } from '@/components/sections/OperatingPrinciple'
import { Responsibility } from '@/components/sections/Responsibility'
import { Truth } from '@/components/sections/Truth'
import { ManifestoCloser } from '@/components/sections/ManifestoCloser'

export default function HomePage() {
  return (
    <main id="main">
      <Hero />
      <WhatThisIs />
      <Capability />
      <OperatingPrinciple />
      <Responsibility />
      <Truth />
      <ManifestoCloser />
    </main>
  )
}
