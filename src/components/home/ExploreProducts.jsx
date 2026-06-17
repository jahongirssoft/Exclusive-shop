import { useRef } from 'react'
import { Link } from 'react-router-dom'
import SectionHeading from '../ui/SectionHeading.jsx'
import ProductCard from '../ui/ProductCard.jsx'
import HorizontalScroller from '../ui/HorizontalScroller.jsx'
import { exploreProducts } from '../../data/products.js'

export default function ExploreProducts() {
  const scrollerRef = useRef(null)

  return (
    <section className="mx-auto max-w-[1170px] px-4 py-16">
      <SectionHeading
        label="Our Products"
        title="Explore Our Products"
        onPrev={() => scrollerRef.current?.scroll(-1)}
        onNext={() => scrollerRef.current?.scroll(1)}
      />

      <HorizontalScroller ref={scrollerRef}>
        {exploreProducts.map((product) => (
          <div key={product.id} className="w-[180px] shrink-0 sm:w-[240px]">
            <ProductCard product={product} />
          </div>
        ))}
      </HorizontalScroller>

      <div className="mt-12 flex justify-center">
        <Link
          to="/products"
          className="rounded bg-primary px-12 py-4 text-sm font-medium text-white hover:bg-primary-dark transition-colors"
        >
          View All Products
        </Link>
      </div>
    </section>
  )
}
