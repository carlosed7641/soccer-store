import { Route, Routes } from 'react-router-dom'
import { HomePage } from './pages/HomePage'
import { ProductRoutes } from './routes/ProductRoutes'


export const AppRouter = () => {
  return (
      <Routes>
        <Route path="/" element={<HomePage />}/>
        <Route path="/*" element={<ProductRoutes />}/>  
      </Routes>
  )
}