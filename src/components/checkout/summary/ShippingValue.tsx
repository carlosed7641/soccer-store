import { useOrderFormStore } from '../../../store'

export const ShippingValue = () => {

    const { orderForm } = useOrderFormStore()

  return <>{orderForm.completeSteps >= 2 ? `$${orderForm.shippingData.logisticsInfo.price.toLocaleString('DE-de')}` : 'Por calcular' }</>
}
