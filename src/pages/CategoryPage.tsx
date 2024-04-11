import { useEffect, useState } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { useFiltersStore, useSearchProductStore } from '@/store'
import { SearchResult, Loading } from '@/components'
import { decodeParam } from '@/helpers'
import { getProducts } from '@/api/products'

export const CategoryPage = () => {

  const [loading, setLoading] = useState(true)
  const { category: categoryParam, subcategory: subcategoryParam } = useParams()
  const { products, setProducts } = useSearchProductStore()
  const { clearFilters } = useFiltersStore()

  useEffect(() => {

    if (!categoryParam) return

    setLoading(true)

    const fetchProduct = async () => {

      if (subcategoryParam) {
        const subcategory = decodeParam(subcategoryParam)
        const { products: currentProducts } = await getProducts('subcategory', subcategory)
        setProducts(currentProducts)
      } else {
        const category = decodeParam(categoryParam)
        const { products: currentProducts } = await getProducts('category', category)
        setProducts(currentProducts)
      }

      setLoading(false)
      clearFilters()
    }


    fetchProduct()

  }, [categoryParam, subcategoryParam, setProducts, clearFilters])


  return (
    <div className="max-w-7xl m-auto my-8 min-h-[100vh] px-4">
      {
        loading ?
          <Loading />
          :
          products.length > 0 ?
            <SearchResult />
            :
            <Navigate to="/404" replace />
      }
    </div>
  )
}
