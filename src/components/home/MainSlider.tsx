import Slider from 'react-slick'
import { Link } from 'react-router-dom'
import { getBanners } from '@/api'
import { useResize } from '@/hooks'
import { MAIN_SLIDER_SETTINGS, BREAKPOINTS } from '@/utils'
import { useEffect, useState } from 'react'
import { BannersResponse } from '@/types'

export const MainSlider = () => {

  const [banners, setBanners] = useState<BannersResponse[]>([])
  const { width } = useResize()

  useEffect(() => {

    const fetchBanners = async () => {
      const banners = await getBanners()
      setBanners(banners)
    }

    fetchBanners()
    
  }, [])

  return (
    <div className="bg-[color:var(--placeholder-color)] aspect-[75/64] lg:aspect-[1887/550]">
      <Slider {...MAIN_SLIDER_SETTINGS}>
        {
          banners.map(({ title, link, src }, idx) => (
            !link.url.length ?
              <img src={width > BREAKPOINTS.lg ? src.desktop : src.mobile} alt={title} className="w-full" key={idx} />
              :
              <Link to={link.url} className="!block" target={link.target} key={idx}>
                <img src={width > BREAKPOINTS.lg ? src.desktop : src.mobile} alt={title} className="w-full" />
              </Link>
          ))
        }
      </Slider>
    </div>
  )
}
