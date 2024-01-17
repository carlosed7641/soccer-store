import { useEffect, useState } from 'react'
import { useFiltersStore } from '../store'

export const useFiltersQuery = () => {

    const { filters } = useFiltersStore()
    const [filtersQuery, setFiltersQuery] = useState('')

    useEffect(() => {

        const filter = Object.keys(filters).map(key => {
            //value.toLowerCase().replace(/\s+/g, '-')
            const values = filters[key].map(value => encodeURIComponent(value.replace(/\s+/g, '-'))).join('/')
            return values ? `${key}=${values}` : ''
        }).join('&')

        setFiltersQuery(filter)

    }, [filters])

    return { filtersQuery }
}