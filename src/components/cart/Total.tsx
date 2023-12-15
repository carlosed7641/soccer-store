import { PropsCartSummary } from '../../types'

export const Total = ({ items }: PropsCartSummary) => (
    <span className="font-bold">${items.reduce((acc, item) => acc + (item.product.sellingPrice * item.quantity), 0).toLocaleString('ES-es')}</span>
)

