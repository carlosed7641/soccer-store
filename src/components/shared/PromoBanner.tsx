import { useResize } from '../../hooks/useResize'
import { BREAKPOINTS } from '../../utils'

export const PromoBanner = ({ src, padding }: { src: string, padding?: string }) => {

  const { width } = useResize()

  const size = width >= BREAKPOINTS.lg ? '2050/300' : '1204/238'

  return <img src={`${src}/${size}`} alt={size} className={`mt-6 lg:mt-0 ${padding ? padding : 'p-0'}`} />

}
