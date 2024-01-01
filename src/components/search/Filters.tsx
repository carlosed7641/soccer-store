import { Filter, PriceRange } from './filters/index'
import { useFiltersStore } from '../../store'
import { SearchResultProps } from '../../types'
import { HIDDEN_FILTERS } from '../../utils'
import { getPriceRanges } from '../../helpers'


export const Filters = ({ products }: SearchResultProps) => {

    const { min, max } = getPriceRanges(products)
    const { filters } = useFiltersStore()

    return (
        <div className="border h-fit hidden lg:flex flex-col w-[20%] bg-[color:var(--bg-color-secondary)] px-5">
            <div className="flex justify-between">
                <span className="font-bold py-3">Filtros</span>
                {Object.keys(filters).length > 0 && <button className="text-sm text-[var(--success)] underline">Limpiar</button>}
            </div>
            <ul className="text-[var(--text-secondary)] pl-2.5 pb-2 flex flex-col gap-2 text-sm">
                {
                    Object.keys(filters).map(key => key !== 'price' && filters[key].map(value => (   
                        <li className="flex items-center gap-1" key={value}>
                            <input className="cursor-pointer" type="checkbox" id={value} value={value} checked />
                            <label className="cursor-pointer" htmlFor={value}>{value}</label>
                        </li>
                    )))
                }
            </ul>
            {
                Object.keys(products[0]).map(value => !HIDDEN_FILTERS.includes(value) &&
                    <Filter
                        title={value}
                        products={products}
                        key={value}
                    />
                )
            }
            <hr />
            <PriceRange min={min} max={max} />
        </div>
    )
}
