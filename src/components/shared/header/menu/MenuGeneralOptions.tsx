import { MdOutlineLocalOffer } from 'react-icons/md'
import { Link } from 'react-router-dom'

export const MenuGeneralOptions = () => {
    return (
        <ul className="flex items-center gap-3 pt-4">
            <li className="leading-5">
                <Link to="/offers" className="hover:underline flex gap-1 items-center font-bold">
                    <MdOutlineLocalOffer size={18} />
                    <span className="text-sm">Ofertas</span>
                </Link>
            </li>
            <li className="leading-5">
                <Link to="/sign-up" className="text-[var(--text-secondary)] font-light hover:underline">
                    <span className="text-sm">Crear cuenta</span>
                </Link>
            </li>
            <li className="leading-5">
                <Link to="/login" className="text-[var(--text-secondary)] font-light hover:underline">
                    <span className="text-sm">Ingresar</span>
                </Link>
            </li>
        </ul>
    )
}
