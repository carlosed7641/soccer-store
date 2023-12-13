import { Layout } from '../layout'
import { LeaguesCarousel, MainSlider, ProductList, PromisesList, PromoBanner } from '../components'

export const HomePage = () => {
    return (
        <Layout>
            <main className="max-w-7xl m-auto">
                <MainSlider />
                <PromisesList />
                <ProductList title="Lo mejor en descuento" />
                <PromoBanner src="https://picsum.photos" padding="p-2" />
                <ProductList title="Las más vendidas" />
                <PromoBanner src="https://picsum.photos" padding="p-2" />
                <LeaguesCarousel />
                <ProductList title="Nuevas camisetas" />
            </main>
        </Layout>
    )
}
