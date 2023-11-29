import { Header, MainSlider, PromisesList } from './components'

export const App = () => {
  return (
    <>
      <Header />
      <main className="max-w-7xl m-auto">
        <MainSlider />
        <PromisesList />
      </main>
    </>
  )
}