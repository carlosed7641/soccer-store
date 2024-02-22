import { PiShoppingCartLight } from 'react-icons/pi'
import { Link } from 'react-router-dom'
import { useCartStore, useCheckoutStepsStore } from '../../../store'
import { useResize } from '../../../hooks'
import { BREAKPOINTS } from '../../../utils'
import {  } from '../../../store'

export const CartButton = () => {

    const { items } = useCartStore()
    const { setStep } = useCheckoutStepsStore()
    const { width } = useResize()

    return (
        <Link to="/checkout#cart" onClick={()=> setStep(0)} className="relative">
            <PiShoppingCartLight size={width >= BREAKPOINTS.lg ? 33 : 25} />
            {
                items.length > 0 &&
                <span className="absolute top-[-10px] lg:top-[-17px] 
                left-4 bg-[color:var(--success)] rounded-full w-4 h-4 
                text-[10.5px] lg:w-6 lg:h-6 
                lg:text-sm flex items-center justify-center text-[color:var(--bg-color)] font-bold">
                    {items.reduce((acc, item) => acc + item.quantity, 0)}
                </span>
            }
        </Link>
    )
}
