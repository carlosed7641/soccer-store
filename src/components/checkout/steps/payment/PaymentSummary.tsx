import { FaRegEdit } from 'react-icons/fa'
import { useCheckoutStepsStore, useOrderFormStore } from '../../../../store'

export const PaymentSummary = () => {

    const { setStep } = useCheckoutStepsStore()
    const { orderForm } = useOrderFormStore()

    return (
        <>
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-semibold">Pago</h2>
                { orderForm.completeSteps >= 1 && <FaRegEdit className="text-xl cursor-pointer" onClick={() => setStep(3)} />}
            </div>
        </>
    )
}
