import { useLocation, useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import { useCartStore, useCheckoutStepsStore, useOrderFormStore } from '../store'
import { CartContainer, StepsContainer, SummaryContainer } from '../components'
import { generateID } from '../helpers'

export const CheckoutPage = () => {

  const navigate = useNavigate()
  const { hash } = useLocation()
  const { items } = useCartStore()
  const { orderForm, updateOrderForm } = useOrderFormStore()
  const { step } = useCheckoutStepsStore()

  useEffect(() => {

    switch (step) {
      case 1:
        if (hash === '#profile') return
        navigate('#profile')
        break
      case 2:
        if (hash === '#shipping') return
        navigate('#shipping')
        break
      case 3:
        if (hash === '#payment') return
        navigate('#payment')
        break
    }

  }, [step]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {

    const updateForm = () => {

      const newOrderForm = {
        ...orderForm,
        orderFormId: orderForm.orderFormId || generateID(),
        total: items.reduce((acc, item) => acc + item.product.sellingPrice * item.quantity, 0) + orderForm.shippingData.logisticsInfo.price,
        items
      }

      updateOrderForm(newOrderForm)

    }

    if (!items.length && orderForm.orderFormId.length > 0) return updateForm()

    if (items.length > 0) updateForm()

  }, [items, orderForm.shippingData.logisticsInfo.price]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section className="max-w-7xl m-auto flex flex-col lg:flex-row w-full gap-5 my-8 min-h-[100vh] px-3">
      <div className={`flex flex-col gap-5 w-full lg:w-2/3 items-center justify-start rounded-lg ${!items.length ? 'bg-[color:var(--bg-color-secondary)] h-fit min-h-[400px] shadow-md justify-center' : ''}`.trim()}>
        {
          (hash.length > 0 && hash !== '#cart') ? <StepsContainer /> : <CartContainer />
        }
      </div>
      <SummaryContainer />
    </section>
  )
}
