import Slider from 'react-slick'
import { getCollectionById } from '@/api'
import { Product } from '@/components'
import { SHELF_SLIDER_SETTINGS } from '@/utils'
import { useEffect, useState } from 'react'
import { ProductProps } from '@/types'

export const ProductList = ({ collectionId }: { collectionId: string }) => {

    const [title, setTitle] = useState('')
    const [products, setProducts] = useState<ProductProps[]>([])

    useEffect(() => {

        const fetchCollection = async () => {

            const collection = await getCollectionById(collectionId)

            const { title, products } = collection[0]

            setTitle(title)
            setProducts(products)
        }

        fetchCollection()

    }, [collectionId])

    return (
        <section className="p-4 lg:px-0">
            <p className="mb-5 text-xl md:text-2xl lg:text-3xl p-1 mx-2 pb-0 font-bold inline-block border-b-4 border-b-[var(--primary-color)]">{title}</p>
            <div className="shelf-slider">
                <Slider {...SHELF_SLIDER_SETTINGS}>
                    {
                        products.map((product) => (
                            <Product {...product} key={product.productId} />
                        ))
                    }
                </Slider>
            </div>
        </section>
    )
}
