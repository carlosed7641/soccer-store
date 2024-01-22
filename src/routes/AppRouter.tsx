import { Route, Routes } from 'react-router-dom'
import { CheckoutPage, CategoryPage, HomePage, ProductPage, SearchPage } from '../pages'

export const AppRouter = () => {
  return ( 
      <Routes>
        <Route path="/" element={<HomePage />}/>
        <Route path="/checkout" element={<CheckoutPage />}/>
        <Route path="/c/:category" element={<CategoryPage />} />
        <Route path="/c/:category/:subcategory" element={<CategoryPage />} />
        <Route path="/:productSlug/p/:id" element={<ProductPage />} /> 
        <Route path="/:search" element={<SearchPage />} />
      </Routes>
  )
}