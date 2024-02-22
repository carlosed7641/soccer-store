import { useCartStore } from '../../../store'

export const TotalProducts = () => {

    const { items } = useCartStore()

    return <span className="font-bold">${items.reduce((acc, item) => acc + (item.product.sellingPrice * item.quantity), 0).toLocaleString('DE-de')}</span>

}

