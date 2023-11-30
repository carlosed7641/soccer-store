import { Header, MainSlider, PromisesList, ProductList } from './components'

export const App = () => {
  return (
    <>
      <Header />
      <main className="max-w-7xl m-auto">
        <MainSlider />
        <PromisesList />
        <ProductList title="Las más vendidas" />
        <ProductList title="Ejemplo 2" />
        <ProductList title="Ejemplo 3" />
      </main>
    </>
  )
}