import { Header, Slider } from './components'

export const App = () => {
  return (
    <>
      <Header />
      <main className="p-3 lg:p-4 max-w-6xl m-auto">
        <Slider />
      </main>
    </>
  )
}