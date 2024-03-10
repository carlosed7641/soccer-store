import { create } from 'zustand'
import { OrderForm } from '@/types'
import { INITIAL_ORDER_FORM } from '@/utils'

interface OrderFormState {
    orderForm: OrderForm
    loadingOrderForm: boolean,
    setLoadingOrderForm: (loadingOrderForm: boolean) => void
    updateOrderForm: (orderForm: OrderForm) => void
}

export const useOrderFormStore = create<OrderFormState>(set => ({
    orderForm: INITIAL_ORDER_FORM,
    loadingOrderForm: true,
    setLoadingOrderForm: (loadingOrderForm) => {
        set(() => ({ loadingOrderForm }))
    },
    updateOrderForm: (orderForm) => {
        set(() => ({ orderForm }))
    }
}))
