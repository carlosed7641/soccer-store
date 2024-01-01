
import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useFiltersStore } from '../../../store'
import { FilterProps, ProductProps } from '../../../types'

export const FilterContent = ({ title, products }: FilterProps) => {

    const { pathname, search } = useLocation()
    const path = pathname + search.split('&')[0]
    const { filters, setFilters } = useFiltersStore();
    const navigate = useNavigate()
    const uniqueKeysSet = new Set()

    const handleChangeCheck = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { value } = e.target

        setFilters(value, title)
    }

    useEffect(() => {

        const query = Object.keys(filters).map(key => {

            const values = filters[key].map(value => encodeURIComponent((value.toLocaleLowerCase().replace(/\s+/g, '-')))).join('/')
            return values ? `${key}=${values}` : ''

        }).join('&')


        if (!query) return navigate(path)

        const url = `${path}${`&${query}`}`

        navigate(url)

    }, [path, filters, navigate])


    return (

        <ul className={`overflow-hidden text-[var(--text-secondary)] pl-2.5 flex flex-col gap-2 text-sm`}>
 
            {
                products.map(value => {

                    const productValue = value[title as keyof ProductProps]

                    if (uniqueKeysSet.has(productValue)) return

                    uniqueKeysSet.add(productValue)

                    return (
                        <li className="flex items-center gap-1" key={value.id}>
                            <input className="cursor-pointer" type="checkbox" id={productValue.toString()} value={productValue} onChange={handleChangeCheck} />
                            <label className="cursor-pointer" htmlFor={productValue.toString()}>{productValue}</label>
                        </li>
                    )

            })}
        </ul>
        
    )
}
