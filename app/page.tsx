import HomeHero from '@/components/home/HomeHero'
import HomeTicker from '@/components/home/HomeTicker'
import HomeIntro from '@/components/home/HomeIntro'
import HomeModalidades from '@/components/home/HomeModalidades'
import HomeFeatures from '@/components/home/HomeFeatures'
import HomeBlog from '@/components/home/HomeBlog'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Argentina Remo — El Arte del Agua y la Palada',
  description:
    'Portal de referencia sobre canotaje en Argentina. Descubre técnicas, modalidades, historia y los entornos acuáticos más espectaculares.',
}

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeTicker />
      <HomeIntro />
      <HomeModalidades />
      <HomeFeatures />
      <HomeBlog />
    </>
  )
}
