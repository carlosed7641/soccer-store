import { useEffect } from 'react'
import { useFiltersStore } from '../store'
import { getFilteredProducts, sortProducts } from '../helpers'
import { ProductProps } from '../types'
import { useSearchProductStore } from '../store/searchStore'

export const useFilteredProducts = (products: ProductProps[], sort: string) => {
    
    const { filters } = useFiltersStore()
    const { setFilteredProducts } = useSearchProductStore()

    useEffect(() => {

        const initialFilteredProducts = getFilteredProducts(products, filters)
        const sortedProducts = sortProducts(initialFilteredProducts, sort)
        setFilteredProducts(sortedProducts)

    }, [products, filters, sort, setFilteredProducts])

}