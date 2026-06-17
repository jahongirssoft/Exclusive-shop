import { useRef, useMemo } from 'react'
import { Link } from 'react-router-dom'
import ProductCard from '../components/ui/ProductCard.jsx'
import { useWishlist, useCart } from '../store/hooks.js'
import { flashSales, bestSelling, exploreProducts } from '../data/products.js'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import HorizontalScroller from '../components/ui/HorizontalScroller.jsx'

const allProducts = [...flashSales, ...bestSelling, ...exploreProducts].filter(
  (product, index, arr) => arr.findIndex((p) => p.id === product.id) === index,
)

export default function Wishlist() {
  const { items, clearWishlist } = useWishlist()
  const { addToCart } = useCart()
  const scrollerRef = useRef(null)

  const moveAllToBag = () => {
    items.forEach((item) => addToCart(item))
    clearWishlist()
  }

  const recommendations = useMemo(() => {
    return allProducts
      .filter((p) => !items.some((item) => item.id === p.id))
      // Return more recommendations so that it is actually scrollable
      .slice(0, 8)
  }, [items])

  return (
    <section className="mx-auto max-w-[1170px] px-4 py-16">
      {/* Wishlist Header and List */}
      <div className="mb-20">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-2xl font-semibold text-dark sm:text-4xl">
            Wishlist ({items.length})
          </h1>
          {items.length > 0 && (
            <button
              type="button"
              onClick={moveAllToBag}
              className="rounded border border-stroke px-6 py-3 text-sm font-medium text-dark hover:bg-dark hover:text-white transition-colors"
            >
              Move All To Bag
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="rounded border border-dashed border-stroke py-16 text-center">
            <h2 className="mb-4 text-xl font-semibold text-dark">Your wishlist is empty</h2>
            <Link
              to="/products"
              className="inline-block rounded bg-primary px-8 py-3 text-sm font-medium text-white hover:bg-primary-dark transition-colors"
            >
              See Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
            {items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>

      {/* Just For You Section */}
      <div>
        <SectionHeading
          label="Just For You"
          onPrev={() => scrollerRef.current?.scroll(-1)}
          onNext={() => scrollerRef.current?.scroll(1)}
          action={
            <Link
              to="/products"
              className="rounded border border-stroke px-6 py-3 text-sm font-medium text-dark hover:bg-dark hover:text-white transition-colors"
            >
              See All
            </Link>
          }
        />

        <HorizontalScroller ref={scrollerRef}>
          {recommendations.map((product) => (
            <div key={product.id} className="w-[140px] sm:w-[270px] shrink-0">
              <ProductCard product={product} />
            </div>
          ))}
        </HorizontalScroller>
      </div>
    </section>
  )
}
