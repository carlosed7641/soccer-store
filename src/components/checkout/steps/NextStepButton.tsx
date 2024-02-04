import { useCheckoutStepsStore } from '../../../store'

export const NextStepButton = ({ label = 'Continuar' } : { label?: string }) => {

    const { step, setStep } = useCheckoutStepsStore()

    return <button onClick={() => setStep(step + 1)} className="w-full lg:w-1/3 flex justify-center items-center bg-[color:var(--success)] rounded-md text-white py-2 font-bold">{label}</button>
}
