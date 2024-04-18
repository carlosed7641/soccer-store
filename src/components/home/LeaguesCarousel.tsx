import { useEffect, useState } from 'react'
import Slider from 'react-slick'
import { Link } from 'react-router-dom'
import { getFeaturedBrands } from '@/api'
import { createLink } from '@/helpers'
import { SHELF_SLIDER_SETTINGS } from '@/utils'
import { FeaturedBrandsResponse } from '@/types'

export const LeaguesCarousel = () => {

    const [brands, setBrands] = useState<FeaturedBrandsResponse[]>([])

    useEffect(() => {
        const fetchBrands = async () => {
            const response = await getFeaturedBrands()
            setBrands(response)
        }

        fetchBrands()
    }, [])

    return (
        <section className="p-4 lg:px-3">
            <p className="mb-5 text-xl md:text-2xl lg:text-3xl p-1 pb-0 font-bold inline-block border-b-4 border-b-[var(--primary-color)]">Los mejores equipos</p>
            <div className="shelf-slider leagues-carousel">
                <Slider {...SHELF_SLIDER_SETTINGS}>
                    {
                        brands.map(({ name, image, productId }) => (
                            <Link to={`/camiseta-${createLink(name)}/p/${productId}`} className="bg-[color:var(--bg-color-secondary)] rounded-full !w-auto p-7 shadow-md" key={productId}>
                                <img src={image} alt={name} title={name} className="w-20 h-20" />
                            </Link>
                        ))
                    }
                </Slider>
            </div>
        </section>
    )
}
