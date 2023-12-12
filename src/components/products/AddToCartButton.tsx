import toast from 'react-hot-toast'
import { ProductProps } from '../../types'

interface PropsAddToCartButton {
    quantity: number
    product: ProductProps
}

export const AddToCartButton = ({product, quantity}: PropsAddToCartButton ) => {

    const handleAddToCart = () => {

        toast('✅ Producto agregado al carrito')

        console.log({
            id: product.id,
            name: product.name,
            price: product.sellingPrice,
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
