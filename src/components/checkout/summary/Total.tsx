import { useCartStore } from '../../../store'

export const Total = () => {

    const { items } = useCartStore()

    return <span className="font-bold">${items.reduce((acc, item) => acc + (item.product.sellingPrice * item.quantity), 0).toLocaleString('ES-es')}</span>

}

