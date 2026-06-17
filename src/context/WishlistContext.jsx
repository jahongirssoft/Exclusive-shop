import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { useNotify } from './NotificationContext.jsx'

const WishlistContext = createContext(null)
const STORAGE_KEY = 'exclusive-wishlist'

function loadWishlist() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function WishlistProvider({ children }) {
  const [items, setItems] = useState(loadWishlist)
  const notify = useNotify()

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const isWishlisted = (id) => items.some((item) => item.id === id)

  const toggleWishlist = (product) => {
    setItems((prev) => {
      if (prev.some((item) => item.id === product.id)) {
        notify?.(`${product.name} removed from wishlist`)
        return prev.filter((item) => item.id !== product.id)
      }
      notify?.(`${product.name} added to wishlist`)
      return [...prev, product]
    })
  }

  const removeFromWishlist = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

  const clearWishlist = () => setItems([])

  const totalCount = useMemo(() => items.length, [items])

  return (
    <WishlistContext.Provider
      value={{
        items,
        isWishlisted,
        toggleWishlist,
        removeFromWishlist,
        clearWishlist,
        totalCount,
      }}
    >
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlist() {
  return useContext(WishlistContext)
}
