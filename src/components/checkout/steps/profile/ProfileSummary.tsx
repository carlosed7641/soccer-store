import { FaRegEdit } from 'react-icons/fa'
import { useCheckoutStepsStore, useOrderFormStore } from '../../../../store'

export const ProfileSummary = () => {

    const { setStep } = useCheckoutStepsStore()
    const { orderForm } = useOrderFormStore()
    const { email, name, lastName, phone } = orderForm.clientProfileData

    return (
        <>
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-semibold">Identificación</h2>
                { orderForm.completeSteps >= 1 && <FaRegEdit className="text-xl cursor-pointer" onClick={() => setStep(1)} /> }
            </div>
            {
                orderForm.completeSteps >= 1 &&
                <div className="pt-3 flex flex-col gap-2">
                    <p>{email}</p>
                    <p>{name} {lastName}</p>
                    <p>{phone}</p>
                </div>
            }
        </>
    )
}
