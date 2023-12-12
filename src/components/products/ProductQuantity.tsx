
interface PropsProductQuantity {
    quantity: number
    setQuantity: React.Dispatch<React.SetStateAction<number>>
}

export const ProductQuantity = ({quantity, setQuantity}: PropsProductQuantity) => {

    const handleDecrement = () => {
        if (quantity === 1) return
        setQuantity(quantity - 1)
    }

    const handleIncrement = () => {
        setQuantity(quantity + 1)
    }

    return (
        <div className="flex w-1/4">
            <button className="bg-[color:var(--primary-color)] rounded-s-2xl w-1/4" onClick={handleDecrement}>-</button>
            <input type="number" min={1} value={quantity} className="py-2 flex justify-center text-center m-0 w-1/2" onChange={(e: React.FormEvent<HTMLInputElement>) => setQuantity(Number(e.currentTarget.value))} />
            <button className="bg-[color:var(--primary-color)] rounded-e-2xl w-1/4" onClick={handleIncrement}>+</button>
        </div>
    )
}
