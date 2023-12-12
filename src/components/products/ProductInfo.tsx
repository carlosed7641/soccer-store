export const ProductInfo = ({brand, reference, name}: {brand: string, reference: string, name: string}) => {
    return (
        <div>
            <div className="flex flex-col lg:flex-row justify-between text-lg text-[color:var(--text-secondary)]">
                <p>{brand}</p>
                <p>Ref: {reference}</p>
            </div>
            <h3 className="text-2xl">{name}</h3>
        </div>
    )
}
