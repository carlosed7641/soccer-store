import { useEffect } from 'react'
import { useOrderFormStore } from '@/store'

export const OrderFormLocalStorage = () => {

    const { orderForm, updateOrderForm, setLoadingOrderForm } = useOrderFormStore()

    useEffect(() => {

        const orderFormData = localStorage.getItem('orderForm')

        if (orderFormData) {

            const parsedOrderForm = JSON.parse(orderFormData)

            updateOrderForm(parsedOrderForm)

        } else setLoadingOrderForm(false)

    }, []) // eslint-disable-line react-hooks/exhaustive-deps

    useEffect(() => {
  
        if (!orderForm.orderFormId.length) return localStorage.removeItem('orderForm')

        localStorage.setItem('orderForm', JSON.stringify(orderForm))

        setLoadingOrderForm(false)

    }, [orderForm, setLoadingOrderForm])

    return null

}
