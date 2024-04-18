import { useEffect, useState } from 'react'
import { getSecondaryBannerById } from '@/api'
import { useResize } from '@/hooks'
import { SecondaryBannerResponse } from '@/types'
import { BREAKPOINTS } from '@/utils'

export const PromoBanner = ({ promoId, padding }: { promoId: string, padding?: string }) => {

  const { width } = useResize()

  const [banner, setBanner] = useState<SecondaryBannerResponse | null>(null)

  const bannerSrc = width >= BREAKPOINTS.lg ? banner?.src.desktop : banner?.src.mobile

  useEffect(() => {
    const fetchData = async () => {
      const response = await getSecondaryBannerById(promoId)
      setBanner(response)
    }
    fetchData()
  }, [promoId])

  return (
    <>
      {
        bannerSrc ?
          <img src={`${bannerSrc}`} alt={banner?.title} className={`mt-6 lg:mt-0 ${padding ? padding : 'p-0'}`} title={banner?.title} />
          : null
      }
    </>
  )

}
