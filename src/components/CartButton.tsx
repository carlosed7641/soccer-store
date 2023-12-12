import { PiShoppingCartLight } from 'react-icons/pi'
import { useResize } from '../hooks'
import { BREAKPOINTS } from '../utils'

export const CartButton = () => {

    const { width } = useResize()
    return (
        <button>
            <PiShoppingCartLight size={width >= BREAKPOINTS.lg ? 33 : 25} />
        </button>
    )
}
