import { useEffect, useState } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useFiltersStore, useSearchProductStore } from '@/store'
import { EmptySearch, Loading, SearchResult } from '@/components'
import { useQuery } from '@/hooks'
import { getProducts } from '@/api/products'

export const SearchPage = () => {

  const [loading, setLoading] = useState(true)
  const { pathname } = useLocation()
  const { clearFilters } = useFiltersStore()
  const { products, setProducts } = useSearchProductStore()
  const query = useQuery()
  const search = query.get('q') || ''

  useEffect(() => {

    setLoading(true)

    const fetchProduct = async () => {

      const { products } = await getProducts('name', search)

      setProducts(products)
      clearFilters()
      setLoading(false)

    }

    fetchProduct()

  }, [search, setProducts, clearFilters])

  return (
    <div className="max-w-7xl m-auto my-8 min-h-[100vh] px-4">
      {
        !search || pathname.slice(1) !== search ?
          <Navigate to="/404" replace />
          :
          loading ?
            <Loading />
            :
            products.length > 0 ?
              <>
                <p className="text-2xl mb-4">Resultados de: {search.toLocaleLowerCase()}</p>

                <SearchResult />
              </>
              :
              <EmptySearch />
      }

    </div>
  )
}
