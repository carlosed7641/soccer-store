import { useEffect, useState } from 'react'
import { useSearchProductStore } from '../../../store'
import { FilterTitle, FilterValues } from './index'

export const Filter = ({ filter: title }: { filter: string }) => {

    const [isOpen, setIsOpen] = useState(false)
    const { products } = useSearchProductStore()

    useEffect(() => setIsOpen(false), [products])

    return (
        <>
            <hr />
            <div className="flex items-center justify-between py-3 cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
                <FilterTitle title={title} />
            </div>
            <div className={`grid ${isOpen ? 'grid-rows-[1fr] pb-2' : 'grid-rows-[0fr]'}`} style={{ transition: 'grid-template-rows 0.5s ease-out' }}>
                <ul className={`overflow-hidden text-[var(--text-secondary)] pl-2.5 flex flex-col gap-2 text-sm`}>
                    <FilterValues
                        filter={title}
                    />
                </ul>
            </div>
        </>

    )
}
