import { Total } from './'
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
            <button className="bg-[color:var(--success)] rounded-lg py-2 text-[color:var(--bg-color-secondary)] font-bold">Finalizar compra</button>
        </>
    )
}
