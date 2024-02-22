import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { AppRouter } from './routes'
import { CartLocalStorage, OrderFormLocalStorage, ScrollToTop } from './components'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import './index.css'
import {  } from './components/OrderFormLocalStorage';


ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <ScrollToTop />
      <CartLocalStorage />
      <OrderFormLocalStorage />
      <AppRouter />
    </BrowserRouter>
  </React.StrictMode>,
)
