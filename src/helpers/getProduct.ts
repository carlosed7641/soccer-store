import { Filters, ProductProps } from '../types'
import { products } from '../utils'

export const getProductById = (id: string) => {
    const product = products.find(product => product.id === Number(id))

    return product
}

export const getProductByName = (name: string) => {
    const product = products.filter(product => product.name.toLowerCase().includes(name.toLowerCase()))

    return product
}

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

// export const getArrayWithoutImpossibleFiltersValues = (products: ProductProps[], filters: Filters) => {

// }


export const getPriceRanges = (filteredProducts: ProductProps[]) => {

    const prices = filteredProducts.map(product => product.sellingPrice)
    const min = Math.min(...prices)
    const max = Math.max(...prices)

    return { min, max }
}