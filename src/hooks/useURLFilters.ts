import { useEffect, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { useFiltersStore } from '../store'
import { useFiltersQuery } from './index'
import { HIDDEN_FILTERS, products } from '../utils'
import { Filters as FiltersType } from '../types'

export const useURLFilters = () => {

    const { filters, setFilters, clearFilters } = useFiltersStore()
    const navigate = useNavigate()
    const { pathname, search } = useLocation()
    const { filtersQuery } = useFiltersQuery()
    const { search: searchPage } = useParams()

    const [stopProgagation, setStopProgagation] = useState(false)

    useEffect(() => {

        // To avoid infinite loop
        if (searchPage && pathname + search.split('&')[0] === pathname + search) {
            return
        } else {
            if (pathname + search === pathname) return
        }

        if (!Object.keys(filters).length && stopProgagation) return navigate(searchPage ? pathname + search.split('&')[0] : pathname)

        if (stopProgagation) return

        const urlQuery = searchPage ? search.split('&').slice(1) : search.slice(1).split('&')


        // To filter the bad filters
        const urlQueryFilters = urlQuery.filter(filter => (
            filter.includes('=') && filter.slice(filter.indexOf('=') + 1).length > 0
        ))

        if (!urlQueryFilters.length) {

            if (searchPage && pathname + search.split('&')[0] === pathname + search) return
            else if (pathname + search === pathname) return

            return navigate(searchPage ? pathname + search.split('&')[0] : pathname)
        }

        const urlFilters = urlQueryFilters.map(filter => {

            const [key, values] = filter.split('=')

            if (key !== 'price' && (!Object.keys(products[0]).includes(key) || HIDDEN_FILTERS.includes(key))) return

            if (key === 'price') {
                const decodedPrice = decodeURIComponent(values)
                if (decodedPrice.includes(',')) {
                    const [min, max] = decodedPrice.split(',')
                    if (Number(min) <= 0 || Number(max) <= 0) return
                    if (Number.isNaN(Number(min)) || Number.isNaN(Number(max))) return
                } else return
            }

            const valuesArray = values.split('/').map(value => decodeURIComponent(value.replace(/-/g, ' ')))
            return {
                [key]: valuesArray
            }
        }).reduce((acc, curr) => ({ ...acc, ...curr }), {})

        if (JSON.stringify(urlFilters) === JSON.stringify(filters)) return

        for (const key in urlFilters) {

            const values = urlFilters[key]

            for (const value of values) {
                setStopProgagation(true)
                setFilters(value, key)
            }

        }

    }, [filters])

    useEffect(() => {

        //const fullPath = pathname + search
        const pathWithoutFilters = searchPage ? pathname + search.split('&')[0] : pathname
        const pathWithNewFilter = searchPage ? `${pathWithoutFilters}&${filtersQuery}` : `${pathWithoutFilters}?${filtersQuery}`
        const newFiltersQuery = searchPage ? search.split('&').slice(1).join('&') : search.slice(1).split('&').join('&')

        if (!filtersQuery.length) return
        // // When filter is added or removed   
        if (newFiltersQuery === filtersQuery) return

        setStopProgagation(true)
        navigate(pathWithNewFilter)

    }, [filtersQuery])

    useEffect(() => {

        const urlQuery = searchPage ? search.split('&').slice(1) : search.slice(1).split('&')

        // To filter the bad filters
        const urlQueryFilters = urlQuery.filter(filter => (
            filter.includes('=') && filter.slice(filter.indexOf('=') + 1).length > 0
        ))

        if (!urlQueryFilters.length) return clearFilters()

        // To get the filters from the url in an object
        const urlFilters = urlQueryFilters.map(filter => {
            const [key, values] = filter.split('=')
            const valuesArray = values.split('/').map(value => decodeURIComponent(value.replace(/-/g, ' ')))
            return {
                [key]: valuesArray
            }
        }).reduce((acc, curr) => ({ ...acc, ...curr }), {})

        if (!urlFilters) return

        const removedFilter = findRemovedFilter(urlFilters)

        if (!removedFilter.length) return

        const value = removedFilter[1]
        const key = removedFilter[0]

        // To clear the removed filter
        setFilters(value, key)

    }, [search])

    useEffect(() => {

        const urlQuery = searchPage ? search.split('&').slice(1) : search.slice(1).split('&')

        // To filter the bad filters
        const urlQueryFilters = urlQuery.filter(filter => (
            filter.includes('=') && filter.slice(filter.indexOf('=') + 1).length > 0
        ))

        if (!urlQueryFilters.length) return clearFilters()

        // To get the filters from the url in an object
        const urlFilters = urlQueryFilters.map(filter => {
            const [key, values] = filter.split('=')
            const valuesArray = values.split('/').map(value => decodeURIComponent(value.replace(/-/g, ' ')))
            return {
                [key]: valuesArray
            }
        }).reduce((acc, curr) => ({ ...acc, ...curr }), {})

        const addedFilter = findAddedFilter(urlFilters)

        if (!addedFilter.length) return

        const value = addedFilter[1]
        const key = addedFilter[0]

        // To clear the removed filter
        setFilters(value, key)

    }, [search])

    const findRemovedFilter = (filter: FiltersType) => {

        const removedFilter = []

        for (const key in filters) {

            // If the filter is not in the url
            if (!(key in filter)) {
                removedFilter.push(key, ...filters[key])
            } else {
                // If the filter is in the url but the value is not
                const valueDifference = filters[key].filter(value => !filter[key].includes(value))
                if (valueDifference.length > 0) {
                    removedFilter.push(key, ...valueDifference)
                }
            }
        }

        return removedFilter
    }

    const findAddedFilter = (filter: FiltersType) => {

        const removedFilter = []

        for (const key in filter) {

            // If the filter is not in the url
            if (!(key in filters)) {
                removedFilter.push(key, ...filter[key])
            } else {
                // If the filter is in the url but the value is not
                const valueDifference = filter[key].filter(value => !filters[key].includes(value))
                if (valueDifference.length > 0) {
                    removedFilter.push(key, ...valueDifference)
                }
            }
        }

        return removedFilter
    }
}
