import { useRef } from 'react'
import { Link } from 'react-router-dom'
import ArrowBackIcon from '@mui/icons-material/ArrowBackIosNew'
import ArrowForwardIcon from '@mui/icons-material/ArrowForwardIos'
import Countdown from '../ui/Countdown.jsx'
import ProductCard from '../ui/ProductCard.jsx'
import HorizontalScroller from '../ui/HorizontalScroller.jsx'
import { flashSales } from '../../data/products.js'

const FOUR_DAYS_MS = 4 * 24 * 60 * 60 * 1000

export default function FlashSales() {
  const scrollerRef = useRef(null)

  return (
    <section className="mx-auto max-w-[1170px] px-4 py-16">
      <div className="mb-6 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-4 flex items-center gap-4">
            <span className="block h-10 w-5 rounded bg-primary" />
            <span className="font-semibold text-primary">Today's</span>
          </div>
          <h2 className="text-2xl font-semibold text-dark sm:text-4xl">
            Flash Sales
          </h2>
        </div>

        <Countdown durationMs={FOUR_DAYS_MS} />

        <div className="hidden gap-3 sm:flex">
          <button
            type="button"
            aria-label="Previous"
            onClick={() => scrollerRef.current?.scroll(-1)}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-light text-dark hover:bg-primary hover:text-white transition-colors"
          >
            <ArrowBackIcon fontSize="small" />
          </button>
          <button
            type="button"
            aria-label="Next"
            onClick={() => scrollerRef.current?.scroll(1)}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-light text-dark hover:bg-primary hover:text-white transition-colors"
          >
            <ArrowForwardIcon fontSize="small" />
          </button>
        </div>
      </div>

      <HorizontalScroller ref={scrollerRef}>
        {flashSales.map((product) => (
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

      <hr className="mt-16 border-stroke" />
    </section>
  )
}
