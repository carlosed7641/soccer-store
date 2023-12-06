import { FC } from 'react'
import { DiscountTagProps } from '../types'
import { getDiscountPercentage } from '../helpers/getDiscountPercentage'
import { useResize } from '../hooks/useResize'
import { BREAKPOINT_MD } from '../utils/const'

export const DiscountTag: FC<DiscountTagProps> = ({price, priceWithDiscount}) => {
  
  const { width } = useResize()
  
  return (
    <div className="rounded-xl bg-[var(--success)] text-[var(--bg-color-secondary)] px-2 font-bold flex items-center text-xs">
        {getDiscountPercentage(price, priceWithDiscount)}% {width > BREAKPOINT_MD && 'OFF'}
    </div>
  )
}
