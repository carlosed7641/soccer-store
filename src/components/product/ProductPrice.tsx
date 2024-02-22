import { DiscountTag } from '../DiscountTag'

export const ProductPrice = ({sellingPrice, listPrice}: {sellingPrice: number, listPrice: number}) => {
    return (
        <div className="flex items-center gap-4 py-4 lg:py-7">
            {sellingPrice !== listPrice && <p className="text-[var(--text-secondary)] line-through text-xl">${listPrice.toLocaleString('DE-de')}</p>}
            {
                sellingPrice !== listPrice ?
                    <>
                        <p className="font-bold text-xl lg:text-2xl">${sellingPrice.toLocaleString('DE-de')}</p>
                        <DiscountTag price={listPrice} priceWithDiscount={sellingPrice} fontSize='text-xl' />
                    </>
                    :
                    <p className="font-bold text-sm lg:text-lg">${sellingPrice.toLocaleString('DE-de')}</p>
            }
        </div>
    )
}
