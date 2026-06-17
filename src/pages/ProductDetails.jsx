import { useState, useMemo } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import Rating from '@mui/material/Rating'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import FavoriteIcon from '@mui/icons-material/Favorite'
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined'
import AutorenewIcon from '@mui/icons-material/Autorenew'
import IconButton from '@mui/material/IconButton'
import AddIcon from '@mui/icons-material/Add'
import RemoveIcon from '@mui/icons-material/Remove'
import { flashSales, bestSelling, exploreProducts } from '../data/products.js'
import { useCart, useWishlist } from '../store/hooks.js'
import ProductCard from '../components/ui/ProductCard.jsx'

const allProducts = [...flashSales, ...bestSelling, ...exploreProducts].filter(
  (product, index, arr) => arr.findIndex((p) => p.id === product.id) === index,
)

export default function ProductDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const { isWishlisted, toggleWishlist } = useWishlist()

  const product = useMemo(() => allProducts.find((p) => p.id === id), [id])

  const [selectedImage, setSelectedImage] = useState('')
  const [selectedColor, setSelectedColor] = useState('red')
  const [selectedSize, setSelectedSize] = useState('M')
  const [quantity, setQuantity] = useState(1)

  // Determine active main image
  const activeImage = selectedImage || product?.image

  // Related products
  const relatedProducts = useMemo(() => {
    if (!product) return []
    return allProducts
      .filter((p) => p.id !== product.id)
      .slice(0, 4)
  }, [product])

  if (!product) {
    return (
      <section className="mx-auto max-w-[1170px] px-4 py-24 text-center">
        <h1 className="mb-4 text-2xl font-semibold text-dark">
          Product not found
        </h1>
        <Link
          to="/products"
          className="inline-block rounded bg-primary px-8 py-3 text-sm font-medium text-white hover:bg-primary-dark transition-colors"
        >
          Back to all products
        </Link>
      </section>
    )
  }

  const handleQtyChange = (val) => {
    if (val < 1) return
    setQuantity(val)
  }

  const handleAddToCart = () => {
    addToCart(product, quantity)
  }

  const handleBuyNow = () => {
    addToCart(product, quantity)
    navigate('/cart')
  }

  return (
    <section className="mx-auto max-w-[1170px] px-4 py-8">
      {/* Breadcrumbs */}
      <div className="mb-10 text-sm">
        <Link to="/" className="text-muted hover:text-dark">Home</Link>
        <span className="mx-2 text-muted">/</span>
        <Link to="/products" className="text-muted hover:text-dark">Products</Link>
        <span className="mx-2 text-muted">/</span>
        <span className="text-dark font-medium truncate max-w-[180px] inline-block align-bottom">
          {product.name}
        </span>
      </div>

      {/* Main product block */}
      <div className="mb-20 flex flex-col gap-10 lg:flex-row lg:items-start">
        {/* Left: Product Images Gallery */}
        <div className="flex flex-col-reverse gap-4 sm:flex-row flex-1">
          {/* Thumbnails */}
          <div className="flex flex-row gap-3 sm:flex-col sm:w-[120px] sm:shrink-0">
            {[1, 2, 3, 4].map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => setSelectedImage(product.image)}
                className={`flex h-20 w-20 items-center justify-center rounded bg-light p-2 sm:h-28 sm:w-full border ${
                  activeImage === product.image ? 'border-primary' : 'border-transparent'
                }`}
              >
                <img
                  src={product.image}
                  alt={`${product.name} view ${num}`}
                  className="h-full w-full object-contain"
                />
              </button>
            ))}
          </div>

          {/* Main image */}
          <div className="flex flex-1 items-center justify-center rounded bg-light p-8 h-[350px] sm:h-[480px]">
            <img
              src={activeImage}
              alt={product.name}
              className="h-full max-h-[300px] sm:max-h-[400px] object-contain"
            />
          </div>
        </div>

        {/* Right: Product Customization and Cart actions */}
        <div className="flex-1 max-w-[500px]">
          <h1 className="mb-2 text-2xl font-semibold text-dark sm:text-3xl">
            {product.name}
          </h1>

          {/* Ratings and Reviews */}
          <div className="mb-4 flex items-center gap-3">
            <Rating
              value={product.rating}
              precision={0.5}
              readOnly
              size="small"
              sx={{ color: '#db4444' }}
            />
            <span className="text-xs text-muted">({product.reviews} Reviews)</span>
            <span className="text-muted">|</span>
            <span className="text-xs font-semibold text-info">In Stock</span>
          </div>

          {/* Pricing */}
          <div className="mb-6 flex items-center gap-3">
            <span className="text-2xl font-medium text-dark">${product.price}</span>
            {product.oldPrice && (
              <span className="text-lg text-muted line-through">${product.oldPrice}</span>
            )}
          </div>

          <p className="mb-6 border-b border-stroke pb-6 text-sm text-dark leading-relaxed">
            PlayStation 5 Controller Features and Specifications: Immerse yourself in the action with responsive dual actuators. The controller includes custom options and highly premium textured grip buttons.
          </p>

          {/* Color Selector */}
          <div className="mb-6 flex items-center gap-4">
            <span className="text-sm font-medium text-dark">Colours:</span>
            <div className="flex gap-2">
              <button
                type="button"
                aria-label="Color Red"
                onClick={() => setSelectedColor('red')}
                className={`h-5 w-5 rounded-full bg-primary ring-2 ring-offset-2 ${
                  selectedColor === 'red' ? 'ring-primary' : 'ring-transparent'
                }`}
              />
              <button
                type="button"
                aria-label="Color Blue"
                onClick={() => setSelectedColor('blue')}
                className={`h-5 w-5 rounded-full bg-blue-600 ring-2 ring-offset-2 ${
                  selectedColor === 'blue' ? 'ring-blue-600' : 'ring-transparent'
                }`}
              />
            </div>
          </div>

          {/* Size Selector */}
          <div className="mb-6 flex items-center gap-4">
            <span className="text-sm font-medium text-dark">Size:</span>
            <div className="flex gap-2">
              {['XS', 'S', 'M', 'L', 'XL'].map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`flex h-8 w-8 items-center justify-center rounded border text-sm font-medium transition-colors ${
                    selectedSize === size
                      ? 'border-primary bg-primary text-white'
                      : 'border-stroke text-dark hover:border-primary hover:bg-primary hover:text-white'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Actions: Quantity counter, Add to cart, buy now, wishlist */}
          <div className="mb-8 flex flex-wrap items-center gap-4">
            {/* Quantity */}
            <div className="flex items-center rounded border border-stroke">
              <IconButton
                size="small"
                onClick={() => handleQtyChange(quantity - 1)}
                disabled={quantity <= 1}
              >
                <RemoveIcon fontSize="small" />
              </IconButton>
              <span className="w-10 text-center font-medium text-dark">{quantity}</span>
              <IconButton
                size="small"
                onClick={() => handleQtyChange(quantity + 1)}
              >
                <AddIcon fontSize="small" />
              </IconButton>
            </div>

            {/* Buy Now */}
            <button
              type="button"
              onClick={handleBuyNow}
              className="rounded bg-primary px-8 py-3 text-sm font-medium text-white hover:bg-primary-dark transition-colors"
            >
              Buy Now
            </button>

            {/* Add to Cart */}
            <button
              type="button"
              onClick={handleAddToCart}
              className="rounded border border-stroke px-6 py-3 text-sm font-medium text-dark hover:bg-dark hover:text-white transition-colors"
            >
              Add to Cart
            </button>

            {/* Toggle Wishlist */}
            <button
              type="button"
              onClick={() => toggleWishlist(product)}
              aria-label="Add to wishlist"
              className="flex h-11 w-11 items-center justify-center rounded border border-stroke text-dark hover:border-primary hover:text-primary transition-colors"
            >
              {isWishlisted(product.id) ? (
                <FavoriteIcon className="text-primary" />
              ) : (
                <FavoriteBorderIcon />
              )}
            </button>
          </div>

          {/* Delivery & Return Info cards */}
          <div className="divide-y divide-stroke rounded border border-stroke">
            <div className="flex gap-4 p-4">
              <LocalShippingOutlinedIcon className="text-dark mt-1" />
              <div>
                <h4 className="text-sm font-semibold text-dark">Free Delivery</h4>
                <p className="text-xs text-muted underline cursor-pointer hover:text-primary">
                  Enter your postal code for Delivery Availability
                </p>
              </div>
            </div>
            <div className="flex gap-4 p-4">
              <AutorenewIcon className="text-dark mt-1" />
              <div>
                <h4 className="text-sm font-semibold text-dark">Return Delivery</h4>
                <p className="text-xs text-muted">
                  Free 30 Days Delivery Returns.{' '}
                  <span className="underline cursor-pointer hover:text-primary font-medium">Details</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Items */}
      <div>
        <div className="mb-10 flex items-center gap-4">
          <span className="block h-10 w-5 rounded bg-primary" />
          <span className="font-semibold text-primary">Related Item</span>
        </div>
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {relatedProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  )
}
