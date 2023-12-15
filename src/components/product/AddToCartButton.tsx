import toast from 'react-hot-toast'
import { useCartStore } from '../../store/cartStore'
import { ProductProps } from '../../types'

interface PropsAddToCartButton {
    product: ProductProps
    quantity: number
}

export const AddToCartButton = ({ product, quantity }: PropsAddToCartButton) => {

    const { addToCart } = useCartStore()

    const handleAddToCart = () => {

        toast('✅ Producto agregado al carrito')

        addToCart({
            product,
            quantity
        })
    }

    return (
        <button className="bg-[color:var(--success)] py-2 rounded-full text-[color:var(--bg-color-secondary)] font-bold w-3/4"
            onClick={handleAddToCart}>
            Agregar al carrito
        </button>
    )
}
