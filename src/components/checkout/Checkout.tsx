import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import { useCartStore, useCheckoutStepsStore, useOrderFormStore } from '@/store'
import { CartContainer, StepsContainer, SummaryContainer } from '@/components'
import { generateID } from '@/helpers'
import { validHash } from '@/utils'

export const Checkout = () => {

    const navigate = useNavigate()
    const { hash } = useLocation()
    const { items } = useCartStore()
    const { orderForm, updateOrderForm } = useOrderFormStore()
    const { step, setStep } = useCheckoutStepsStore()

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

        switch (hash) {
            case '#cart':
                setStep(0)
                break
            case '#profile':
                setStep(1)
                break
            case '#shipping':
                if (orderForm.completeSteps < 1) return navigate('#cart', { replace: true })
                setStep(2)
                break
            case '#payment':
                if (orderForm.completeSteps < 2) return navigate('#cart', { replace: true })
                setStep(3)
                break
        }
    }, [hash]) // eslint-disable-line react-hooks/exhaustive-deps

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
        <>
            <div className={`flex flex-col gap-5 w-full lg:w-2/3 items-center justify-start rounded-lg ${!items.length ? 'bg-[color:var(--bg-color-secondary)] h-fit min-h-[400px] shadow-md justify-center' : ''}`.trim()}>
                {
                    hash === '#cart' ? <CartContainer /> :
                        !validHash.includes(hash) ||
                        !hash.length ||
                        !items.length ? <Navigate to="#cart" replace /> : <StepsContainer />
                }
            </div>
            <SummaryContainer />
        </>
    )
}
