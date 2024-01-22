
import { useState } from 'react'
import { useCartStore } from '../../../store/cartStore'
import { options } from '../../../utils'

interface Props {
    id: number
    quantity: number
}

export const Quantity = ({ id, quantity }: Props) => {

    const { updateQuantity } = useCartStore()
    const [value, setValue] = useState(quantity)

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (Number(e.target.value) > 0) setValue(Number(e.target.value))
    }

    const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setValue(Number(e.target.value))
        updateQuantity(id, Number(e.target.value))
    }

    return (

        <div className="order-2 md:order-1">
            {
                quantity >= 10 ?
                    <input type="number"
                        min={1}
                        className="border p-1.5 rounded-md w-20 text-center"
                        value={value}
                        onChange={handleInputChange}
                        onBlur={() => updateQuantity(id, value)} />
                    :
                    <select className="border p-1.5 rounded-md w-20 text-center cursor-pointer" value={value} onChange={handleSelectChange}>
                        {options.map((option, index) => (
                            <option key={index} value={option}>{option}</option>
                        ))}
                    </select>
            }
        </div>


    )
}
