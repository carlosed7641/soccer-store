import { create } from 'zustand'
import { OrderForm } from '../types'
import { INITIAL_ORDER_FORM } from '../utils'

interface OrderFormState {
    orderForm: OrderForm
    updateOrderForm: (orderForm: OrderForm) => void
}

export const useOrderFormStore = create<OrderFormState>(set => ({
    orderForm: INITIAL_ORDER_FORM,
    updateOrderForm: (orderForm) => {
        set(() => ({ orderForm }))
    }
}))
