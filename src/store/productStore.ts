import { create } from 'zustand'
import { ProductProps } from '../types'

interface ProductState {
    product: ProductProps
    setProduct: (product: ProductProps) => void
}

export const useProductStore = create<ProductState>((set) => ({
    product: {
        id: 0,
        image: '',
        name: '',
        brand: '',
        reference: '',
        category: '',
        subcategory: '',
        sellingPrice: 0,
        listPrice: 0
    },
    setProduct: (product) => set({ product })
}))
