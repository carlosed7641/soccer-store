import { useCartStore, useOrderFormStore } from '@/store'
import { Checkout, Loading } from '@/components'


export const CheckoutPage = () => {

  const { loadingCart } = useCartStore()
  const { loadingOrderForm } = useOrderFormStore()

  return (
      <section className="max-w-7xl m-auto flex flex-col justify-center lg:flex-row w-full gap-5 my-8 min-h-[100vh] px-3">
        {
          loadingCart || loadingOrderForm ?   <Loading /> : <Checkout />  
        }
      </section>
  )
}
