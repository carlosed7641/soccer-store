import { useState } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { Toast } from '../components/transversal/Toast'
import { Layout } from '../layout'
import { PromisesList, PromoBanner } from '../components'
import { ProductImage, ProductInfo, ProductPrice, ProductQuantity, AddToCartButton } from '../components/product'
import { getProductById } from '../helpers/getProductById'


export const ProductPage = () => {

  const [quantity, setQuantity] = useState(1)

  const { id, productSlug } = useParams()
  if (!id || !productSlug) return <Navigate to="/" />

  const product = getProductById(id)
  if (!product) return <Navigate to="/" />


  return (
    <Layout>
      <div className="max-w-7xl m-auto">
        <div className="flex m-auto gap-4 my-8 flex-col lg:flex-row">
          <ProductImage
            src={product.image}
            alt={product.name}
          />
          <div className="w-full lg:w-1/2 flex flex-col gap-3 p-3 lg:p-0">
            <ProductInfo
              brand={product.brand}
              name={product.name}
              reference={product.reference}
            />
            <ProductPrice
              listPrice={product.listPrice}
              sellingPrice={product.sellingPrice}
            />
            <PromoBanner src="https://picsum.photos" />
            <div className="py-2 flex gap-3">
              <ProductQuantity 
                quantity={quantity} 
                setQuantity={setQuantity} 
              />
              <AddToCartButton 
                product={product} 
                quantity={quantity} 
              />
            </div>
          </div>
        </div>
        <Toast />
        <PromisesList />
      </div>
    </Layout>
  )
}
