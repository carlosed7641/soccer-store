import { Route, Routes } from 'react-router-dom'
import { CartPage, CategoryPage, HomePage, ProductPage, SearchPage } from '../pages'

export const AppRouter = () => {
  return ( 
      <Routes>
        <Route path="/" element={<HomePage />}/>
        <Route path="/cart" element={<CartPage />}/>
        <Route path="/:productSlug/p/:id" element={<ProductPage />} /> 
        <Route path="/:search" element={<SearchPage />} />
        <Route path="/c/:category" element={<CategoryPage />} />
        <Route path="/c/:category/:subcategory" element={<CategoryPage />} />
      </Routes>
  )
}