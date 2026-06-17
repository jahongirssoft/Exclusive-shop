import { Link } from 'react-router-dom'
import SectionHeading from '../ui/SectionHeading.jsx'
import ProductCard from '../ui/ProductCard.jsx'
import { bestSelling } from '../../data/products.js'

export default function BestSelling() {
  return (
    <section className="mx-auto max-w-[1170px] px-4 py-16">
      <SectionHeading
        label="This Month"
        title="Best Selling Products"
        action={
          <Link
            to="/products"
            className="rounded bg-primary px-12 py-4 text-sm font-medium text-white hover:bg-primary-dark transition-colors"
          >
            View All Products
          </Link>
        }
      />

      <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
        {bestSelling.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}
