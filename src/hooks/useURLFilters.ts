import { useEffect, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { useFiltersStore, useSearchProductStore } from '@/store'
import { useFiltersQuery } from '@/hooks'
import { findChangedFilter, filterOutBadFilters, getValidURLFilters } from '@/helpers'

export const useURLFilters = () => {

    const [stopProgagation, setStopProgagation] = useState(false)
    const navigate = useNavigate()
    const { pathname, search } = useLocation()
    const { search: searchPage } = useParams()
    const { filtersQuery } = useFiltersQuery()
    const { filters, setFilters, clearFilters } = useFiltersStore()
    const { products } = useSearchProductStore()


    // To set the filters from the url when coming from the URL
    useEffect(() => {

        const pathWithoutFilters = searchPage ? pathname + search.split('&')[0] : pathname

        // To validate if the url is without filters to avoid going to the same path
        if (searchPage && pathname + search.split('&')[0] === pathname + search) return
        else if (pathname + search === pathname) return

        // For cleaned the last filter on the URL when coming from the URL
        if (!Object.keys(filters).length && stopProgagation) return navigate(pathWithoutFilters)

        // To avoid infinite loop
        if (stopProgagation) return

        const urlQuery = searchPage ? search.split('&').slice(1) : search.slice(1).split('&')

        // To filter out bad filters
        const urlQueryFilters = filterOutBadFilters(urlQuery)

        if (!urlQueryFilters.length) return navigate(pathWithoutFilters)

        const urlFilters = getValidURLFilters(products[0], urlQueryFilters)
        // To avoid infinite loop - {} === {}
        if (JSON.stringify(urlFilters) === JSON.stringify(filters)) return

        // if (Object.keys(filters).length > 0) 
            setStopProgagation(true)

        // To set the filters from the url
        for (const key in urlFilters) {

            const values = urlFilters[key]

            for (const value of values) {

                setFilters(value, key)
            }

        }

    }, [filters]) // eslint-disable-line react-hooks/exhaustive-deps

    // To navigate to the url when the filters change
    useEffect(() => {

        const pathWithoutFilters = searchPage ? pathname + search.split('&')[0] : pathname
        const pathWithNewFilter = searchPage ? `${pathWithoutFilters}&${filtersQuery}` : `${pathWithoutFilters}?${filtersQuery}`
        const newFiltersQuery = searchPage ? search.split('&').slice(1).join('&') : search.slice(1).split('&').join('&')

        if (!filtersQuery.length) return

        // To validate if the url has the same filters to avoid going to the same path
        if (newFiltersQuery === filtersQuery) return

        // To avoid infinite loop
        setStopProgagation(true)

        navigate(pathWithNewFilter)

    }, [filtersQuery]) // eslint-disable-line react-hooks/exhaustive-deps

    // To add or clear the filters when the url changes
    useEffect(() => {

        const urlQuery = searchPage ? search.split('&').slice(1) : search.slice(1).split('&')

        // To filter the bad filters
        const urlQueryFilters = filterOutBadFilters(urlQuery)

        if (!urlQueryFilters.length) return clearFilters()

        const urlFilters = getValidURLFilters(products[0], urlQueryFilters)

        if (!urlFilters) return

        const addedFilter = findChangedFilter(urlFilters, filters)
        const removedFilter = findChangedFilter(filters, urlFilters)

        if (addedFilter.length > 0) {

            const value = addedFilter[1]
            const key = addedFilter[0]

            setFilters(value, key)
        }

        if (removedFilter.length > 0) {

            const value = removedFilter[1]
            const key = removedFilter[0]

            setFilters(value, key)
        }

    }, [search]) // eslint-disable-line react-hooks/exhaustive-deps


}
