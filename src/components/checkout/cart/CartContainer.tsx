import { useCartStore } from '../../../store'
import { CartItem, EmptyCart } from './index'

export const CartContainer = () => {

    const { items } = useCartStore()

    return (
        <>
            {
                items.length > 0
                    ? items.map(item => <CartItem {...item} key={item.product.id} />)
                    : <EmptyCart />
            }
        </>
    )
}
