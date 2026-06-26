import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import toast from 'react-hot-toast'

interface WishlistItem {
  id: string
  name: string
  price: number
  discountPrice?: number | null
  image: string
  categoryName?: string
  rating: number
  slug: string
}

interface WishlistState {
  items: WishlistItem[]
  addItem: (item: WishlistItem) => void
  removeItem: (id: string) => void
  toggleItem: (item: WishlistItem) => void
  isInWishlist: (id: string) => boolean
  clearWishlist: () => void
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (item) => {
        set({ items: [...get().items, item] })
        toast.success('Added to wishlist ❤️')
      },

      removeItem: (id) => {
        set({ items: get().items.filter((i) => i.id !== id) })
        toast.success('Removed from wishlist')
      },

      toggleItem: (item) => {
        if (get().isInWishlist(item.id)) {
          get().removeItem(item.id)
        } else {
          get().addItem(item)
        }
      },

      isInWishlist: (id) => get().items.some((i) => i.id === id),

      clearWishlist: () => set({ items: [] }),
    }),
    {
      name: 'farmers-farm-wishlist',
    }
  )
)
