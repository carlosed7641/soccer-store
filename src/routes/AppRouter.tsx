import { Navigate, Route, Routes } from 'react-router-dom'
import { CheckoutPage, CategoryPage, HomePage, ProductPage, SearchPage, OrderPlacedPage, NotFoundPage } from '../pages'
import { Layout } from '../layout'

export const AppRouter = () => {
  return (
    <Routes>
      <Route
        path="/"
        element={<Layout />}
      >
        <Route index element={<HomePage />} />
        <Route path="/404" element={<NotFoundPage />} />
        <Route path="checkout" element={<CheckoutPage />} />
        <Route path="checkout/orderPlaced/:orderFormId" element={<OrderPlacedPage />} />
        <Route path="c/:category" element={<CategoryPage />} />
        <Route path="c/:category/:subcategory" element={<CategoryPage />} />
        <Route path=":productSlug/p/:id" element={<ProductPage />} />
        <Route path=":search" element={<SearchPage />} />
        <Route path='*' element={<Navigate to="/404" replace />}/>
      </Route>
    </Routes>
  )
}