import { FC } from 'react'
import { DiscountTagProps } from '../../types'
import { getDiscountPercentage } from '../../helpers'

export const DiscountTag: FC<DiscountTagProps> = ({ price, priceWithDiscount, fontSize }) => {

  const value = getDiscountPercentage(price, priceWithDiscount)

  return (
    <div className={`rounded-xl bg-[var(--success)] text-[var(--bg-color-secondary)] px-2 font-bold flex gap-1 items-center md:after:content-['OFF'] ${fontSize ? fontSize : 'text-xs'}`}>
      {value}%
    </div>
  )
}
