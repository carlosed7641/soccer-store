import Slider from 'react-slick'
import { Link } from 'react-router-dom'
import { createLink } from '../../helpers/createLink'
import { teams, SHELF_SLIDER_SETTINGS } from '../../utils/const'

export const LeaguesCarousel = () => {
    return (
        <section className="p-4 lg:px-3">
            <p className="mb-5 text-xl md:text-2xl lg:text-3xl p-1 pb-0 font-bold inline-block border-b-4 border-b-[var(--primary-color)]">Los mejores equipos</p>
            <div className="shelf-slider leagues-carousel">
                <Slider {...SHELF_SLIDER_SETTINGS}>
                    {
                        teams.map(({ name, link, id }) => (
                            <Link to={`/camiseta-${createLink(name)}/p/${id}`} className="bg-[color:var(--bg-color-secondary)] rounded-full !w-auto p-7 shadow-md" key={id}>
                                <img src={link} alt={name} title={name} className="w-20 h-20" />
                            </Link>
                        ))
                    }
                </Slider>
            </div>
        </section>
    )
}
