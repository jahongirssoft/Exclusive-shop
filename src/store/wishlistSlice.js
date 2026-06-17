import { createSlice } from '@reduxjs/toolkit'

const STORAGE_KEY = 'exclusive-wishlist'

function loadWishlist() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

const initialState = {
  items: loadWishlist(),
}

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    toggleWishlist: (state, action) => {
      const product = action.payload
      const index = state.items.findIndex((item) => item.id === product.id)
      if (index >= 0) {
        state.items.splice(index, 1)
      } else {
        state.items.push(product)
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items))
    },
    removeFromWishlist: (state, action) => {
      const id = action.payload
      state.items = state.items.filter((item) => item.id !== id)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items))
    },
    clearWishlist: (state) => {
      state.items = []
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items))
    },
  },
})

export const { toggleWishlist, removeFromWishlist, clearWishlist } = wishlistSlice.actions
export default wishlistSlice.reducer
