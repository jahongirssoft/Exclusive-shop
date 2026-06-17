import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../store/hooks.js'
import { useNotify } from '../context/NotificationContext.jsx'

export default function Checkout() {
  const navigate = useNavigate()
  const notify = useNotify()
  const {
    items,
    totalPrice,
    clearCart,
    couponCode,
    discountPercent,
    applyCoupon,
    removeCoupon,
    discountAmount,
    discountedTotalPrice,
  } = useCart()

  const [formData, setFormData] = useState({
    firstName: '',
    companyName: '',
    streetAddress: '',
    apartment: '',
    city: '',
    phone: '',
    email: '',
    saveInfo: false,
  })

  const [paymentMethod, setPaymentMethod] = useState('bank')
  const [couponInput, setCouponInput] = useState(couponCode || '')

  useEffect(() => {
    setCouponInput(couponCode)
  }, [couponCode])

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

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

  const handlePlaceOrder = (e) => {
    e.preventDefault()
    // Verify required billing fields
    if (
      !formData.firstName ||
      !formData.streetAddress ||
      !formData.city ||
      !formData.phone ||
      !formData.email
    ) {
      notify?.('Error: Please fill in all required billing details.')
      return
    }

    notify?.('Order placed successfully! Thank you for shopping with us.')
    clearCart()
    navigate('/')
  }

  // Calculate totals
  const subtotal = totalPrice
  const total = discountedTotalPrice

  if (items.length === 0) {
    return (
      <section className="mx-auto max-w-[1170px] px-4 py-24 text-center">
        <h1 className="mb-4 text-2xl font-semibold text-dark">
          Your cart is empty. Nothing to checkout!
        </h1>
        <Link
          to="/products"
          className="inline-block rounded bg-primary px-8 py-3 text-sm font-medium text-white hover:bg-primary-dark transition-colors"
        >
          Go Shopping
        </Link>
      </section>
    )
  }

  return (
    <section className="mx-auto max-w-[1170px] px-4 py-8">
      {/* Breadcrumbs */}
      <div className="mb-10 text-sm">
        <Link to="/" className="text-muted hover:text-dark">Home</Link>
        <span className="mx-2 text-muted">/</span>
        <Link to="/cart" className="text-muted hover:text-dark">Cart</Link>
        <span className="mx-2 text-muted">/</span>
        <span className="text-dark font-medium">Checkout</span>
      </div>

      <h1 className="mb-10 text-2xl font-semibold text-dark sm:text-4xl">
        Billing Details
      </h1>

      <div className="flex flex-col gap-16 lg:flex-row lg:items-start">
        {/* Left: Billing Form */}
        <div className="flex-1">
          <form onSubmit={handlePlaceOrder} className="space-y-6">
            <div>
              <label htmlFor="firstName" className="mb-2 block text-sm text-muted">
                First Name<span className="text-primary">*</span>
              </label>
              <input
                required
                type="text"
                id="firstName"
                name="firstName"
                value={formData.firstName}
                onChange={handleInputChange}
                className="w-full rounded bg-light px-4 py-3 text-sm outline-none border border-transparent focus:border-primary transition-colors"
              />
            </div>

            <div>
              <label htmlFor="companyName" className="mb-2 block text-sm text-muted">
                Company Name
              </label>
              <input
                type="text"
                id="companyName"
                name="companyName"
                value={formData.companyName}
                onChange={handleInputChange}
                className="w-full rounded bg-light px-4 py-3 text-sm outline-none border border-transparent focus:border-primary transition-colors"
              />
            </div>

            <div>
              <label htmlFor="streetAddress" className="mb-2 block text-sm text-muted">
                Street Address<span className="text-primary">*</span>
              </label>
              <input
                required
                type="text"
                id="streetAddress"
                name="streetAddress"
                placeholder="House number and street name"
                value={formData.streetAddress}
                onChange={handleInputChange}
                className="mb-4 w-full rounded bg-light px-4 py-3 text-sm outline-none border border-transparent focus:border-primary transition-colors"
              />
              <input
                type="text"
                name="apartment"
                placeholder="Apartment, suite, unit etc. (optional)"
                value={formData.apartment}
                onChange={handleInputChange}
                className="w-full rounded bg-light px-4 py-3 text-sm outline-none border border-transparent focus:border-primary transition-colors"
              />
            </div>

            <div>
              <label htmlFor="city" className="mb-2 block text-sm text-muted">
                Town/City<span className="text-primary">*</span>
              </label>
              <input
                required
                type="text"
                id="city"
                name="city"
                value={formData.city}
                onChange={handleInputChange}
                className="w-full rounded bg-light px-4 py-3 text-sm outline-none border border-transparent focus:border-primary transition-colors"
              />
            </div>

            <div>
              <label htmlFor="phone" className="mb-2 block text-sm text-muted">
                Phone Number<span className="text-primary">*</span>
              </label>
              <input
                required
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full rounded bg-light px-4 py-3 text-sm outline-none border border-transparent focus:border-primary transition-colors"
              />
            </div>

            <div>
              <label htmlFor="email" className="mb-2 block text-sm text-muted">
                Email Address<span className="text-primary">*</span>
              </label>
              <input
                required
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full rounded bg-light px-4 py-3 text-sm outline-none border border-transparent focus:border-primary transition-colors"
              />
            </div>

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="saveInfo"
                name="saveInfo"
                checked={formData.saveInfo}
                onChange={handleInputChange}
                className="h-4 w-4 rounded border-stroke text-primary accent-primary focus:ring-primary"
              />
              <label htmlFor="saveInfo" className="text-sm text-dark select-none cursor-pointer">
                Save this information for faster check-out next time
              </label>
            </div>
          </form>
        </div>

        {/* Right: Summary and Payment */}
        <div className="w-full shrink-0 rounded border border-stroke p-8 lg:w-[420px]">
          {/* Order Items */}
          <div className="mb-8 space-y-6">
            {items.map((item) => (
              <div key={item.id} className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-14 w-14 rounded bg-light object-contain p-1"
                  />
                  <span className="truncate text-sm font-medium text-dark max-w-[180px]">
                    {item.name}
                  </span>
                  <span className="text-sm font-semibold text-muted">x{item.qty}</span>
                </div>
                <span className="text-sm font-semibold text-dark">${item.price * item.qty}</span>
              </div>
            ))}
          </div>

          {/* Pricing calculations */}
          <div className="mb-8 space-y-4 border-b border-stroke pb-6">
            <div className="flex justify-between text-sm">
              <span className="text-dark">Subtotal:</span>
              <span className="font-semibold text-dark">${subtotal}</span>
            </div>
            {discountAmount > 0 && (
              <div className="flex justify-between text-sm text-primary">
                <span>Discount ({discountPercent}%):</span>
                <span>-${discountAmount}</span>
              </div>
            )}
            <div className="flex justify-between text-sm">
              <span className="text-dark">Shipping:</span>
              <span className="font-semibold text-dark">Free</span>
            </div>
            <div className="flex justify-between text-base font-bold text-dark pt-2">
              <span>Total:</span>
              <span>${total}</span>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="mb-8 space-y-4">
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-3 cursor-pointer select-none">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="bank"
                  checked={paymentMethod === 'bank'}
                  onChange={() => setPaymentMethod('bank')}
                  className="h-4 w-4 text-primary accent-primary focus:ring-primary"
                />
                <span className="text-sm text-dark font-medium">Bank</span>
              </label>
              {/* Card icons mock */}
              <div className="flex gap-1.5 text-[10px] font-bold text-muted">
                <span className="rounded bg-light px-1.5 py-0.5 border border-stroke">Visa</span>
                <span className="rounded bg-light px-1.5 py-0.5 border border-stroke">MC</span>
                <span className="rounded bg-light px-1.5 py-0.5 border border-stroke">Amex</span>
              </div>
            </div>

            <div className="flex items-center">
              <label className="flex items-center gap-3 cursor-pointer select-none">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="cod"
                  checked={paymentMethod === 'cod'}
                  onChange={() => setPaymentMethod('cod')}
                  className="h-4 w-4 text-primary accent-primary focus:ring-primary"
                />
                <span className="text-sm text-dark font-medium">Cash on delivery</span>
              </label>
            </div>
          </div>

          {/* Coupon code input */}
          <form onSubmit={handleApplyCoupon} className="mb-8 flex gap-3 flex-wrap">
            <input
              type="text"
              placeholder="Coupon Code"
              value={couponInput}
              onChange={(e) => setCouponInput(e.target.value)}
              className="flex-1 min-w-[120px] rounded border border-stroke px-4 py-3 text-sm outline-none focus:border-primary transition-colors"
            />
            <button
              type="submit"
              className="rounded bg-primary px-6 py-3 text-sm font-medium text-white hover:bg-primary-dark transition-colors"
            >
              Apply Coupon
            </button>
            {couponCode && (
              <button
                type="button"
                onClick={handleRemoveCoupon}
                className="rounded border border-stroke px-4 py-3 text-sm font-medium text-muted hover:text-primary transition-colors"
              >
                Remove
              </button>
            )}
          </form>

          {/* Place order button */}
          <button
            type="button"
            onClick={handlePlaceOrder}
            className="w-full rounded bg-primary py-4 text-sm font-medium text-white hover:bg-primary-dark transition-colors"
          >
            Place Order
          </button>
        </div>
      </div>
    </section>
  )
}
