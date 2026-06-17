import { useState } from 'react'
import { Link } from 'react-router-dom'
import IconButton from '@mui/material/IconButton'
import AddIcon from '@mui/icons-material/Add'
import RemoveIcon from '@mui/icons-material/Remove'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlineOutlined'
import { useCart } from '../store/hooks.js'
import { useNotify } from '../context/NotificationContext.jsx'

export default function Cart() {
  const notify = useNotify()
  const {
    items,
    removeFromCart,
    updateQty,
    totalPrice,
    couponCode,
    discountPercent,
    applyCoupon,
    removeCoupon,
    discountAmount,
    discountedTotalPrice,
  } = useCart()

  const [couponInput, setCouponInput] = useState(couponCode || '')

  const handleApplyCoupon = (e) => {
    e.preventDefault()
    if (couponInput.trim().toUpperCase() === 'DISCOUNT10') {
      applyCoupon('DISCOUNT10', 10)
      notify?.('10% coupon code applied successfully!')
    } else {
      notify?.('Error: Invalid coupon code. Try: DISCOUNT10')
    }
  }

  const handleRemoveCoupon = () => {
    removeCoupon()
    setCouponInput('')
    notify?.('Coupon removed successfully')
  }

  if (items.length === 0) {
    return (
      <section className="mx-auto max-w-[1170px] px-4 py-24 text-center">
        <h1 className="mb-4 text-2xl font-semibold text-dark">
          Your cart is empty
        </h1>
        <Link
          to="/products"
          className="inline-block rounded bg-primary px-8 py-3 text-sm font-medium text-white hover:bg-primary-dark transition-colors"
        >
          Go shopping
        </Link>
      </section>
    )
  }

  return (
    <section className="mx-auto max-w-[1170px] px-4 py-16">
      <h1 className="mb-10 text-2xl font-semibold text-dark sm:text-4xl">
        Cart
      </h1>

      <div className="flex flex-col gap-10 lg:flex-row lg:items-start">
        {/* Left column: items list + coupon input */}
        <div className="flex-1">
          <div className="divide-y divide-stroke rounded border border-stroke mb-6">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center gap-4 p-4 sm:gap-6"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-16 w-16 rounded bg-light object-contain"
                />
                <span className="flex-1 text-sm font-medium text-dark sm:text-base">
                  {item.name}
                </span>
                <span className="text-primary">${item.price}</span>

                <div className="flex items-center gap-2 rounded border border-stroke">
                  <IconButton
                    size="small"
                    aria-label="Decrease quantity"
                    onClick={() => updateQty(item.id, item.qty - 1)}
                    disabled={item.qty <= 1}
                  >
                    <RemoveIcon fontSize="small" />
                  </IconButton>
                  <span className="w-6 text-center text-sm">{item.qty}</span>
                  <IconButton
                    size="small"
                    aria-label="Increase quantity"
                    onClick={() => updateQty(item.id, item.qty + 1)}
                  >
                    <AddIcon fontSize="small" />
                  </IconButton>
                </div>

                <span className="w-20 text-right font-medium text-dark">
                  ${item.price * item.qty}
                </span>

                <IconButton
                  aria-label="Remove from cart"
                  onClick={() => removeFromCart(item.id)}
                >
                  <DeleteOutlineIcon className="text-primary" />
                </IconButton>
              </div>
            ))}
          </div>

          {/* Coupon code entry */}
          <form onSubmit={handleApplyCoupon} className="flex flex-wrap gap-4">
            <input
              type="text"
              placeholder="Coupon Code"
              value={couponInput}
              onChange={(e) => setCouponInput(e.target.value)}
              className="rounded border border-stroke px-6 py-3 text-sm outline-none focus:border-primary transition-colors w-full sm:w-[200px]"
            />
            <button
              type="submit"
              className="rounded bg-primary px-10 py-3 text-sm font-medium text-white hover:bg-primary-dark transition-colors"
            >
              Apply Coupon
            </button>
            {couponCode && (
              <button
                type="button"
                onClick={handleRemoveCoupon}
                className="rounded border border-stroke px-6 py-3 text-sm font-medium text-muted hover:text-primary transition-colors"
              >
                Remove Coupon
              </button>
            )}
          </form>
        </div>

        {/* Right column: Order Summary */}
        <div className="w-full shrink-0 rounded border border-stroke p-6 lg:w-[350px]">
          <h2 className="mb-6 text-lg font-semibold text-dark">
            Order Summary
          </h2>

          <div className="mb-3 flex justify-between text-sm">
            <span>Subtotal:</span>
            <span>${totalPrice}</span>
          </div>
          {discountAmount > 0 && (
            <div className="mb-3 flex justify-between text-sm text-primary font-medium">
              <span>Discount ({discountPercent}%):</span>
              <span>-${discountAmount}</span>
            </div>
          )}
          <div className="mb-3 flex justify-between border-b border-stroke pb-3 text-sm">
            <span>Shipping:</span>
            <span>Free</span>
          </div>
          <div className="mb-6 flex justify-between font-semibold text-dark">
            <span>Total:</span>
            <span>${discountedTotalPrice}</span>
          </div>

          <Link
            to="/checkout"
            className="block w-full rounded bg-primary py-3 text-center text-sm font-medium text-white hover:bg-primary-dark transition-colors"
          >
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </section>
  )
}
