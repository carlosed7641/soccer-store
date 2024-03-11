import Slider from 'react-slick'
import { Link } from 'react-router-dom'
import { getBanners } from '@/api'
import { useFetchData, useResize } from '@/hooks'
import { MAIN_SLIDER_SETTINGS, BREAKPOINTS } from '@/utils'

export const MainSlider = () => {

  const { data: banners } = useFetchData({ fetchDataFunction: getBanners })
  const { width } = useResize()

  return (
    <div className="bg-[color:var(--placeholder-color)] aspect-[16/15] lg:aspect-[205/64]">
      <Slider {...MAIN_SLIDER_SETTINGS}>
        {
          banners?.map(({ id, url, src, alt, target }) => (
            <Link to={url} className="!block" target={`${target ? target : '_self'}`} key={id}>
              <img src={width > BREAKPOINTS.lg ? src.desktop : src.mobile} alt={alt} className="w-full" />
            </Link>
          ))
        }
      </Slider>
    </div>
  )
}
