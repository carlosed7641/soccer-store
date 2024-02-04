import { Link, useLocation } from 'react-router-dom'
import { useCartStore, useCheckoutStepsStore } from '../../../store'
import { EmptySummary, Summary } from '../index'

export const SummaryContainer = () => {

    const { hash } = useLocation()
    const { items } = useCartStore()
    const { setStep } = useCheckoutStepsStore()


    return (
        <div className="bg-[color:var(--bg-color-tertiary)] flex flex-col w-full lg:w-1/3
         rounded-lg h-fit p-4 gap-4 shadow-md mt-auto lg:m-0 sticky left-0 bottom-0 z-[998] lg:top-[130px]">
            <div className="flex justify-between items-center">
                <span>Resumen de compra</span>
                {
                    hash !== '#cart' &&
                    <Link to="#cart" onClick={()=> setStep(0)} className="text-[color:var(--success)] font-bold text-sm underline">Volver al carrito</Link>
                }
            </div>
            <hr />
            { items.length > 0 ? <Summary />  : <EmptySummary /> }
        </div>
    )
}
