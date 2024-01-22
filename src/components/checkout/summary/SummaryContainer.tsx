
import { Link, useLocation } from 'react-router-dom'
import { EmptySummary, Summary } from '../index'
import { useCartStore } from '../../../store'

export const SummaryContainer = () => {

    const { items } = useCartStore()
    const { hash } = useLocation()

    return (
        <div className="bg-[color:var(--bg-color-secondary)] flex flex-col w-full lg:w-1/3
         rounded-lg h-fit p-4 gap-4 shadow-md mt-auto lg:m-0 sticky left-0 bottom-0 z-[998] lg:top-[130px]">
            <div className="flex justify-between items-center">
                <span>Resumen de compra</span>
                {
                    hash !== '#cart' &&
                    <Link to="#cart" className="text-[color:var(--success)] font-bold text-sm underline">Volver al carrito</Link>
                }
            </div>
            <hr />
            { items.length > 0 ? <Summary />  : <EmptySummary /> }
        </div>
    )
}
