import { Link, useLocation } from 'react-router-dom'
import { useCartStore, useCheckoutStepsStore } from '../../../store'
import { Total } from './'

export const Summary = () => {

    const { items } = useCartStore()
    const { hash } = useLocation()
    const { step, setStep } = useCheckoutStepsStore()

    return (
        <>
            <div className="flex justify-between">
                <span>Productos ({items.reduce((acc, item) => acc + item.quantity, 0)})</span>
                <Total />
            </div>
            <div className="flex justify-between">
                <span>Envío</span>
                <span className="text-[color:var(--success)] font-bold">Gratis</span>
            </div>
            <hr />
            <div className="flex justify-between">
                <span>Total</span>
                <Total />
            </div>
            {
                hash === '#cart' &&
                <>
                    <Link to="#profile" onClick={()=> setStep(1)} className="text-center first-letter bg-[color:var(--success)] rounded-lg py-2 text-[color:var(--bg-color-secondary)] font-bold">Continuar compra</Link>
                    <Link to="/" className="text-center underline font-bold text-[color:var(--success)] hidden lg:block">Buscar más productos</Link>
                </>
            }
            {
                step === 3 &&
                <>
                    <Link to="/order-placed" className="text-center first-letter bg-[color:var(--success)] rounded-lg py-2 text-[color:var(--bg-color-secondary)] font-bold">Finalizar compra</Link>
                </>
            }
        </>
    )
}
