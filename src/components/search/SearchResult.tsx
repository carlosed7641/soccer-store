import { useEffect } from 'react'
import { useSearchProductStore } from '../../store'
import { Filters, SearchQuantity } from './index'
import { SortDropdown } from './filters/index'
import { MobileOptions } from './MobileOptions'
import { ProductsResult } from './ProductsResult'
import { useFilteredProducts, useURLFilters } from '../../hooks'

export const SearchResult = () => {

    const { products, filteredProducts, sort, setSort } = useSearchProductStore()

    useFilteredProducts(products, sort)
    useURLFilters()
    useEffect(() => setSort('default'), [products, setSort])

    return (
        <>
            <div className="flex flex-col lg:flex-row justify-between lg:flex lg: bg-[color:var(--bg-color)]">
                <SearchQuantity />
                <MobileOptions />
                {
                    filteredProducts.length > 0 &&
                    <div className="hidden lg:flex items-center flex-col">
                        <div className="my-3 flex gap-2">
                            <span className="block font-bold">Ordenar por:</span>
                            <SortDropdown />
                        </div>
                    </div>
                }
            </div>
            <div className="flex gap-4">
                <Filters />
                <ProductsResult />
            </div>
        </>
    )
}
