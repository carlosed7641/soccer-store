import { validatePriceRange } from '@/helpers'
import { ProductProps } from '@/types'
import { HIDDEN_FILTERS } from '@/utils'

export const filterOutBadFilters = (urlQuery: string[]) => {

    return urlQuery.filter(filter => (
        filter.includes('=') && filter.slice(filter.indexOf('=') + 1).length > 0
    ))
    
}

export const getValidURLFilters = (product: ProductProps, urlFilters: string[]) => {

    return urlFilters.map(filter => {

        const [key, values] = filter.split('=')

        // To filter out bad keys
        if (key !== 'price' && (!Object.keys(product).includes(key) || HIDDEN_FILTERS.includes(key))) return

        if (key === 'price') {
            const isValidPrice = validatePriceRange(values)
            if (!isValidPrice) return
        }

        const valuesArray = values.split('/').map(value => decodeURIComponent(value.replace(/-/g, ' ')))

        return {
            [key]: valuesArray
        }

    }).reduce((acc, curr) => ({ ...acc, ...curr }), {})

}