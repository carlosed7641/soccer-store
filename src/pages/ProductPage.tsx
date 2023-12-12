import { useState } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { getProductById } from '../helpers/getProductById'
import { DiscountTag } from '../components/DiscountTag'
import { PromisesList, PromoBanner } from '../components'
import toast from 'react-hot-toast'
import { Toast } from '../components/Toast'

export const ProductPage = () => {

  const [quantity, setQuantity] = useState(1)
  const { id } = useParams()

  if (!id) return <Navigate to="/" />

  const product = getProductById(id)

  if (!product) return <Navigate to="/" />


  const handleDecrement = () => {
    if (quantity === 1) return
    setQuantity(quantity - 1)
  }

  const handleIncrement = () => {
    setQuantity(quantity + 1)
  }

  const handleAddToCart = () => {

    toast('✅ Producto agregado al carrito ')

    console.log({
      id: product.id,
      name: product.name,
      price: product.sellingPrice,
      quantity
    })
  }

  return (
    <div className="max-w-7xl m-auto">
      <div className="flex m-auto gap-4 my-8 flex-col lg:flex-row">
        <div className="w-full lg:w-1/2">
          <img src={product.image} alt={product.name} />
        </div>
        <div className="w-full lg:w-1/2 flex flex-col gap-3 p-3 lg:p-0">
          <div>
            <div className="flex flex-col lg:flex-row justify-between text-lg text-[color:var(--text-secondary)]">
              <p>{product.brand}</p>
              <p>Ref: {product.reference}</p>
            </div>
            <h3 className="text-2xl">{product.name}</h3>
          </div>
          <div className="flex items-center gap-4 py-4 lg:py-7">
            {product.sellingPrice !== product.listPrice && <p className="text-[var(--text-secondary)] line-through text-xl">${product.listPrice.toLocaleString('ES-es')}</p>}
            {
              product.sellingPrice !== product.listPrice ?
                <>
                  <p className="font-bold text-xl lg:text-2xl">${product.sellingPrice.toLocaleString('ES-es')}</p>
                  <DiscountTag price={product.listPrice} priceWithDiscount={product.sellingPrice} fontSize='text-xl' />
                </>
                :
                <p className="font-bold text-sm lg:text-lg">${product.sellingPrice.toLocaleString('ES-es')}</p>
            }
          </div>
          <PromoBanner src="https://picsum.photos" />
          <div className="py-2 flex gap-3">
            <div className="flex w-1/4">
              <button className="bg-[color:var(--primary-color)] rounded-s-2xl w-1/4" onClick={handleDecrement}>-</button>
              <input type="number" min={1} value={quantity} className="py-2 flex justify-center text-center m-0 w-1/2" onChange={(e: React.FormEvent<HTMLInputElement>) => setQuantity(Number(e.currentTarget.value))} />
              <button className="bg-[color:var(--primary-color)] rounded-e-2xl w-1/4" onClick={handleIncrement}>+</button>
            </div>
            <button className="bg-[color:var(--success)] py-2 rounded-full text-[color:var(--bg-color-secondary)] font-bold w-3/4" onClick={handleAddToCart}>Agregar al carrito</button>
          </div>
        </div>
      </div>
      <Toast />
      <PromisesList />
    </div>
  )
}
