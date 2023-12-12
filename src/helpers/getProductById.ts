import { products } from '../utils'

export const getProductById = (id: string) => {
    const product = products.find(product => product.id === Number(id))
    
    return product
}