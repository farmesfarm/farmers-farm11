import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import toast from 'react-hot-toast'

export interface CartItem {
  id: string
  name: string
  price: number
  discountPrice?: number | null
  image: string
  quantity: number
  weight: number | null
  unit: string
  stock: number
  categoryName?: string
}

interface CartState {
  items: CartItem[]
  isOpen: boolean
  couponCode: string
  couponDiscount: number
  addItem: (item: Omit<CartItem, 'quantity'>) => void
  removeItem: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  clearCart: () => void
  toggleCart: () => void
  setCartOpen: (open: boolean) => void
  applyCoupon: (code: string, discount: number) => void
  removeCoupon: () => void
  getSubtotal: () => number
  getTotal: () => number
  getItemCount: () => number
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      couponCode: '',
      couponDiscount: 0,

      addItem: (item) => {
        const items = get().items
        const existing = items.find((i) => i.id === item.id)

        if (existing) {
          if (existing.quantity >= item.stock) {
            toast.error(`Only ${item.stock} items in stock!`)
            return
          }
          set({
            items: items.map((i) =>
              i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
            ),
          })
          toast.success('Quantity updated!')
        } else {
          set({ items: [...items, { ...item, quantity: 1 }] })
          toast.success('Added to cart! 🛒')
        }
      },

      removeItem: (id) => {
        set({ items: get().items.filter((i) => i.id !== id) })
        toast.success('Removed from cart')
      },

      updateQuantity: (id, quantity) => {
        if (quantity < 1) {
          get().removeItem(id)
          return
        }
        const item = get().items.find((i) => i.id === id)
        if (item && quantity > item.stock) {
          toast.error(`Only ${item.stock} items in stock!`)
          return
        }
        set({
          items: get().items.map((i) =>
            i.id === id ? { ...i, quantity } : i
          ),
        })
      },

      clearCart: () => set({ items: [], couponCode: '', couponDiscount: 0 }),

      toggleCart: () => set({ isOpen: !get().isOpen }),

      setCartOpen: (open) => set({ isOpen: open }),

      applyCoupon: (code, discount) => {
        set({ couponCode: code, couponDiscount: discount })
        toast.success(`Coupon "${code}" applied! 🎉`)
      },

      removeCoupon: () => {
        set({ couponCode: '', couponDiscount: 0 })
        toast.success('Coupon removed')
      },

      getSubtotal: () =>
        get().items.reduce((sum, item) => {
          const price = item.discountPrice ?? item.price
          return sum + price * item.quantity
        }, 0),

      getTotal: () => {
        const subtotal = get().getSubtotal()
        const discount = get().couponDiscount
        const delivery = subtotal >= 500 ? 0 : 50
        return Math.max(0, subtotal - discount + delivery)
      },

      getItemCount: () =>
        get().items.reduce((sum, item) => sum + item.quantity, 0),
    }),
    {
      name: 'farmers-farm-cart',
      skipHydration: true,
    }
  )
)
