import { createSlice } from '@reduxjs/toolkit'

const STORAGE_KEY = 'exclusive-cart'

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

const initialState = {
  items: loadCart(),
  couponCode: '',
  discountPercent: 0,
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const { product, qty = 1 } = action.payload
      const existing = state.items.find((item) => item.id === product.id)
      if (existing) {
        existing.qty += qty
      } else {
        state.items.push({
          id: product.id,
          name: product.name,
          image: product.image,
          price: product.price,
          qty,
        })
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items))
    },
    removeFromCart: (state, action) => {
      const id = action.payload
      state.items = state.items.filter((item) => item.id !== id)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items))
    },
    updateQty: (state, action) => {
      const { id, qty } = action.payload
      if (qty < 1) return
      const item = state.items.find((item) => item.id === id)
      if (item) {
        item.qty = qty
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items))
    },
    applyCoupon: (state, action) => {
      const { couponCode, discountPercent } = action.payload
      state.couponCode = couponCode
      state.discountPercent = discountPercent
    },
    removeCoupon: (state) => {
      state.couponCode = ''
      state.discountPercent = 0
    },
    clearCart: (state) => {
      state.items = []
      state.couponCode = ''
      state.discountPercent = 0
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items))
    },
  },
})

export const {
  addToCart,
  removeFromCart,
  updateQty,
  applyCoupon,
  removeCoupon,
  clearCart,
} = cartSlice.actions
export default cartSlice.reducer
