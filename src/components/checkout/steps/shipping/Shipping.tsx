import { useCheckoutStepsStore } from '../../../../store'
import { ShippingForm, ShippingSummary } from './index'

export const Shipping = () => {

    const { step } = useCheckoutStepsStore()

    return (
        <section className="bg-[color:var(--bg-color-secondary)] p-10 rounded-lg shadow-md">
            { step === 2 ? <ShippingForm /> : <ShippingSummary /> }
        </section>
    )
}