import { FC } from 'react'
import { Link } from 'react-router-dom'
import { DiscountTag } from '@/components'
import { createLink } from '@/helpers'
import { ProductProps } from '@/types'

export const Product: FC<ProductProps> = ({ image, productId, listPrice, name, brand, sellingPrice }) => {

    return (
        <Link to={`/${createLink(name)}/p/${productId}`}>
            <img src={image} alt={name} />
            <div className="bg-[color:var(--bg-color-secondary)] p-4 flex flex-col gap-3 min-h-[165px]">
                <div>
                    <span className="text-sm text-[color:var(--text-secondary)]">{brand}</span>
                    <span className="product-title block font-light">{name}</span>
                </div>
                <div className="flex flex-col gap-1">
                    {sellingPrice !== listPrice && <p className="text-[var(--text-secondary)] line-through text-xs">${listPrice.toLocaleString('DE-de')}</p>}
                    <div className="flex gap-2">
                        {
                            sellingPrice !== listPrice ?
                                <>
                                    <p className="font-bold text-sm lg:text-lg">${sellingPrice.toLocaleString('DE-de')}</p>
                                    <DiscountTag price={listPrice} priceWithDiscount={sellingPrice} />
                                </>
                                :
                                <p className="font-bold text-sm lg:text-lg">${sellingPrice.toLocaleString('DE-de')}</p>
                        }
                    </div>
                </div>
            </div>
        </Link>
    )
}
