import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useFiltersStore, useSearchProductStore } from '../store'
import { Layout } from '../layout'
import { SearchResult } from '../components'
import { decodeParam, getProductsByCategory, getProductsBySubcategory } from '../helpers'

export const CategoryPage = () => {

  const { category: categoryParam, subcategory: subcategoryParam } = useParams()
  const { products, setProducts } = useSearchProductStore()
  const { clearFilters } = useFiltersStore()

  useEffect(() => {

    if (!categoryParam) return

    if (subcategoryParam) {
      const subcategory = decodeParam(subcategoryParam)
      const currentProducts = getProductsBySubcategory(subcategory)
      setProducts(currentProducts)
    } else {
      const category = decodeParam(categoryParam)
      const currentProducts = getProductsByCategory(category)
      setProducts(currentProducts)
    }

    clearFilters()

  }, [categoryParam, subcategoryParam, setProducts, clearFilters])

 
  return (
    products.length > 0 ?
      <Layout>
        <div className="max-w-7xl m-auto my-8 min-h-[100vh] px-4">
          <SearchResult />
        </div>
      </Layout>
      :
      <h1>404</h1>
  )
}
