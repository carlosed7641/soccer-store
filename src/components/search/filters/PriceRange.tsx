import Range from '@mui/material/Slider'
import { useEffect, useState } from 'react'
import { useFiltersStore } from '../../../store'

interface PriceRangeProps {
    min: number
    max: number
}

export const PriceRange = ({ min, max }: PriceRangeProps) => {

    const [value, setValue] = useState([min, max])
    const { setFilters } = useFiltersStore()

    const handleChange = (_: Event, newValue: number | number[]) => {
        setValue(newValue as number[])
        setFilters(newValue.toString(), 'price')
    }

    useEffect(() => setValue([min, max]), [min, max])

    return (
        <div className="py-3 flex flex-col gap-3">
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
            <div className="flex gap-3 justify-center">
                {value.map((v, index) => (
                    <span key={index}>${v.toLocaleString("ES-es")}</span>
                ))}
            </div>
        </div>
    )
}
