import { RiDeleteBin5Line } from 'react-icons/ri'
import { useCartStore } from '../../../store'

export const DeleteButton = ({ id }: { id: number }) => {

    const { removeFromCart } = useCartStore()

    return (
        <button onClick={() => removeFromCart(id)} title="Eliminar" className="order-3">
            <RiDeleteBin5Line />
        </button>
    )
}
