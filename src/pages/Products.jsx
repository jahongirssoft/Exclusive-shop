import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ui/ProductCard.jsx'
import { flashSales, bestSelling, exploreProducts } from '../data/products.js'

const allProducts = [...flashSales, ...bestSelling, ...exploreProducts].filter(
  (product, index, arr) => arr.findIndex((p) => p.id === product.id) === index,
)

export default function Products() {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q')?.trim().toLowerCase() ?? ''
  const categoryParam = searchParams.get('category')?.trim().toLowerCase() ?? ''

  let products = allProducts

  if (query) {
    products = products.filter((product) =>
      product.name.toLowerCase().includes(query),
    )
  }

  if (categoryParam) {
    products = products.filter((product) =>
      product.category?.toLowerCase() === categoryParam ||
      product.heroCategory?.toLowerCase() === categoryParam
    )
  }

  // Generate page heading title
  let headingTitle = 'All Products'
  if (query && categoryParam) {
    headingTitle = `Search results for "${query}" in category "${categoryParam}"`
  } else if (query) {
    headingTitle = `Search results for "${query}"`
  } else if (categoryParam) {
    // Capitalize first letter
    const capitalizedCategory = categoryParam.charAt(0).toUpperCase() + categoryParam.slice(1)
    headingTitle = `${capitalizedCategory} Category`
  }

  return (
    <section className="mx-auto max-w-[1170px] px-4 py-16">
      <h1 className="mb-10 text-2xl font-semibold text-dark sm:text-4xl">
        {headingTitle}
      </h1>

      {products.length === 0 ? (
        <p className="text-muted">No products found matching the criteria.</p>
      ) : (
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  )
}
