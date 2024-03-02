import { FC } from 'react'
import { Link } from 'react-router-dom'
import { Quantity, ShippingDisclaimer, DeleteButton } from '../index'
import { createLink } from '../../../helpers'
import { Cart } from '../../../types'

export const CartItem: FC<Cart> = ({ product, quantity }) => {

    return (
        <div className="w-full bg-[color:var(--bg-color-secondary)] rounded-lg shadow-md">
            <div className="py-4 px-6 flex flex-col">
                <span className="font-bold">{product.brand}</span>
                <span className="text-[color:var(--text-secondary)]">{product.reference}</span>
            </div>
            <hr />
            <div className="flex items-center justify-between p-6 flex-col gap-3 md:flex-row">
                <Link
                    to={`/${createLink(product.name)}/p/${product.id}`}
                    className="flex gap-5 items-center w-full"
                    title={product.name}
                >
                    <img src={product.image} alt={product.name} className="h-16 lg:h-[80px]" />
                    <span className="block min-w-[220px]">{product.name}</span>
                </Link>
                <div className="flex items-center justify-between w-full">
                    <Quantity 
                        id={product.id} 
                        quantity={quantity} 
                    />
                    <span className="font-bold order-1 md:order-2">${(product.sellingPrice * quantity).toLocaleString('DE-de')}</span>
                    <DeleteButton id={product.id} />
                </div>
            </div>
            <hr />
            <ShippingDisclaimer />
        </div>
    )

}
