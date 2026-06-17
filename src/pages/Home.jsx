import HeroSection from '../components/home/HeroSection.jsx'
import FlashSales from '../components/home/FlashSales.jsx'
import Categories from '../components/home/Categories.jsx'
import BestSelling from '../components/home/BestSelling.jsx'
import MusicBanner from '../components/home/MusicBanner.jsx'
import ExploreProducts from '../components/home/ExploreProducts.jsx'
import NewArrival from '../components/home/NewArrival.jsx'
import Features from '../components/home/Features.jsx'

export default function Home() {
  return (
    <>
      <HeroSection />
      <FlashSales />
      <Categories />
      <BestSelling />
      <MusicBanner />
      <ExploreProducts />
      <NewArrival />
      <Features />
    </>
  )
}
