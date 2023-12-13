import { create } from 'zustand'
import { Cart } from '../types'


interface CartState {
    items: Cart[]
    addToCart: (item: Cart) => void
    // removeFromCart: (item: Cart) => void
}

export const useCartStore = create<CartState>((set) => ({
    items: [],
    addToCart: item => set(state => ({ items: [...state.items, item] })),
    // removeFromCart: (item) =>
    //     set((state) => ({ items: state.items.filter((i) => i.id !== item.id) })),
}))
