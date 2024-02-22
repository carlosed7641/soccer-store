import { useCheckoutStepsStore } from '../../../../store'
import { PaymentForm, PaymentSummary } from './index'

export const Payment = () => {

    const { step } = useCheckoutStepsStore()

    return (
        <section className="bg-[color:var(--bg-color-secondary)] p-10 rounded-lg shadow-md">
            { step === 3 ? <PaymentForm /> : <PaymentSummary />}
        </section>
    )
}