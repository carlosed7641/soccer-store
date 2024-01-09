import { useEffect } from 'react'
import { Navigate } from 'react-router-dom'
import { useFiltersStore } from '../store'
import { Layout } from '../layout'
import { SearchResult } from '../components'
import { useQuery } from '../hooks/useQuery'
import { getProductByName } from '../helpers'
import { useSearchProductStore } from '../store/searchStore'

export const SearchPage = () => {

  const { clearFilters } = useFiltersStore()
  const { products, setProducts } = useSearchProductStore()
  const query = useQuery()
  const search = query.get('q') || ''

  useEffect(() => {

    const products = getProductByName(search)
    setProducts(products)
    clearFilters()

  }, [search, setProducts, clearFilters])

  if (!search) return <Navigate to="/" />

  return (
    products.length > 0 ?
      <Layout>
        <div className="max-w-7xl m-auto my-8 min-h-[100vh] px-4">
          <p className="text-2xl mb-4">Resultados de: {search.toLocaleLowerCase()}</p>
          <SearchResult />
        </div>
      </Layout>
      :
      <h1>Búsqueda vacía</h1>
  )
}
