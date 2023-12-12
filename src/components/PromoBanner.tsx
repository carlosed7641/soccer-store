import { BREAKPOINT_LG } from '../utils/const'
import { useResize } from '../hooks/useResize'

type Props = {
  src: string
  padding?: string
}

export const PromoBanner = ({src, padding }: Props) => {

  const { width } = useResize()

  const size = width <= BREAKPOINT_LG ? '1204/238' : '2050/300' 

  return <img src={`${src}/${size}`} alt={size} className={`mt-6 lg:mt-0 ${padding ? padding : 'p-0'}`}/>
  
}
