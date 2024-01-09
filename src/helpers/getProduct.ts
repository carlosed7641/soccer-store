import { products } from '../utils'
import { Filters, ProductProps } from '../types'

export const getProductById = (id: string) => products.find(product => product.id === Number(id))

export const getProductByName = (name: string) => products.filter(product => product.name.toLowerCase().includes(name.toLowerCase()))

export const getProductsByCategory = (category: string) =>  products.filter(product => product.category.toLowerCase() === category.toLowerCase())

export const getProductsBySubcategory = (subcategory: string) => products.filter(product => product.subcategory.toLowerCase() === subcategory.toLowerCase())

export const getFilteredProducts = (products: ProductProps[], filters: Filters) => {

    const filteredProducts = products.filter(product => {
        /** 
             * filters[key] = brand, category, subcategory
             * product[key] = product.brand = 'Nike', product.category = 'Camisetas', product.subcategory = 'La Liga' 
        **/

        for (const key in filters) {
            if (key === 'price') {
                const [min, max] = filters[key][0].split(',').map(Number)
                if (product.sellingPrice < min || product.sellingPrice > max) return false
            } else {
                if (!filters[key].includes(String(product[key as keyof ProductProps]))) return false
            }

        }

        return true

    })

    return filteredProducts
     
}

export const getPriceRanges = (filteredProducts: ProductProps[]) => {

    const prices = filteredProducts.map(product => product.sellingPrice)
    const min = Math.min(...prices)
    const max = Math.max(...prices)

    return { min, max }
}