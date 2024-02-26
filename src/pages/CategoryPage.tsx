import { useEffect, useState } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { useFiltersStore, useSearchProductStore } from '../store'
import { SearchResult } from '../components'
import { Loading } from '../components/index'
import { decodeParam, getProductsByCategory, getProductsBySubcategory } from '../helpers'

export const CategoryPage = () => {

  const [loading, setLoading] = useState(true)
  const { category: categoryParam, subcategory: subcategoryParam } = useParams()
  const { products, setProducts } = useSearchProductStore()
  const { clearFilters } = useFiltersStore()

  useEffect(() => {

    if (!categoryParam) return

    setLoading(true)

    if (subcategoryParam) {
      const subcategory = decodeParam(subcategoryParam)
      const currentProducts = getProductsBySubcategory(subcategory)
      setProducts(currentProducts)
    } else {
      const category = decodeParam(categoryParam)
      const currentProducts = getProductsByCategory(category)
      setProducts(currentProducts)
    }

    setLoading(false)
    clearFilters()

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
            <Navigate to="/404" />
      }
    </div>
  )
}
