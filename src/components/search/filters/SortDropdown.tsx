import { PiCaretDownBold, PiCaretUpBold } from 'react-icons/pi'
import { useSearchProductStore } from '../../../store'
import { useComponentVisible } from '../../../hooks'
import { sortProducts } from '../../../helpers'
import { SORT_OPTIONS } from '../../../utils'

export const SortDropdown = () => {

  const { ref, isComponentVisible, setIsComponentVisible } = useComponentVisible(false)
  const { filteredProducts, sort, setSort, setFilteredProducts } = useSearchProductStore()

  const handleClick = (id: string) => {
    if (id === sort) return
    handleChangeSort(id)
    setIsComponentVisible(false)
  }

  const handleChangeSort = (id: string) => {

    const sortedProducts = sortProducts(filteredProducts, id)
    setSort(id)
    setFilteredProducts(sortedProducts)

  }

  const value = SORT_OPTIONS.find(v => v.id === sort)?.value

  return (
    <div className="block bg-[color:var(--bg-color-secondary)] cursor-pointer lg:min-w-[150px] relative rounded-3xl lg:rounded-none"
      ref={ref as React.RefObject<HTMLDivElement>}
      onClick={(e) => e.stopPropagation()}>
      <button className="flex gap-2 justify-center lg:justify-between w-full items-center px-2" onClick={() => setIsComponentVisible(!isComponentVisible)}>
        <span>{value}</span>
        {
          isComponentVisible ?
            <PiCaretUpBold />
            :
            <PiCaretDownBold />
        }
      </button>
      {
        isComponentVisible &&
        <ul className="bg-[color:var(--bg-color-secondary)] w-full absolute border-t border-[color:var(--border-color)] shadow-md">
          {
            SORT_OPTIONS.map((option, idx) => (
              <li className={`${sort === option.id ? 'bg-[color:var(--success)] text-[color:var(--bg-color-secondary)]' : 'hover:bg-[color:var(--secondary-color)]'} px-1.5`} key={idx}>
                <button className="flex justify-start w-full px-2" onClick={() => handleClick(option.id)}>
                  <span>{option.value}</span>
                </button>
              </li>
            ))
          }
        </ul>
      }
    </div>
  )
}