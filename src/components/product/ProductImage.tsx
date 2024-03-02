import { useProductStore } from '../../store'

export const ProductImage = () => {

  const { product } = useProductStore()

  return (
    <div className="w-full lg:w-1/2">
        <img src={product.image} alt={product.name} />
    </div>
  )
}
