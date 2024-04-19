import axios from 'axios'
import { PaymentMethodsResponse } from '@/types'
import { API_URL } from '@/utils'

export const getPaymentMethods = async (): Promise<PaymentMethodsResponse[]> => {

    const url = `${API_URL}/payment-methods`

    try {
        const { data } = await axios.get<PaymentMethodsResponse[]>(url)

        return data 

    } catch (error) {
        return []
    }
}