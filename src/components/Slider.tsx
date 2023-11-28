import { SLIDER_SETTINGS, breakpoint_lg } from '../utils/const'
import { getBanners } from '../api'
import { useFetchData } from '../hooks/useFetchData'
import { Banner } from '../types'
import { useResize } from '../hooks/useResize'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'


export const MainSlider = () => {

  const { data: banners, loading } = useFetchData({ fetchDataFunction: getBanners})
  const { width } = useResize()

  return (

      loading ? <></> :
      
      <div className="max-w-7xl m-auto">
        <Slider {...SLIDER_SETTINGS}>
         {
             banners?.map((banner: Banner) => (
              <a href={banner.url} target={`${banner.target ? banner.target : '_self'}`} key={banner.id}>
                <img src={width > breakpoint_lg ? banner.src.desktop : banner.src.mobile} alt={banner.alt} />
              </a>
            ))
         }
        </Slider>
      </div>
  
  )
}
