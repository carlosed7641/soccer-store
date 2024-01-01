import { useState } from 'react'
import { FilterTitle, FilterContent } from './index'
import { FilterProps } from '../../../types'

export const Filter = ({ products, title }: FilterProps) => {

    const [isOpen, setIsOpen] = useState(false)

    return (

        <>
            <hr />
            <div className="flex items-center justify-between py-3 cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
                <FilterTitle title={title} />
            </div>
            <div className={`grid ${isOpen ? 'grid-rows-[1fr] pb-2' : 'grid-rows-[0fr]'}`} style={{ transition: 'grid-template-rows 0.5s ease-out' }}>
                <FilterContent products={products} title={title} />
            </div>
        </>

    )
}
