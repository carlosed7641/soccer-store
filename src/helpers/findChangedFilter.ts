import { Filters } from '../types'

export const findChangedFilter = (filter: Filters, filterState: Filters) => {

    const removedFilter = []

    for (const key in filter) {

        // If the filter is not in the url
        if (!(key in filterState)) {
            removedFilter.push(key, ...filter[key])
        } else {
            // If the filter is in the url but the value is not
            const valueDifference = filter[key].filter(value => !filterState[key].includes(value))
            if (valueDifference.length > 0) {
                removedFilter.push(key, ...valueDifference)
            }
        }
    }

    return removedFilter
}