import Dialog from '@mui/material/Dialog'
import IconButton from '@mui/material/IconButton'
import Rating from '@mui/material/Rating'
import CloseIcon from '@mui/icons-material/Close'
import { useCart } from '../../store/hooks.js'

export default function QuickViewDialog({ product, open, onClose }) {
  const { addToCart } = useCart()

  if (!product) return null

  const { name, image, price, oldPrice, discount, rating, reviews } = product

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <div className="relative flex flex-col gap-6 p-6 sm:flex-row sm:items-center">
        <IconButton
          aria-label="Close"
          onClick={onClose}
          className="absolute right-2 top-2"
          size="small"
        >
          <CloseIcon fontSize="small" />
        </IconButton>

        <div className="flex h-[200px] w-full items-center justify-center rounded-lg bg-light sm:h-[220px] sm:w-[220px] sm:shrink-0">
          <img
            src={image}
            alt={name}
            className="h-[160px] w-[160px] object-contain"
          />
        </div>

        <div className="flex-1">
          <h2 className="mb-2 text-xl font-semibold text-dark">{name}</h2>

          <div className="mb-2 flex items-center gap-2">
            <Rating
              value={rating}
              precision={0.5}
              readOnly
              size="small"
              sx={{ color: '#db4444' }}
            />
            <span className="text-xs text-muted">({reviews} reviews)</span>
          </div>

          <div className="mb-4 flex items-center gap-3">
            <span className="text-lg font-medium text-primary">
              ${price}
            </span>
            {oldPrice && (
              <span className="text-muted line-through">${oldPrice}</span>
            )}
            {discount && (
              <span className="rounded bg-primary px-2 py-0.5 text-xs text-white">
                -{discount}%
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              addToCart(product)
              onClose()
            }}
            className="rounded bg-primary px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-primary-dark"
          >
            Add To Cart
          </button>
        </div>
      </div>
    </Dialog>
  )
}
