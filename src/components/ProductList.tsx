import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import Slider from 'react-slick'
import { SHELF_SLIDER_SETTINGS, products } from '../utils/const'
import { Product } from './Product'

export const ProductList = ({ title }: {title: string}) => {
    return (
        <section className="p-4 lg:px-0">
            <p className="mb-5 text-xl md:text-2xl lg:text-3xl p-1 pb-0 font-bold inline-block border-b-4 border-b-[var(--primary-color)]">{title}</p>
            <div className="shelf-slider">
                <Slider {...SHELF_SLIDER_SETTINGS}>
                    {
                        products.map((product) => (
                            <Product {...product} key={product.id}/>
                        ))
                    }
                </Slider>
            </div>
        </section>
    )
}
