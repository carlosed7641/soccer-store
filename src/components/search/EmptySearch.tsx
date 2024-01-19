import { Link } from 'react-router-dom'
import { LuSearchX } from 'react-icons/lu'

export const EmptySearch = () => {
  return (
    <div className="flex justify-center items-center">
      <div className="bg-[color:var(--bg-color-secondary)] p-10 flex flex-col lg:flex-row justify-center items-center mt-10 gap-5">
        <LuSearchX className="text-[5rem] lg:text-[7rem] text-[color:var(--success)]" />
        <div className="text-[color:var(--text-color)] justify-center flex flex-col gap-5">
          <p className="text-base lg:text-2xl">No hay productos que coincidan con tu búsqueda</p>
          <ul className="ml-4 text-[var(--text-secondary)] font-light">
            <li className="list-[initial]"><span className="font-normal text-[color:var(--text-color)]">Revisa la ortografía</span> de la palabra.</li>
            <li className="list-[initial]">Utiliza <span className="font-normal text-[color:var(--text-color)]">palabras más genéricas</span> o menos palabras</li>
            <li className="list-[initial]"><Link to="/categories" className="ffont-normal text-[color:var(--text-color)]">Navega por las categorías </Link>para encontrar un producto similar</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
