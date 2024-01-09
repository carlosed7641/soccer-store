import { AppliedFilters, ClearFilters, Filter, PriceRange } from './filters/index'
import { useSearchProductStore } from '../../store'
import { HIDDEN_FILTERS } from '../../utils'

export const Filters = () => {

    const { products } = useSearchProductStore()

    return (
        <div className="border h-fit hidden lg:flex flex-col w-[20%] bg-[color:var(--bg-color-secondary)] px-5">
            <div className="flex justify-between">
                <span className="font-bold py-3">Filtros</span>
                <ClearFilters />
            </div>
            <AppliedFilters />
            {
                Object.keys(products[0]).map(value => !HIDDEN_FILTERS.includes(value) &&
                    <Filter
                        filter={value}
                        key={value}
                    />
                )
            }
            <hr />
            <PriceRange />
        </div>
    )
}
