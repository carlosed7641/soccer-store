import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import { AppRouter } from '@/routes'
import { CartLocalStorage, OrderFormLocalStorage, ScrollToTop } from '@/components'
import 'slick-carousel/slick/slick-theme.css'
import 'slick-carousel/slick/slick.css'
import '@/index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <HashRouter>
      <ScrollToTop />
      <CartLocalStorage />
      <OrderFormLocalStorage />
      <AppRouter />
    </HashRouter>
  </React.StrictMode>,
)
