import { useState } from 'react'
import { Link } from 'react-router-dom'
import Rating from '@mui/material/Rating'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import FavoriteIcon from '@mui/icons-material/Favorite'
import VisibilityIcon from '@mui/icons-material/Visibility'
import { useCart, useWishlist } from '../../store/hooks.js'
import QuickViewDialog from './QuickViewDialog.jsx'

export default function ProductCard({ product }) {
  const [quickViewOpen, setQuickViewOpen] = useState(false)
  const { addToCart } = useCart()
  const { isWishlisted, toggleWishlist } = useWishlist()
  const { name, image, price, oldPrice, discount, rating, reviews, badge } =
    product
  const wishlisted = isWishlisted(product.id)

  return (
    <div className="group w-full">
      <div className="relative mb-3 flex h-[200px] items-center justify-center overflow-hidden rounded-lg bg-light sm:h-[250px]">
        {(discount || badge) && (
          <span className="absolute left-3 top-3 rounded bg-primary px-3 py-1 text-xs font-medium text-white">
            {discount ? `-${discount}%` : badge}
          </span>
        )}

        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          aria-label="Toggle wishlist"
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white text-dark shadow hover:text-primary"
        >
          {wishlisted ? (
            <FavoriteIcon fontSize="small" className="text-primary" />
          ) : (
            <FavoriteBorderIcon fontSize="small" />
          )}
        </button>

        <button
          type="button"
          onClick={() => setQuickViewOpen(true)}
          aria-label="Quick view"
          className="absolute right-3 top-14 flex h-8 w-8 items-center justify-center rounded-full bg-white text-dark opacity-0 shadow transition-opacity group-hover:opacity-100 hover:text-primary"
        >
          <VisibilityIcon fontSize="small" />
        </button>

        <Link to={`/products/${product.id}`} className="block h-[140px] w-[140px] sm:h-[180px] sm:w-[180px]">
          <img
            src={image}
            alt={name}
            className="h-full w-full object-contain"
          />
        </Link>

        <button
          type="button"
          onClick={() => addToCart(product)}
          className="absolute inset-x-0 bottom-0 translate-y-full bg-dark py-2 text-sm font-medium text-white transition-transform duration-200 group-hover:translate-y-0"
        >
          Add To Cart
        </button>
      </div>

      <h3 className="mb-1 truncate text-sm font-medium text-dark sm:text-base hover:text-primary transition-colors">
        <Link to={`/products/${product.id}`}>{name}</Link>
      </h3>

      <div className="mb-1 flex items-center gap-3">
        <span className="font-medium text-primary">${price}</span>
        {oldPrice && (
          <span className="text-muted line-through">${oldPrice}</span>
        )}
      </div>

      <div className="flex items-center gap-2">
        <Rating
          value={rating}
          precision={0.5}
          readOnly
          size="small"
          sx={{ color: '#db4444' }}
        />
        <span className="text-xs text-muted">({reviews})</span>
      </div>

      <QuickViewDialog
        product={product}
        open={quickViewOpen}
        onClose={() => setQuickViewOpen(false)}
      />
    </div>
  )
}
