import toast from 'react-hot-toast'
import { useCartStore } from '../../store/cartStore'

interface PropsAddToCartButton {
    id: number
    quantity: number
}

export const AddToCartButton = ({ id, quantity }: PropsAddToCartButton) => {

    const { addToCart } = useCartStore()


    const handleAddToCart = () => {

        toast('✅ Producto agregado al carrito')

        addToCart({
            id,
            quantity
        })
    }

    return (
        <button className="bg-[color:var(--success)] py-2 rounded-full text-[color:var(--bg-color-secondary)] font-bold w-3/4 uppercase"
            onClick={handleAddToCart}>
            Agregar al carrito
        </button>
    )
}
