import { useCartStore } from '../store'

export const useTotalCart = () => {
    
    const { items } = useCartStore()

    const total = items.reduce((acc, item) => acc + (item.product.sellingPrice * item.quantity), 0).toLocaleString('ES-es')

    return { total }
}