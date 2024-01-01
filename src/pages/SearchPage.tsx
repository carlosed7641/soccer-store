import { Navigate } from 'react-router-dom'
import { Layout } from '../layout'
import { SearchResult } from '../components'
import { useQuery } from '../hooks/useQuery'

export const SearchPage = () => {

  const query = useQuery()
  const search = query.get('q')

  if (!search) return <Navigate to="/" />

  return (
    <Layout>
      <div className="max-w-7xl m-auto my-8 min-h-[100vh]">
        <p className="text-2xl mb-4">Resultados de: {search.toLocaleLowerCase()}</p>
        <SearchResult search={search} />
      </div>
    </Layout>
  )
}
