import { useProductStore } from '../../store'

export const ProductInfo = () => {

    const { product } = useProductStore()

    return (
        <div>
            <div className="flex flex-col lg:flex-row justify-between text-lg text-[color:var(--text-secondary)]">
                <p>{product.brand}</p>
                <p>Ref: {product.reference}</p>
            </div>
            <h3 className="text-2xl">{product.name}</h3>
        </div>
    )
}
