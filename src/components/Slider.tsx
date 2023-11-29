import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import Slider from 'react-slick'
import { SLIDER_SETTINGS, BREAKPOINT_LG } from '../utils/const'
import { getBanners } from '../api'
import { useFetchData } from '../hooks/useFetchData'
import { Banner } from '../types'
import { useResize } from '../hooks/useResize'



export const MainSlider = () => {

  const { data: banners, loading } = useFetchData({ fetchDataFunction: getBanners})
  const { width } = useResize()

  return (

      loading ? <></> :
      
      <div>
        <Slider {...SLIDER_SETTINGS}>
         {
             banners?.map((banner: Banner) => (
              <a href={banner.url} target={`${banner.target ? banner.target : '_self'}`} key={banner.id}>
                <img src={width > BREAKPOINT_LG ? banner.src.desktop : banner.src.mobile} alt={banner.alt} />
              </a>
            ))
         }
        </Slider>
      </div>
  
  )
}
