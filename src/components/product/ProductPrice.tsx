import { useProductStore } from '@/store'
import { DiscountTag } from '@/components/shared'

export const ProductPrice = () => {

    const { product } = useProductStore()

    return (
        <div className="flex items-center gap-4 py-4 lg:py-7">
            {product.sellingPrice !== product.listPrice && <p className="text-[var(--text-secondary)] line-through text-xl">${product.listPrice.toLocaleString('DE-de')}</p>}
            {
                product.sellingPrice !== product.listPrice ?
                    <>
                        <p className="font-bold text-xl lg:text-2xl">${product.sellingPrice.toLocaleString('DE-de')}</p>
                        <DiscountTag
                            price={product.listPrice}
                            priceWithDiscount={product.sellingPrice}
                            fontSize='text-xl'
                        />
                    </>
                    :
                    <p className="font-bold text-sm lg:text-lg">${product.sellingPrice.toLocaleString('DE-de')}</p>
            }
        </div>
    )
}
