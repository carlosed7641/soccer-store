import { Layout } from '../Layout'
import { Route, Routes } from 'react-router-dom'
import { ProductPage } from '../pages/ProductPage'

export const ProductRoutes = () => {
    return (
        <Layout>
           <Routes>
                <Route path="/:productSlug/p/:id" element={<ProductPage />} />
           </Routes>
        </Layout>

    )
}
