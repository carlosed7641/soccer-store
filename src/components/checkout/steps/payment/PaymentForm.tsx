import { useEffect, useState } from 'react'
import { useTotalCart } from '@/hooks'
import { useOrderFormStore } from '@/store'
import { getPaymentMethods } from '@/api/paymentMethods'
import { PaymentMethodsResponse } from '@/types'

export const PaymentForm = () => {

    const { total } = useTotalCart()
    const { orderForm, updateOrderForm } = useOrderFormStore()
    const [loading, setLoading] = useState(true)
    const [paymentMethods, setPaymentMethods] = useState<PaymentMethodsResponse[]>([])
    const [paymentMethodActive, setPaymentMethodActive] = useState(orderForm.paymentData.paymentSystem)
    const selectedMethodClass = "h-2 p-2 border-2 border-[color:var(--bg-color-secondary)] rounded-full bg-[color:var(--success)]"
    const notSelectedMethodClass = "h-2 p-2 border-2 border-[color:var(--success)] bg-[color:var(--bg-color-secondary)] rounded-full"

    const orderTotal = total.toLocaleString('DE-de')

    useEffect(() => {

        if (!paymentMethodActive.length) return

        updateOrderForm({
            ...orderForm,
            completeSteps: 3,
            paymentData: {
                ...orderForm.paymentData,
                paymentSystem: paymentMethodActive
            }
        })

    }, [paymentMethodActive]) // eslint-disable-line react-hooks/exhaustive-deps

    useEffect(() => {

        const fetchPaymentMethods = async () => {

            const response = await getPaymentMethods()

            setPaymentMethods(response)
            setLoading(false) 
        }

        fetchPaymentMethods()
    }, []) 

    return (
        <>
            <div className="flex flex-col gap-3">
                <h2 className="text-2xl font-semibold">Pago</h2>
            </div>
            <section className="py-5">
                <ul className="flex flex-col gap-3">
                    {
                        !paymentMethods.length && !loading ?
                        <div className="p-8 border border-[var(--error)] bg-[color:var(--error-light)] text-center">
                        Ocurrió un error al cargar los métodos de pago, por favor intenta de nuevo.
                        </div>
                        :
                        paymentMethods.map((paymentMethod, index) => (
                            <li key={index}>
                                <div className="p-3 w-full bg-[color:var(--payments-color)] rounded-lg cursor-pointer hover:bg-[color:var(--primary-color)] flex items-center gap-2" onClick={() => setPaymentMethodActive(paymentMethod.name)}>
                                    <p className={`${paymentMethodActive === paymentMethod.name ? selectedMethodClass : notSelectedMethodClass}`}></p>
                                    <span className="font-bold">{paymentMethod.name}</span>
                                </div>
                                {
                                    paymentMethodActive === paymentMethod.name &&
                                    <div className="p-3 border rounded-lg">
                                        <p className="flex flex-col gap-3">
                                            { paymentMethod.description ? <span className="text-[var(--text-secondary)]">{paymentMethod.description}</span> 
                                            : <span className="text-[var(--text-secondary)]">{paymentMethod.name}</span> }
                                            { paymentMethod.accountNumber && <span className="text-[var(--text-secondary)]">No. de cuenta: <b>{paymentMethod.accountNumber}</b></span> }
                                            <span>Total: ${orderTotal}</span>
                                        </p>
                                    </div>
                                }
                            </li>
                        ))
                    }
                </ul>
            </section>
        </>
    )
}
