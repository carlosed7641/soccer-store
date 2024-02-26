import { useTotalCart } from '../../../hooks'

export const Total = () => {
   
  const { total } = useTotalCart()

  return (
    <span className="font-bold">${total.toLocaleString('DE-de')}</span>
  )
}
