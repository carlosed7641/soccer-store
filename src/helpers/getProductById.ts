import { products } from '../utils/const'

export const getProductById = (id: string) => {
    const product = products.find(product => product.id === Number(id))
    
    return product
}