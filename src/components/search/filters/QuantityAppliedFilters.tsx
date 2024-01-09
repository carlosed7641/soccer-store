import { useFiltersStore } from '../../../store'


export const QuantityAppliedFilters = ({ title }: { title: string }) => {

    const { filters } = useFiltersStore()

    return (
        <>
            {Object.keys(filters).map(key => (
                key === title && filters[key].length > 0 &&
                <span className="bg-[color:var(--success)] rounded-full w-5 h-5 text-[12px]
                        flex items-center justify-center text-[color:var(--bg-color)] font-bold" key={key}>{filters[key].length}</span>
            ))}
        </>
    )
}
