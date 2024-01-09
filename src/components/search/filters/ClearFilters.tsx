import { useFiltersStore } from '../../../store'

export const ClearFilters = () => {

    const { filters, clearFilters } = useFiltersStore()

    return (
        <>
            {Object.keys(filters).length > 0 && <button className="text-sm text-[var(--success)] underline" onClick={clearFilters}>Limpiar</button>}
        </>
    )
}
