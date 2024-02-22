import { create } from 'zustand'
import { OrderForm } from '../types'

interface OrderFormState {
    orderForm: OrderForm
    updateOrderForm: (orderForm: OrderForm) => void
}

export const useOrderFormStore = create<OrderFormState>(set => ({
    orderForm: {
        orderFormId: '',
        clientProfileData: {
            email: '',
            name: '',
            lastName: '',
            document: '',
            phone: '',
            terms: false
        },
        shippingData: {
            address: {
                addressType: '',
                street: '',
                addressNumber: '',
                apartment: '',
                reference: '',
                neighborhood: '',
                city: '',
                state: ''
            },
            logisticsInfo: {
                selectedDeliveryChannel: '',
                shippingEstimate: 0,
                price: 0
            }
        },
        paymentData: {
            paymentSystem: '',
            installments: 1
        },
        items: [],
        loggedIn: false,
        total: 0,
        completeSteps: 0
    },
    updateOrderForm: (orderForm) => {
        set(() => ({ orderForm }))
    }
}))
