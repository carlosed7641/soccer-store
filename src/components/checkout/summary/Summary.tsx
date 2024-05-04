import Swal from 'sweetalert2'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useCartStore, useCheckoutStepsStore, useOrderFormStore } from '@/store'
import { ShippingValue, Total, TotalProducts } from '@/components'
import { setOrder } from '@/api'

export const Summary = () => {

    const { items } = useCartStore()
    const { hash } = useLocation()
    const { step, setStep } = useCheckoutStepsStore()
    const { orderForm } = useOrderFormStore()
    const navigate = useNavigate()

    const goToStep = () => {

        const { completeSteps } = orderForm
        
        if (completeSteps === 3) return setStep(3)
        
        setStep(completeSteps + 1)

    }

    const goToOrderPlaced = async () => {

        const { orderFormId } = orderForm

        if (!orderFormId) throw new Error('orderFormId is required')

        try {
            await setOrder(orderForm)
            localStorage.removeItem('cart')
            localStorage.removeItem('orderForm')
    
            navigate(`/checkout/orderPlaced/${orderFormId}`)
        } catch (error) {
            Swal.fire('Error', 'Ocurrió un error vuelva a intentarlo', 'error')
        }
    }

    return (
        <>
            <div className="flex justify-between">
                <span>Productos ({items.reduce((acc, item) => acc + item.quantity, 0)})</span>
                <TotalProducts />
            </div>
            <div className="flex justify-between">
                <span>Envío</span>
                <span className="text-[color:var(--success)] font-bold">
                    <ShippingValue />
                </span>
            </div>
            <hr />
            <div className="flex justify-between">
                <span>Total</span>
                <Total />
            </div>
            {
                hash === '#cart' ?
                    <>
                        <button onClick={goToStep} className="text-center first-letter bg-[color:var(--success)] rounded-lg py-2 text-[color:var(--bg-color-secondary)] font-bold">Continuar compra</button>
                        <Link to="/" className="text-center underline font-bold text-[color:var(--success)] hidden lg:block">Buscar más productos</Link>
                    </>
                    :
                    orderForm.completeSteps === 3 && step === 3 &&
                    <>
                        <button onClick={goToOrderPlaced} className="text-center first-letter bg-[color:var(--success)] rounded-lg py-2 text-[color:var(--bg-color-secondary)] font-bold">Finalizar compra</button>
                    </>

            }
        </>
    )
}
