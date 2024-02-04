import { FaRegEdit } from 'react-icons/fa'
import { useCheckoutStepsStore } from '../../../store'
import { useTotalCart } from '../../../hooks'

export const Payment = () => {

    const { step, setStep } = useCheckoutStepsStore()
    const { total } = useTotalCart()

    return (
        <section className="bg-[color:var(--bg-color-secondary)] p-6 rounded-lg shadow-md">
            {
                step === 3 ?
                    <>
                        <div className="flex flex-col gap-3">
                            <h2 className="text-2xl font-semibold">Pago</h2>
                        </div>
                        <section className="py-5">
                            <ul className="flex flex-col gap-3">
                                <li>
                                    <div className="p-3 w-full bg-[color:var(--payments-color)] rounded-lg cursor-pointer hover:bg-[color:var(--primary-color)] flex items-center gap-2" onClick={() => { }}>
                                        <p className="h-2 p-2 border-2 border-[color:var(--success)] bg-[color:var(--bg-color-secondary)] rounded-full"></p>
                                        <span className="font-bold">Tarjeta de crédito o débito</span>
                                    </div>
                                </li>
                                <li>
                                    <div className="p-3 w-full bg-[color:var(--payments-color)] rounded-lg cursor-pointer hover:bg-[color:var(--primary-color)] flex items-center gap-2" onClick={() => { }}>
                                        <p className="h-2 p-2 border-2 border-[color:var(--success)] bg-[color:var(--bg-color-secondary)] rounded-full"></p>
                                        <span className="font-bold">PSE</span>
                                    </div>
                                </li>
                                <li>
                                    <div className="p-3 w-full bg-[color:var(--payments-color)] rounded-lg cursor-pointer hover:bg-[color:var(--primary-color)] flex items-center gap-2" onClick={() => { }}>
                                        <p className="h-2 p-2 border-2 border-[color:var(--bg-color-secondary)] rounded-full bg-[color:var(--success)]"></p>
                                        <span className="font-bold">Efectivo</span>
                                    </div>
                                    <div className="p-3 border rounded-lg">
                                        <p className="flex flex-col gap-3">
                                            <span className="text-[var(--text-secondary)]">Paga en efectivo al recibir tu pedido</span>
                                            <span className="text-[var(--text-secondary)]">No. de cuenta: <b>9876543</b></span>
                                            <span>Total: ${total}</span>
                                        </p>
                                    </div>
                                </li>
                            </ul>
                        </section>
                    </> :
                    <>
                        <div className="flex items-center justify-between">
                            <h2 className="text-2xl font-semibold">Pago</h2>
                            <FaRegEdit className="text-xl cursor-pointer" onClick={() => setStep(3)} />
                        </div>
                    </>
            }
        </section>
    )
}
