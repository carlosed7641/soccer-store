import { MdOutlineSecurity, MdOutlinePayment } from 'react-icons/md'
import { LiaShippingFastSolid } from 'react-icons/lia'
import { TfiHeadphoneAlt } from 'react-icons/tfi'
import { PromiseItemProps } from '../types'


export const promises: PromiseItemProps[] = [
    {
        title: 'Envío gratis',
        subtitle: 'En algunos productos',
        icon: <LiaShippingFastSolid size={40} />
    },
    {
        title: 'Seguimiento y soporte',
        subtitle: 'A todas tus compras',
        icon: <TfiHeadphoneAlt size={35} />
    },
    {
        title: 'Todas tus compras',
        subtitle: 'Son 100% seguras',
        icon: <MdOutlineSecurity size={40} />
    },
    {
        title: 'Métodos de pago',
        subtitle: 'Fáciles y seguros',
        icon: <MdOutlinePayment size={40} />
    }
]