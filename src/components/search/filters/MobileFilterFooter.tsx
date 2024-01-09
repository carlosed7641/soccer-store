import { useFiltersStore } from '../../../store'

export const MobileFilterFooter = () => {
    
    const { clearFilters, setShowFilters } = useFiltersStore()

    return (
        <div className="flex gap-2 md:flex-col fixed bottom-0 left-0 w-full p-4 bg-[color:var(--bg-color-secondary)]">
            <button onClick={clearFilters} className="bg-[color:var(--bg-color-secondary)] text-[var(--button-color)] text-center rounded-md px-4 text-sm font-semibold py-2.5 w-1/2 border border-[color:var(--button-color)] md:w-full" >Limpiar</button>
            <button onClick={() => setShowFilters(false)} className="bg-[color:var(--button-color)] text-[var(--bg-color-secondary)] text-center rounded-md px-4 text-sm font-semibold py-2.5 w-1/2 md:w-full">Aplicar</button>
        </div>
    )
}
