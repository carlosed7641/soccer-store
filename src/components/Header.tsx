import { useEffect, useState } from 'react'
import { PiShoppingCartLight } from 'react-icons/pi'
import { Searcher } from './Searcher'
import { NavMobileMenu } from './NavMobileMenu'
import { Category } from '../types'
import { getCategories } from '../api/categories'
import { List } from './List'
import { useFetchData } from '../hooks/useFetchData'
import logo from '../assets/logo.png'

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [width, setWidth] = useState(window.innerWidth)
  const { data: categories, loading } = useFetchData({ fetchDataFunction: getCategories })

  const handleResize = () => setWidth(window.innerWidth)

  useEffect(() => {
    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (

    <header className="bg-[color:var(--primary-color)]">
      <div className="p-3 lg:p-4 max-w-6xl m-auto">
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
              <PiShoppingCartLight size={width > 1280 ? 33 : 25} />
            </button>
          </div>
        </div>
        <div className="hidden items-center justify-between xl:flex">
          <ul className="flex items-center gap-3 pt-4">
            <p className="text-sm font-bold">Categorías:</p>
            {loading ? <span className="text-sm text-[rgba(51,51,51,.6)] font-light">Cargando...</span> :
              categories?.map((props: Category) => (
                <List name={props.name}
                  classes={{ listItem: 'leading-5', link: 'text-[rgba(51,51,51,.6)] font-light hover:underline', linkText: 'text-sm' }}
                  key={props.id} />
              ))
            }
          </ul>
          <ul className="flex items-center gap-3 pt-4">
            <li className="leading-5">
              <a href="/" className="text-[rgba(51,51,51,.6)] font-light hover:underline">
                <span className="text-sm">Ofertas</span>
              </a>
            </li>
            <li className="leading-5">
              <a href="/" className="text-[rgba(51,51,51,.6)] font-light hover:underline">
                <span className="text-sm">Crear cuenta</span>
              </a>
            </li>
            <li className="leading-5">
              <a href="/" className="text-[rgba(51,51,51,.6)] font-light hover:underline">
                <span className="text-sm">Ingresar</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
      <nav className={`bg-[color:var(--bg-color)] h-full fw-full flex flex-col justify-between ${isMenuOpen ? '' : 'hidden'}`.trim()}>
        <NavMobileMenu />
      </nav>
    </header>
  )
}
