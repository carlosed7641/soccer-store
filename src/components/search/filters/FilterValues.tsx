import { useFiltersStore, useSearchProductStore } from '@/store'
import { PriceRange } from './index'
import { FilterValuesProps, ProductProps } from '@/types'


export const FilterValues = ({ filter, isMobile }: FilterValuesProps) => {

    const { products } = useSearchProductStore()
    const { filters, setFilters } = useFiltersStore()
    const uniqueKeysSet = new Set()


    const handleChangeCheck = (e: React.ChangeEvent<HTMLInputElement>) => {

        const { value } = e.target

        setFilters(value, filter)
    }

    const isFilterChecked = (productValue: string) => {

        if (!Object.keys(filters).length) return false

        return Object.keys(filters).some(key =>
            key !== 'price' && key === filter && filters[key].some(value => productValue === value)
        )

    }

    return (
        <>
            {
                products.map((value, idx) => {
    
                     const productValue =  filter === 'subcategory' ? value.subcategory.name : value[filter as keyof ProductProps]?.toString()

                    if (uniqueKeysSet.has(productValue)) return

                    uniqueKeysSet.add(productValue)

                    return (
                        <div key={idx}>
                            {
                                isMobile ?
                                    filter === 'price' ?
                                        <PriceRange />
                                        :
                                        <li className="flex items-center gap-2 py-3 text-lg">
                                            <input className="cursor-pointer w-4 h-4" type="checkbox" id={`${productValue}-mb`} value={productValue}
                                                onChange={handleChangeCheck} checked={isFilterChecked(productValue!)} />
                                            <label className="cursor-pointer" htmlFor={`${productValue}-mb`}>{productValue}</label>
                                        </li>
                                    :
                                    <li className="flex items-center gap-1">
                                        <input className="cursor-pointer" type="checkbox" id={productValue} value={productValue}
                                            onChange={handleChangeCheck} checked={isFilterChecked(productValue!)} />
                                        <label className="cursor-pointer" htmlFor={productValue}>{productValue}</label>
                                    </li>
                            }
                        </div>
                    )
                })}
        </>
    )
}
