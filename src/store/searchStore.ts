import { create } from 'zustand'
import { ProductProps } from '../types'

interface SearchProductState {
    products: ProductProps[]
    filteredProducts: ProductProps[]
    sort: string
    
    setProducts: (products: ProductProps[]) => void
    setFilteredProducts: (filteredProducts: ProductProps[]) => void
    setSort: (sort: string) => void
}

export const useSearchProductStore = create<SearchProductState>((set) => ({
    products: [],
    filteredProducts: [],
    sort: 'default',

    setProducts: (products) => set({ products }),
    setFilteredProducts: (filteredProducts) => set({ filteredProducts }),
    setSort: (sort) => set({ sort })
}))

