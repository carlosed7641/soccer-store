import { useEffect, useState } from 'react'
import Range from '@mui/material/Slider'
import { useFiltersStore, useSearchProductStore } from '../../../store'
import { getPriceRanges } from '../../../helpers'

export const PriceRange = () => {

    const [value, setValue] = useState<number[]>([])
    const { setFilters, filters } = useFiltersStore()
    const { products } = useSearchProductStore()
    const { min, max } = getPriceRanges(products)

    const handleChange = (_: Event, newValue: number | number[]) => {
        setFilters(newValue.toString(), 'price')
    }

    useEffect(() => {
        if (Object.prototype.hasOwnProperty.call(filters, 'price')) {

            const value = filters.price[0].split(',').map((v: string) => parseInt(v))

            if (value[0] === min && value[1] === max) setFilters('', 'price')
            
            setValue(value)

        } else setValue([min, max])

    }, [filters, setFilters, min, max])


    return (
        <div className="py-3 flex flex-col gap-1">
            <span className="font-bold block">Rango de precios</span>
            <Range
                size="small"
                min={min}
                max={max}
                value={value}
                onChange={handleChange}
                valueLabelDisplay="auto"
                style={{ color: 'var(--success)', cursor: 'ew-resize' }}
            />
            <div className="flex justify-center">
                {value.map((v, index) => (
                    <p key={index}>
                        <span>${v.toLocaleString("ES-es")}</span>
                        {index === 0 && <span className="mx-1">-</span>}
                    </p>
                ))}
            </div>
        </div>
    )
}
