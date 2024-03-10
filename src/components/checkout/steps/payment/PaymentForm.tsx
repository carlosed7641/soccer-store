import { useEffect, useState } from 'react'
import { useTotalCart } from '@/hooks'
import { useOrderFormStore } from '@/store'

export const PaymentForm = () => {

    const { total } = useTotalCart()
    const { orderForm, updateOrderForm } = useOrderFormStore()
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

    return (
        <>
            <div className="flex flex-col gap-3">
                <h2 className="text-2xl font-semibold">Pago</h2>
            </div>
            <section className="py-5">
                <ul className="flex flex-col gap-3">
                    <li>
                        <div className="p-3 w-full bg-[color:var(--payments-color)] rounded-lg cursor-pointer hover:bg-[color:var(--primary-color)] flex items-center gap-2" onClick={() => setPaymentMethodActive('Debit/Credit')}>
                            <p className={`${paymentMethodActive === 'Debit/Credit' ? selectedMethodClass : notSelectedMethodClass}`}></p>
                            <span className="font-bold">Tarjeta de crédito o débito</span>
                        </div>
                        {
                            paymentMethodActive === 'Debit/Credit' &&
                            <div className="p-3 border rounded-lg">
                                <p className="flex flex-col gap-3">
                                    <span className="text-[var(--text-secondary)]">Tarjeta de crédito o débito</span>
                                    <span>Total: ${orderTotal}</span>
                                </p>
                            </div>
                        }
                    </li>
                    <li>
                        <div className="p-3 w-full bg-[color:var(--payments-color)] rounded-lg cursor-pointer hover:bg-[color:var(--primary-color)] flex items-center gap-2" onClick={() => setPaymentMethodActive("PSE")}>
                            <p className={`${paymentMethodActive === 'PSE' ? selectedMethodClass : notSelectedMethodClass}`}></p>
                            <span className="font-bold">PSE</span>
                        </div>
                        {
                            paymentMethodActive === 'PSE' &&
                            <div className="p-3 border rounded-lg">
                                <p className="flex flex-col gap-3">
                                    <span className="text-[var(--text-secondary)]">PSE</span>
                                    <span>Total: ${orderTotal}</span>
                                </p>
                            </div>
                        }
                    </li>
                    <li>
                        <div className="p-3 w-full bg-[color:var(--payments-color)] rounded-lg cursor-pointer hover:bg-[color:var(--primary-color)] flex items-center gap-2" 
                            onClick={() => setPaymentMethodActive("Efectivo")}>
                            <p className={`${paymentMethodActive === 'Efectivo'? selectedMethodClass : notSelectedMethodClass}`}></p>
                            <span className="font-bold">Efectivo</span>
                        </div>
                        {
                            paymentMethodActive === 'Efectivo' &&
                            <div className="p-3 border rounded-lg">
                                <p className="flex flex-col gap-3">
                                    <span className="text-[var(--text-secondary)]">Paga en efectivo al recibir tu pedido</span>
                                    <span className="text-[var(--text-secondary)]">No. de cuenta: <b>9876543</b></span>
                                    <span>Total: ${orderTotal}</span>
                                </p>
                            </div>
                        }
                    </li>
                </ul>
            </section>
        </>
    )
}
