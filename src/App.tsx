import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import { Header, MainSlider, PromisesList, ProductList, PromoBanner, LeaguesCarousel ,Footer } from './components'


export const App = () => {
  return (
    <>
      <Header />
      <main className="max-w-7xl m-auto">
        <MainSlider />
        <PromisesList />
        <ProductList title="Lo mejor en descuento" />
        <PromoBanner src="https://picsum.photos" />
        <ProductList title="Las más vendidas" />
        <PromoBanner src="https://picsum.photos" />
        <LeaguesCarousel />
        <ProductList title="Nuevas camisetas" />
      </main>
      <Footer />
    </>
  )
}