import Hero from '@/components/home/Hero'
import Marquee from '@/components/home/Marquee'
import ProductGrid from '@/components/home/ProductGrid'
import CollectionSplit from '@/components/home/CollectionSplit'
import FeatureHero from '@/components/home/FeatureHero'
import StorySection from '@/components/home/StorySection'
import BenefitsBar from '@/components/home/BenefitsBar'
import InstagramStrip from '@/components/home/InstagramStrip'
import Newsletter from '@/components/home/Newsletter'

// Ordem das seções conforme CLAUDE.md, seção 8.
// (AgeGate, TopBar, Header e Footer ficam no layout raiz.)
export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <ProductGrid />
      <CollectionSplit />
      <FeatureHero />
      <StorySection />
      <BenefitsBar />
      <InstagramStrip />
      <Newsletter />
    </>
  )
}
