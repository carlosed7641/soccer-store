import { Route, Routes } from 'react-router-dom'
import { HomePage, ProductPage } from '../pages'

export const AppRouter = () => {
  return (
      <Routes>
        <Route path="/" element={<HomePage />}/>
        <Route path="/:productSlug/p/:id" element={<ProductPage />} /> 
      </Routes>
  )
}