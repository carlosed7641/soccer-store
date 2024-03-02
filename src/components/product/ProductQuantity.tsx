interface PropsProductQuantity {
    quantity: number
    setQuantity: React.Dispatch<React.SetStateAction<number>>
}

export const ProductQuantity = ({ quantity, setQuantity }: PropsProductQuantity) => {

    const handleDecrement = () => {
        if (quantity === 1) return
        setQuantity(quantity - 1)
    }

    const handleIncrement = () => {
        setQuantity(quantity + 1)
    }

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (Number(e.target.value) > 0) setQuantity(Number(e.target.value))
    }

    return (
        <div className="flex w-1/4">
            <button className="bg-[color:var(--primary-color)] rounded-s-2xl w-1/4" onClick={handleDecrement}>-</button>
            <input type="number" min={1} value={quantity} className="py-2 flex justify-center text-center m-0 w-1/2" onChange={handleInputChange} />
            <button className="bg-[color:var(--primary-color)] rounded-e-2xl w-1/4" onClick={handleIncrement}>+</button>
        </div>
    )
}
