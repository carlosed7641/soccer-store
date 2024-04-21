import { useEffect, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { useOrderFormStore, useCartStore } from '@/store'
import { Loading } from '@/components'
import { getOrderByOrderFormId } from '@/api';
import { formatDays } from '@/helpers'
import { INITIAL_ORDER_FORM } from "@/utils";
import { OrderForm } from '@/types'

export const OrderPlacedPage = () => {

  const [loading, setLoading] = useState(true)
  const [order, setOrder] = useState<OrderForm>(INITIAL_ORDER_FORM)
  const [days, setDays] = useState('')
  const { orderFormId } = useParams()
  const { loadCart } = useCartStore()
  const { updateOrderForm } = useOrderFormStore()
  const navigate = useNavigate()

  useEffect(() => {

    updateOrderForm(INITIAL_ORDER_FORM)
    loadCart([])

    const fetchOrder = async () => {

      const orderResponse = await getOrderByOrderFormId(orderFormId!)

      if (!orderResponse) return navigate('/404')

      setOrder(orderResponse)
      setDays(formatDays(orderResponse.shippingData.logisticsInfo.shippingEstimate).days)

      setLoading(false)

    }

    fetchOrder()

  }, [orderFormId]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!orderFormId) return <Navigate to="404" replace />

  return (
    <section className="max-w-7xl m-auto flex flex-col w-full gap-5 my-8 min-h-[100vh] px-3">
      {
        loading ? <Loading /> :
          <>
            <div className="flex flex-col items-center gap-4">
              <p className="text-[var(--text-color)] text-xl lg:text-3xl">¡Gracias por la compra!</p>
              <span className="text-[var(--text-secondary)] font-light max-w-2xl text-center text-base lg:text-lg">
                ¡Recuerda! El período de entrega comienza desde la confirmación de pago. Estaremos
                informando el proceso de tu compra al correo <strong className="text-[var(--text-color)]">{order.clientProfileData.email}</strong>
              </span>
            </div>
            <hr />
            <div className="flex flex-col gap-14">
              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
                <div>
                  <p className="font-bold">Orden #{orderFormId}</p>
                  <span>Hecho el {Date() /** Cambiar fecha del pedido */}</span>
                </div>
                <Link className="bg-[color:var(--success)] py-2 rounded-full text-[color:var(--bg-color-secondary)] font-bold px-8" to="/account/orders">
                  Mis pedidos
                </Link>

              </div>
              <div>
                <p>{order.clientProfileData.name} {order.clientProfileData.lastName}</p>
                <p>{order.clientProfileData.email}</p>
                <p>{order.clientProfileData.document}</p>
                <p>{order.clientProfileData.phone}</p>
              </div>
              <div>
                <p className="font-bold">Medio de pago</p>
                <p>{order.paymentData.paymentSystem}</p>
              </div>
            </div>
            <hr />
            <div className="flex flex-col lg:flex-row mt-5 justify-between gap-5 lg:gap-0">
              <div className="flex flex-col gap-8 w-1/2">
                <div>
                  <p className="font-bold">Entrega</p>
                  <p>{days}</p>
                </div>
                <div>
                  <p>{order.shippingData.address.addressType} {order.shippingData.address.street}#{order.shippingData.address.addressNumber}</p>
                  <p>{order.shippingData.address.city}, {order.shippingData.address.state}</p>
                </div>
              </div>
              <div className="flex flex-col gap-5 lg:w-1/2">
                {
                  order.items.map(({ product, quantity }, index) => (
                    <div className="flex gap-5" key={index}>
                      <img className="w-[120px] h-[120px]" src={product.image} alt={product.name} />
                      <div className="flex flex-col w-full gap-6">
                        <div className="flex flex-col lg:flex-row justify-between">
                          <p className="font-bold">{product.name}</p>
                          <p>${product.sellingPrice.toLocaleString('DE-de')}</p>
                        </div>
                        <p>{quantity === 1 ? '1 unidad' : `${quantity} unidades`}</p>
                      </div>
                    </div>
                  ))
                }
              </div>
            </div>
            <hr />
            <div className="w-full flex">
              <div className="w-1/2 hidden lg:block"></div>
              <div className="w-full lg:w-1/2 flex flex-col mt-5 items-end gap-5">
                <div className="w-full flex justify-between text-[var(--text-secondary)]">
                  <p>Subtotal</p>
                  <p>${order.items.reduce((acc, item) => acc + (item.product.sellingPrice * item.quantity), 0).toLocaleString('DE-de')}</p>
                </div>
                <div className="w-full flex justify-between text-[var(--text-secondary)]">
                  <p>Costo del envío</p>
                  <p>${order.shippingData.logisticsInfo.price.toLocaleString('DE-de')}</p>
                </div>
                <div className="w-full flex justify-between text-[var(--text-color)] font-bold">
                  <p>Total</p>
                  <p>${order.total.toLocaleString('DE-de')}</p>
                </div>
              </div>
            </div>
          </>
      }
    </section>
  )
}
