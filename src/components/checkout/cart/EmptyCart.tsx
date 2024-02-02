import { Link } from 'react-router-dom'
import { PiShoppingCartLight } from 'react-icons/pi'

export const EmptyCart = () => {
    return (
        <>
            <PiShoppingCartLight size={90} />
            <p className="flex flex-col gap-2 text-center">
                <span className="text-xl">¡Empieza un carrito de compras!</span>
                <span className="text-sm text-[color:var(--text-secondary)]">Suma los productos que te interesen.</span>
            </p>
            <Link to="/" className="bg-[color:var(--button-color)] text-[var(--bg-color-secondary)] text-center rounded-md px-4 text-sm font-semibold py-2.5">Explorar productos</Link>
        </>
    )
}
