import { useCartStore, useOrderFormStore } from '../store'

export const useTotalCart = () => {
    
    const { items } = useCartStore()
    const { orderForm } = useOrderFormStore()
    const { price: shippingPrice } = orderForm.shippingData.logisticsInfo

    const totalProducts = items.reduce((acc, item) => acc + (item.product.sellingPrice * item.quantity), 0)
    const total = totalProducts + shippingPrice

    return { total }
    
}