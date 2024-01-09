import { ProductProps } from '../types'

export const sortProducts = (products: ProductProps[], sort: string) => {

    const sortedProducts = [...products]

    switch (sort) {
        case 'name':
            return sortedProducts.sort((a, b) => a.name.localeCompare(b.name))
        case 'highest-price':
            return sortedProducts.sort((a, b) => b.sellingPrice - a.sellingPrice)
        case 'lowest-price':
            return sortedProducts.sort((a, b) => a.sellingPrice - b.sellingPrice)
        default:
            return sortedProducts.sort((a, b) => a.id - b.id)
    }
}