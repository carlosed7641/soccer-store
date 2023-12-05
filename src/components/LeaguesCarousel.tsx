import { SHELF_SLIDER_SETTINGS, teams } from '../utils/const'
import { createLink } from '../helpers/createLink'
import Slider from 'react-slick'


export const LeaguesCarousel = () => {
    return (
        <section className="p-4 lg:px-3">
            <p className="mb-5 text-xl md:text-2xl lg:text-3xl p-1 pb-0 font-bold inline-block border-b-4 border-b-[var(--primary-color)]">Los mejores equipos</p>
            <div className="shelf-slider leagues-carousel">
                <Slider {...SHELF_SLIDER_SETTINGS}>
                    {
                        teams.map(({ name, link }) => (
                            <a href={`/camiseta-${createLink(name)}/p`} className="bg-[color:var(--bg-color-secondary)] rounded-full !w-auto p-7 shadow-md" key={name}>
                                <img src={link} alt={name} title={name} className="w-20 h-20" />
                            </a>
                        ))
                    }
                </Slider>
            </div>
        </section>
    )
}
