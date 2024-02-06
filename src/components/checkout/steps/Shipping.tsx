import { useState } from 'react'
import { FaRegEdit } from 'react-icons/fa'
import { useCheckoutStepsStore } from '../../../store'
import { ErrorMessage, NextStepButton } from './index'
import { useForm } from '../../../hooks'
import { addressTypes, shippingFormData, shippingFormValidations } from '../../../utils'

export const Shipping = () => {
    
    const [formSubmitted, setFormSubmitted] = useState(false)
    const { step, setStep } = useCheckoutStepsStore()
    const { onInputChange, formValidator, isFormValid, formState } = useForm(shippingFormData, shippingFormValidations)

    const {
        addressTypeValid,
        streetValid,
        addressNumberValid,
        referenceValid,
        neighborhoodValid,
        cityValid,
        stateValid
    } = formValidator

    const {
        addressType,
        street,
        addressNumber,
        apartment,
        reference,
        neighborhood,
        city,
        state
    } = formState


    const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {

        e.preventDefault()
        setFormSubmitted(true)

        if (!isFormValid) return

        setStep(3)
    }

    return (
        <section className="bg-[color:var(--bg-color-secondary)] p-6 rounded-lg shadow-md">
            {
                step === 2 ?
                    <>
                        <div className="flex flex-col gap-3">
                            <h2 className="text-2xl font-semibold">Envío</h2>
                        </div>
                        <form className="flex flex-col" onSubmit={onSubmit}>
                            <section className="flex flex-col md:flex-row py-5 gap-3">
                                <div className="flex flex-col w-full md:w-1/2">
                                    <label className="cursor-pointer pb-2 font-bold" htmlFor="state">Departamento</label>
                                    <select className="border p-1.5 rounded-md cursor-pointer" id="state" onChange={onInputChange} value={state}>
                                        <option value="" disabled={state.length > 0}></option>
                                        <option value="atlantico">Atlántico</option>
                                    </select>
                                    {(!!stateValid && formSubmitted) && <ErrorMessage message={stateValid} />}
                                </div>
                                <div className="flex flex-col w-full md:w-1/2">
                                    <label className="cursor-pointer pb-2 font-bold" htmlFor="city">Municipio o ciudad capital</label>
                                    <select className="border p-1.5 rounded-md cursor-pointer disabled:bg-[color:var(--border-color)]" disabled={!state.length} id="city" onChange={onInputChange} value={city}>
                                        <option value="" disabled={city.length > 0}></option>
                                        <option value="barranquilla">Barranquilla</option>
                                    </select>
                                    {(!!cityValid && formSubmitted) && <ErrorMessage message={cityValid} />}
                                </div>
                            </section>
                            <section className="flex py-5 gap-3">
                                <div className="flex flex-col w-full">
                                    <label className="cursor-pointer pb-2 font-bold" htmlFor="neighborhood">Barrio</label>
                                    <input className="border p-1.5 rounded-md cursor-pointer" type="text" id="neighborhood" onChange={onInputChange} value={neighborhood} />
                                    {(!!neighborhoodValid && formSubmitted) && <ErrorMessage message={neighborhoodValid} />}
                                </div>
                            </section>
                            <section className="flex flex-col md:flex-row py-5 gap-3">
                                <div className="flex flex-col w:full md:w-1/3">
                                    <label className="cursor-pointer pb-2 font-bold" htmlFor="addressType">Tipo de calle</label>
                                    <select className="border p-1.5 rounded-md" id="addressType" onChange={onInputChange} value={addressType}>
                                        <option value="" disabled={addressType.length > 0}></option>
                                      {
                                        addressTypes.map((type, index) => (
                                          <option key={index} value={type}>{type}</option>
                                        ))
                                      }
                                    </select>
                                    {(!!addressTypeValid && formSubmitted) && <ErrorMessage message={addressTypeValid} />}
                                </div>
                                <div className="flex flex-col w:full md:w-1/3">
                                    <label className="cursor-pointer pb-2 font-bold" htmlFor="street">{addressType.length > 0 ? addressType : 'Calle'}</label>
                                    <input className="border p-1.5 rounded-md" type="text" id="street" onChange={onInputChange} value={street} />
                                    {(!!streetValid && formSubmitted) && <ErrorMessage message={streetValid} />}
                                </div>
                                <div className="flex flex-col w:full md:w-1/3">
                                    <label className="cursor-pointer pb-2 font-bold" htmlFor="addressNumber">Número</label>
                                    <input className="border p-1.5 rounded-md" type="text" id="addressNumber" onChange={onInputChange} value={addressNumber} />
                                    {(!!addressNumberValid && formSubmitted) && <ErrorMessage message={addressNumberValid} />}
                                </div>
                            </section>
                            <section className="flex py-5 gap-3">
                                <div className="flex flex-col w-full">
                                    <label className="cursor-pointer pb-2 font-bold" htmlFor="apartment">Piso/Departamento (opcional)</label>
                                    <input className="border p-1.5 rounded-md" type="text" id="apartment" onChange={onInputChange} value={apartment} />
                                </div>
                            </section>
                            <section className="flex py-5 gap-3">
                                <div className="flex flex-col w-full">
                                    <label className="cursor-pointer pb-2 font-bold" htmlFor="reference">Referencias adicionales de esta dirección</label>
                                    <input className="border p-1.5 rounded-md" type="text" id="reference" onChange={onInputChange} value={reference} />
                                    {(!!referenceValid && formSubmitted) && <ErrorMessage message={referenceValid} />}
                                </div>
                            </section>
                            <section className="flex py-5 justify-end">
                                <NextStepButton />
                            </section>
                        </form>
                    </>
                    :
                    <>
                        <div className="flex items-center justify-between">
                            <h2 className="text-2xl font-semibold">Envío</h2>
                            <FaRegEdit className="text-xl cursor-pointer" onClick={() => setStep(2)} />
                        </div>
                        <div className="pt-3 flex flex-col gap-2">
                            <p>Calle 19 #28A-17</p>
                            <p>Barranquilla, Atlántico</p>
                            <p>En 2 a 3 días hábiles</p>
                        </div>
                    </>
            }
        </section>
    )
}
