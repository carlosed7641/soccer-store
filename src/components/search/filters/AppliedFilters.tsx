import { useFiltersStore } from '../../../store'

export const AppliedFilters = () => {

    const { filters, setFilters, } = useFiltersStore()

    const handleChangeCheck = (e: React.ChangeEvent<HTMLInputElement>) => {

        const { value } = e.target

        const [title, valueFilter] = value.split('-')

        setFilters(valueFilter, title)
    }

    return (
        <ul className="text-[var(--text-secondary)] pl-2.5 pb-2 flex flex-col gap-2 text-sm">
            {
                Object.keys(filters).map(key => key !== 'price' && filters[key].map(value => (
                    <li className="flex items-center gap-1" key={value}>
                        <input className="cursor-pointer" type="checkbox" id={key + value} value={`${key}-${value}`} onChange={handleChangeCheck} checked />
                        <label className="cursor-pointer" htmlFor={key + value}>{value}</label>
                    </li>
                )))
            }
        </ul>
    )
}
