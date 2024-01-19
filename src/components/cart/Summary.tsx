import { Link } from 'react-router-dom'
import { Total } from './Total'
import { PropsCartSummary } from '../../types'

export const Summary = ({ items }: PropsCartSummary) => {
    return (
        <>
            <div className="flex justify-between">
                <span>Productos ({items.reduce((acc, item) => acc + item.quantity, 0)})</span>
                <Total items={items} />
            </div>
            <div className="flex justify-between">
                <span>Envío</span>
                <span className="text-[color:var(--success)] font-bold">Gratis</span>
            </div>
            <hr />
            <div className="flex justify-between">
                <span>Total</span>
                <Total items={items} />
            </div>
            <Link to="#profile" className="text-center first-letter bg-[color:var(--success)] rounded-lg py-2 text-[color:var(--bg-color-secondary)] font-bold">Finalizar compra</Link>
            <Link to="/" className="text-center underline font-bold text-[color:var(--success)] hidden lg:block">Buscar más productos</Link>
        </>
    )
}
