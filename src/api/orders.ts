import axios from 'axios'
import { OrderForm } from '@/types'
import { API_URL } from '@/utils'

export const setOrder = async (orderForm: OrderForm) => {

    const url = `${API_URL}/orders`

    try {
        await axios.post<OrderForm>(url, orderForm)

    } catch (error) {
        throw new Error(error as string)
    }
}

export const getOrderByOrderFormId = async (orderFormId: string) => {

    const url = `${API_URL}/orders/${orderFormId}`

    try {
        const { data } = await axios.get<OrderForm>(url)

        return data

    } catch (error) {
        throw new Error(error as string)
    }
}