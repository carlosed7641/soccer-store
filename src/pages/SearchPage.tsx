import { useEffect } from 'react'
import { useFiltersStore } from '../store'
import { Layout } from '../layout'
import { SearchResult } from '../components'
import { useQuery } from '../hooks/useQuery'
import { getProductByName } from '../helpers'
import { useSearchProductStore } from '../store/searchStore'
import { useLocation } from 'react-router-dom'

export const SearchPage = () => {

  const { pathname } = useLocation()
  const { clearFilters } = useFiltersStore()
  const { products, setProducts } = useSearchProductStore()
  const query = useQuery()
  const search = query.get('q') || ''

  useEffect(() => {

    const products = getProductByName(search)
    setProducts(products)
    clearFilters()

  }, [search, setProducts, clearFilters])

  if (!search || pathname.slice(1) !== search) return <h1>404</h1>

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
