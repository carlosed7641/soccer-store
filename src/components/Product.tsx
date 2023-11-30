import { FC } from 'react'
import { ProductProps } from '../types'
import { createLink } from '../helpers'
import { DiscountTag } from './DiscountTag'

export const Product: FC<ProductProps> = ({ image, price, name, discount }) => {

    const priceWithDiscount = discount ? price - discount : null

    return (
        <a href={`/${createLink(name)}/p`}>
            <img src={image} alt={name} />
            <div className="bg-[color:var(--bg-color-secondary)] p-4 flex flex-col gap-3 min-h-[140px]">
                <span className="product-title block font-light">{name}</span>
                <div className="flex flex-col gap-1">
                    {discount && <p className="text-[var(--text-secondary)] line-through text-xs">${price.toLocaleString('ES-es')}</p>}
                    <div className="flex gap-2">
                        {
                            priceWithDiscount ?
                            <>
                                <p className="font-bold text-sm lg:text-lg">${priceWithDiscount.toLocaleString('ES-es')}</p>
                                <DiscountTag price={price} priceWithDiscount={priceWithDiscount} />
                            </>
                            :
                            <p className="font-bold text-sm lg:text-lg">${price.toLocaleString('ES-es')}</p>
                        }
                    </div>
                </div>
            </div>
        </a>
    )
}
