import { create } from 'zustand'
import { Filters, FiltersState } from '../types'

export const useFiltersStore = create<FiltersState>(set => ({
    filters: {},
    activeFilter: '',
    showFilters: false,
    clearFilters: () => set({ filters: {} }),
    setActiveFilter: (activeFilter) => set({ activeFilter }),
    setShowFilters: (showFilters) => set({ showFilters }),
    setFilters: (value, title) =>
        set(state => {       
            const existingValues = state.filters[title] || [] 
            const updatedValues = 
                title === 'price' ? (!value.length || value === existingValues[0]  ? [] : [value]) :
                existingValues.includes(value)
                    ? existingValues.filter(existingValue => existingValue !== value)
                    : [...existingValues, value]

            const updatedFilters = {
                ...state.filters,
                [title]: updatedValues
            }

            const filtersWithoutEmptyArrays = Object.keys(updatedFilters).reduce(
                (acc, key) => {
                    if (updatedFilters[key].length > 0) {
                        acc[key] = updatedFilters[key]
                    }
                    return acc
                },
                {} as Filters
            )

            return {
                filters: filtersWithoutEmptyArrays
            }
        })
}))