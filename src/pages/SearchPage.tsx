import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useFiltersStore, useSearchProductStore } from '../store'
import { Layout } from '../layout'
import { SearchResult } from '../components'
import { EmptySearch, Loading, NotFound } from '../components/index'
import { useQuery } from '../hooks/useQuery'
import { getProductByName } from '../helpers'

export const SearchPage = () => {

  const [loading, setLoading] = useState(true)
  const { pathname } = useLocation()
  const { clearFilters } = useFiltersStore()
  const { products, setProducts } = useSearchProductStore()
  const query = useQuery()
  const search = query.get('q') || ''

  useEffect(() => {

    setLoading(true)

    const products = getProductByName(search)

    setProducts(products)

    setLoading(false)
    clearFilters()

  }, [search, setProducts, clearFilters])

  return (

    <Layout>
      <div className="max-w-7xl m-auto my-8 min-h-[100vh] px-4">
        {
          !search || pathname.slice(1) !== search ?
            <NotFound />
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
    </Layout>
  )
}
