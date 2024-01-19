import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useFiltersStore, useSearchProductStore } from '../store'
import { Layout } from '../layout'
import { SearchResult } from '../components'
import { Loading, NotFound } from '../components/index'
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
    <Layout>
      <div className="max-w-7xl m-auto my-8 min-h-[100vh] px-4">
        {
          loading ?
            <Loading />
            :
            products.length > 0 ?
              <SearchResult />
              :
              <NotFound />
        }
      </div>
    </Layout>
  )
}
