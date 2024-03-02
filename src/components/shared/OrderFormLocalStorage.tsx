import { useEffect } from 'react'
import { useOrderFormStore } from '../../store'

export const OrderFormLocalStorage = () => {

    const { orderForm, updateOrderForm } = useOrderFormStore()

    useEffect(() => {

        const orderFormData = localStorage.getItem('orderForm')

        if (orderFormData) {

            const parsedOrderForm = JSON.parse(orderFormData)

            updateOrderForm(parsedOrderForm)

        }

    }, []) // eslint-disable-line react-hooks/exhaustive-deps

    useEffect(() => {
  
        if (!orderForm.orderFormId.length) return localStorage.removeItem('orderForm')

        localStorage.setItem('orderForm', JSON.stringify(orderForm))

    }, [orderForm])

    return null

}
