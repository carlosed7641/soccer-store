import { create } from 'zustand'
import { Cart } from '@/types'

interface CartState {
    items: Cart[]
    loadingCart: boolean
    setLoadingCart: (loading: boolean) => void
    addToCart: (item: Cart) => void
    updateQuantity: (id: number, quantity: number) => void
    removeFromCart: (id: number) => void
    loadCart: (items: Cart[]) => void
}

export const useCartStore = create<CartState>(set => ({
    items: [],
    loadingCart: true,
    setLoadingCart: loadingCart => set({ loadingCart }),
    addToCart: item =>
        set(state => {
            const existingItem = state.items.find(e => e.product.id === item.product.id)

            if (existingItem) {
                // El elemento ya existe en el carrito, actualiza la cantidad
                const updatedItems = state.items.map(e =>
                    e.product.id === item.product.id ? { ...e, quantity: e.quantity + item.quantity } : e
                )

                return { items: updatedItems }
            } else {
                // El elemento no existe en el carrito, se agrega
                return { items: [...state.items, item] }
            }
        }),
    updateQuantity: (id, quantity) => set(state => ({ items: state.items.map(e => (e.product.id === id ? { ...e, quantity } : e)) })),
    removeFromCart: id => set(state => ({ items: state.items.filter(e => e.product.id !== id) })),
    loadCart: (items: Cart[]) => {
        set(() => ({ items }))
    }
}))
