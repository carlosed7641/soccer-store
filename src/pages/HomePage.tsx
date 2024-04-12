import { LeaguesCarousel, MainSlider, ProductList, PromisesList, PromoBanner } from '@/components'

export const HomePage = () => {
    return (
        <main className="max-w-7xl m-auto">
            <MainSlider />
            <PromisesList />
            <ProductList collectionId="1" />
            <PromoBanner src="https://picsum.photos" padding="p-2" />
            <ProductList collectionId="2" />
            <PromoBanner src="https://picsum.photos" padding="p-2" />
            <LeaguesCarousel />
            <ProductList collectionId="3" />
        </main>
    )
}
