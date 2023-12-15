import { Link } from 'react-router-dom'
import { PiUserCircleLight } from 'react-icons/pi'
import { HiOutlineHome } from 'react-icons/hi2'
import { MdOutlineLocalOffer } from 'react-icons/md'
import { IoShirtOutline } from 'react-icons/io5'
import { getCategories } from '../../../api/categories'
import { Category } from '../../../types'
import { MenuList } from './MenuList'
import { useFetchData } from '../../../hooks/useFetchData'

export const NavMobileMenu = () => {

    const { data: categories, loading } = useFetchData({fetchDataFunction: getCategories})

    return (
        <>
            <div className="bg-[color:var(--primary-color)] p-4">
                <div className="flex gap-3">
                    <PiUserCircleLight size={56} />
                    <div className="flex flex-col gap-1">
                        <p className="font-bold mb-1.5">Bienvenido</p>
                        <p className="font-light text-xs w-4/5">Ingresa a tu cuenta para ver tus compras, favoritos, etc.</p>
                    </div>
                </div>
                <div className="flex justify-between gap-2 mt-5 md:flex-col">
                    <Link to="/login" className="bg-[color:var(--button-color)] text-[var(--bg-color-secondary)] text-center rounded-md px-4 text-sm font-semibold py-2.5 w-1/2 md:w-full">Ingresar</Link>
                    <Link to="/sign-up" className="bg-[color:var(--bg-color-secondary)] text-[var(--button-color)] text-center rounded-md px-4 text-sm font-semibold py-2.5 w-1/2 border border-[color:var(--button-color)] md:w-full">Crear cuenta</Link>
                </div>
            </div>
            <ul className="px-4 py-2 border-b border-slate-200">
                <li className="leading-5 p-3">
                    <Link to="/" className="flex gap-2 items-center">
                        <HiOutlineHome size={18} />
                        <span className="text-sm">Inicio</span>
                    </Link>
                </li>
                <li className="leading-5 p-3">
                    <Link to="/ofertas" className="flex gap-2 items-center">
                        <MdOutlineLocalOffer size={18} />
                        <span className="text-sm">Ofertas</span>
                    </Link>
                </li>
            </ul>
            <ul className="px-4 py-2">
                <div className="flex items-center gap-2 p-3">
                    <IoShirtOutline size={20} />
                    <p className="text-sm">Categorías</p>
                </div>
                {loading ? 'Cargando...' :
                    categories?.map((props: Category) => (
                        <MenuList name={props.name}
                            classes={{ listItem: 'leading-5 p-3', link: '', linkText: 'text-sm' }}
                            key={props.id} />
                    ))
                }
            </ul>
        </>
    )
}
