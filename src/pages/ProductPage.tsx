import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { IoHomeOutline } from 'react-icons/io5'
import { Toast } from '../components/transversal/Toast'
import { Layout } from '../layout'
import { PromoBanner } from '../components'
import { ProductImage, ProductInfo, ProductPrice, ProductQuantity, AddToCartButton } from '../components/product'
import { getProductById } from '../helpers/getProduct'
import { createLink } from '../helpers'


export const ProductPage = () => {

  const [quantity, setQuantity] = useState(1)

  const { id } = useParams()
  if (!id) return <Navigate to="/" />

  const product = getProductById(id)
  if (!product) return <Navigate to="/" />


  return (
    <Layout>
      <div className="max-w-7xl m-auto my-8 min-h-[100vh]">
        <div className="pb-3 flex items-center gap-2 pl-2 lg:pl-0">
          <div className="flex gap-2">
            <Link
              to="/"
              className="text-[color:var(--text-color)] flex items-center text-xs lg:text-base"
            >
              <IoHomeOutline />
            </Link>
            <span className="text-[color:var(--text-color)] text-xs lg:text-base">/</span>
          </div>
          <div className="flex gap-2" key={product.category}>
              <Link
                to={createLink(`/c/${product.category}`)}
                className="text-[color:var(--success)] underline text-xs lg:text-base">
                {product.category}
              </Link>
              <span className="text-[color:var(--text-color)] text-xs lg:text-base">/</span>
              <Link
                to={createLink(`/c/${product.category}/${product.subcategory}`)}
                className="text-[color:var(--success)] underline text-xs lg:text-base">
                {product.subcategory}
              </Link>
              <span className="text-[color:var(--text-color)] text-xs lg:text-base">/</span>
          </div>

          <span className="text-[color:var(--text-color)] text-xs lg:text-base">{product.name}</span>
        </div>
        <div className="flex m-auto gap-4 flex-col lg:flex-row">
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
            <div className="py-5 lg:py-2 flex gap-3 sticky w-full left-0 bottom-0 bg-[color:var(--bg-color)]">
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
      </div>
    </Layout>
  )
}
