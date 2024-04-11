import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useProductStore } from '@/store'
import { ProductImage, ProductInfo, ProductPrice, ProductQuantity, AddToCartButton, Toast, PromoBanner, Loading, ProductBreadcrumb } from '@/components'
import { getProducts } from '@/api/products'

export const ProductPage = () => {

  const [quantity, setQuantity] = useState(1)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()
  const { id } = useParams()
  const { setProduct } = useProductStore()

  useEffect(() => {

    const fetchProduct = async () => {

      const { products } = await getProducts('productId', id!)

      if (!products.length) return navigate('/404', { replace: true })

      setProduct(products[0])

      setLoading(false)


    }

    fetchProduct()

  }, [id, setProduct, navigate])

  return (
    <div className="max-w-7xl m-auto my-8 min-h-[100vh]">
      {
        loading ? <Loading />
          :
          <>
            <ProductBreadcrumb />
            <div className="flex m-auto gap-4 flex-col lg:flex-row">
              <ProductImage />
              <div className="w-full lg:w-1/2 flex flex-col gap-3 p-3 lg:p-0">
                <ProductInfo />
                <ProductPrice />
                <PromoBanner src="https://picsum.photos" />
                <div className="py-5 lg:py-2 flex gap-3 sticky w-full left-0 bottom-0 bg-[color:var(--bg-color)]">
                  <ProductQuantity
                    quantity={quantity}
                    setQuantity={setQuantity}
                  />
                  <AddToCartButton quantity={quantity} />
                </div>
              </div>
            </div>
          </>
      }
      <Toast />
    </div>
  )
}
