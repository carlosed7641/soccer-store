import { FaRegEdit } from 'react-icons/fa'
import { useCheckoutStepsStore, useOrderFormStore } from '../../../../store'
import { formatDays } from '../../../../helpers'

export const ShippingSummary = () => {

    const { setStep } = useCheckoutStepsStore()
    const { orderForm } = useOrderFormStore()
    const { address, logisticsInfo } = orderForm.shippingData
    const { days } = formatDays(logisticsInfo.shippingEstimate)

    return (
        <>
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-semibold">Envío</h2>
                { orderForm.completeSteps >= 2 && <FaRegEdit className="text-xl cursor-pointer" onClick={() => setStep(2)} /> }
            </div>
            {
                orderForm.completeSteps >= 2 &&
                <div className="pt-3 flex flex-col gap-2">
                    <p>{address.addressType} {address.street}#{address.addressNumber}</p>
                    <p>{address.city}, {address.state}</p>
                    <p>{days}</p>
                </div>
            }
        </>
    )
}
