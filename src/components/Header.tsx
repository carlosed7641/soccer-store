import { useState } from 'react'
import { PiShoppingCartLight } from 'react-icons/pi'
import { Searcher } from './Searcher'
import { NavMobileMenu } from './NavMobileMenu'
import { Category } from '../types'
import { getCategories } from '../api/categories'
import { List } from './List'
import { useFetchData } from '../hooks/useFetchData'
import { useResize } from '../hooks/useResize'
import { BREAKPOINT_LG } from '../utils/const'
import { BackToTopButton } from './BackToTopButton'
import { MdOutlineLocalOffer } from 'react-icons/md'
import logo from '../assets/logo.png'

export const Header = () => {
  const { width } = useResize()
  const { data: categories, loading } = useFetchData({ fetchDataFunction: getCategories })
  const [isMenuOpen, setIsMenuOpen] = useState(false)


  return (

    <header className="bg-[color:var(--primary-color)] sticky w-full top-0 z-[999]">
      <div className="p-3 lg:p-4 max-w-7xl m-auto">
        <div className="flex justify-between items-center gap-3">
          <a href="/">
            <img className="w-14 xl:w-16" src={logo} alt="logo" />
          </a>
          <Searcher />
          <div className="flex gap-3 items-center">
            <button className="hamburguer-menu xl:hidden" aria-expanded={isMenuOpen} onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <span className="my-1.5 block w-6 h-px transition-all duration-200 rounded-3xl bg-[color:var(--text-color)]"></span>
              <span className="my-1.5 block w-6 h-px transition-all duration-200 rounded-3xl bg-[color:var(--text-color)]"></span>
              <span className="my-1.5 block w-6 h-px transition-all duration-200 rounded-3xl bg-[color:var(--text-color)]"></span>
            </button>
            <button>
              <PiShoppingCartLight size={width > BREAKPOINT_LG ? 33 : 25} />
            </button>
          </div>
        </div>
        <div className="hidden items-center justify-between xl:flex">
          <ul className="flex items-center gap-3 pt-4">
            <p className="text-sm font-bold">Categorías:</p>
            {loading ? <span className="text-sm text-[var(--text-secondary)] font-light">Cargando...</span> :
              categories?.map((props: Category) => (
                <List name={props.name}
                  classes={{ listItem: 'leading-5', link: 'text-[var(--text-secondary)] font-light hover:underline', linkText: 'text-sm' }}
                  key={props.id} />
              ))
            }
          </ul>
          <ul className="flex items-center gap-3 pt-4">
            <li className="leading-5">
              <a href="/" className="hover:underline flex gap-1 items-center font-bold">
                <MdOutlineLocalOffer size={18} />
                <span className="text-sm">Ofertas</span>
              </a>
            </li>
            <li className="leading-5">
              <a href="/" className="text-[var(--text-secondary)] font-light hover:underline">
                <span className="text-sm">Crear cuenta</span>
              </a>
            </li>
            <li className="leading-5">
              <a href="/" className="text-[var(--text-secondary)] font-light hover:underline">
                <span className="text-sm">Ingresar</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
      <nav className={`bg-[color:var(--bg-color-secondary)] h-full fw-full flex flex-col justify-between ${isMenuOpen ? '' : 'hidden'}`.trim()}>
        <NavMobileMenu />
      </nav>
      <BackToTopButton />
    </header>
  )
}
