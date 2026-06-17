import { useDispatch, useSelector } from 'react-redux'
import { useNotify } from '../context/NotificationContext.jsx'
import {
  addToCart as addToCartAction,
  removeFromCart as removeFromCartAction,
  updateQty as updateQtyAction,
  applyCoupon as applyCouponAction,
  removeCoupon as removeCouponAction,
  clearCart as clearCartAction,
} from './cartSlice'
import {
  toggleWishlist as toggleWishlistAction,
  removeFromWishlist as removeFromWishlistAction,
  clearWishlist as clearWishlistAction,
} from './wishlistSlice'
import {
  signupSuccess,
  loginSuccess,
  logout as logoutAction,
  updateProfile as updateProfileAction,
} from './authSlice'

export function useCart() {
  const dispatch = useDispatch()
  const notify = useNotify()
  const items = useSelector((state) => state.cart.items)
  const couponCode = useSelector((state) => state.cart.couponCode)
  const discountPercent = useSelector((state) => state.cart.discountPercent)

  const addToCart = (product, qty = 1) => {
    dispatch(addToCartAction({ product, qty }))
    notify?.(`${product.name} added to cart`)
  }

  const removeFromCart = (id) => {
    dispatch(removeFromCartAction(id))
  }

  const updateQty = (id, qty) => {
    dispatch(updateQtyAction({ id, qty }))
  }

  const clearCart = () => {
    dispatch(clearCartAction())
  }

  const applyCoupon = (code, percent) => {
    dispatch(applyCouponAction({ couponCode: code, discountPercent: percent }))
  }

  const removeCoupon = () => {
    dispatch(removeCouponAction())
  }

  const totalCount = items.reduce((sum, item) => sum + item.qty, 0)
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.qty, 0)
  const discountAmount = Math.round((totalPrice * discountPercent) / 100)
  const discountedTotalPrice = totalPrice - discountAmount

  return {
    items,
    couponCode,
    discountPercent,
    addToCart,
    removeFromCart,
    updateQty,
    clearCart,
    applyCoupon,
    removeCoupon,
    totalCount,
    totalPrice,
    discountAmount,
    discountedTotalPrice,
  }
}

export function useWishlist() {
  const dispatch = useDispatch()
  const notify = useNotify()
  const items = useSelector((state) => state.wishlist.items)

  const isWishlisted = (id) => items.some((item) => item.id === id)

  const toggleWishlist = (product) => {
    const isCurrentlyWishlisted = isWishlisted(product.id)
    dispatch(toggleWishlistAction(product))
    if (isCurrentlyWishlisted) {
      notify?.(`${product.name} removed from wishlist`)
    } else {
      notify?.(`${product.name} added to wishlist`)
    }
  }

  const removeFromWishlist = (id) => {
    dispatch(removeFromWishlistAction(id))
  }

  const clearWishlist = () => {
    dispatch(clearWishlistAction())
  }

  const totalCount = items.length

  return {
    items,
    isWishlisted,
    toggleWishlist,
    removeFromWishlist,
    clearWishlist,
    totalCount,
  }
}

export function useAuth() {
  const dispatch = useDispatch()
  const notify = useNotify()
  const { users, currentUser, isAuthenticated } = useSelector((state) => state.auth)

  const signup = (name, emailOrPhone, password) => {
    const exists = users.some((u) => u.emailOrPhone === emailOrPhone)
    if (exists) {
      notify?.('Error: User already exists')
      return false
    }

    const newUser = {
      name,
      emailOrPhone,
      password,
      firstName: name.split(' ')[0] || '',
      lastName: name.split(' ').slice(1).join(' ') || '',
      email: emailOrPhone.includes('@') ? emailOrPhone : '',
      phone: !emailOrPhone.includes('@') ? emailOrPhone : '',
      address: '',
    }

    dispatch(signupSuccess(newUser))
    notify?.(`Welcome, ${name}!`)
    return true
  }

  const login = (emailOrPhone, password) => {
    const user = users.find(
      (u) => u.emailOrPhone === emailOrPhone && u.password === password
    )

    if (!user) {
      notify?.('Error: Invalid credentials')
      return false
    }

    dispatch(loginSuccess(user))
    notify?.(`Welcome back, ${user.name}!`)
    return true
  }

  const logout = () => {
    dispatch(logoutAction())
    notify?.('Logged out successfully')
  }

  const updateProfile = (data) => {
    dispatch(updateProfileAction(data))
    notify?.('Profile updated successfully')
  }

  return {
    users,
    currentUser,
    isAuthenticated,
    signup,
    login,
    logout,
    updateProfile,
  }
}
