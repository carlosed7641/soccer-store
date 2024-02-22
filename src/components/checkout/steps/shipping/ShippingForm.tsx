import { useEffect, useState } from 'react'
import { useCheckoutStepsStore, useOrderFormStore } from '../../../../store'
import { ErrorMessage, NextStepButton } from '../index'
import { useForm } from '../../../../hooks'
import { getCities, getDepartments } from '../../../../api'
import { ADRESS_TYPES, SHIPPING_FORM_VALIDATIONS } from '../../../../utils'
import { Address, AddressValid, City, Department, FormDataValues, FormValidations } from '../../../../types'

export const ShippingForm = () => {

    const [formSubmitted, setFormSubmitted] = useState(false)
    const [departments, setDepartments] = useState<Department[]>([])
    const [cities, setCities] = useState<City[]>([])
    const [loadingCities, setLoadingCities] = useState(false)
    const { setStep } = useCheckoutStepsStore()
    const { orderForm, updateOrderForm } = useOrderFormStore()
    const {
        onInputChange,
        formValidator,
        isFormValid,
        formState,
        setFormState
    } = useForm(orderForm.shippingData.address as unknown as FormDataValues,
        SHIPPING_FORM_VALIDATIONS as unknown as FormValidations)

    const {
        addressTypeValid,
        streetValid,
        addressNumberValid,
        referenceValid,
        neighborhoodValid,
        cityValid,
        stateValid
    } = formValidator as AddressValid

    const {
        addressType,
        street,
        addressNumber,
        apartment,
        reference,
        neighborhood,
        city,
        state
    } = formState as unknown as Address

    useEffect(() => {

        const fetchCities = async () => {
            const result = await getDepartments()
            setDepartments(result)
        }

        fetchCities()

    }, [])

    useEffect(() => {

        const fetchCities = async () => {

            setLoadingCities(true)

            if (state.length > 0) {
                const result = await getCities(state)
                setCities(result)
            }

            setLoadingCities(false)
        }

        fetchCities()

    }, [state])

    const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {

        //TODO: Replace with real data
        const shippingPrice = 5000
        const selectedDeliveryChannel = 'delivery'
        const shippingEstimate = 3

        e.preventDefault()
        setFormSubmitted(true)

        if (!isFormValid) return

        updateOrderForm({
            ...orderForm,
            completeSteps: orderForm.completeSteps > 2 ? orderForm.completeSteps : 2,
            shippingData: {
                address: {
                    addressType,
                    street,
                    addressNumber,
                    apartment,
                    reference,
                    neighborhood,
                    city,
                    state
                },
                logisticsInfo: {
                    selectedDeliveryChannel,
                    shippingEstimate,
                    price: shippingPrice
                }
            }
        })

        setStep(3)
    }


    const onStateChange = (e: React.ChangeEvent<HTMLSelectElement>) => {

        setFormState({
            ...formState,
            city: '',
            state: e.target.value
        })

    }

    return (
        <>
            <div className="flex flex-col gap-3">
                <h2 className="text-2xl font-semibold">Envío</h2>
            </div>
            <form className="flex flex-col" onSubmit={onSubmit}>
                <section className="flex flex-col md:flex-row py-5 gap-3">
                    <div className="flex flex-col w-full md:w-1/2">
                        <label className="cursor-pointer pb-2 font-bold" htmlFor="state">Departamento</label>
                        {
                            <select className="border p-1.5 rounded-md cursor-pointer" id="state" onChange={onStateChange} value={state}>
                                <option value="" disabled={state.length > 0}></option>
                                {
                                    departments.map(({ departamento }, index) => (
                                        <option key={index} value={departamento}>{departamento}</option>
                                    ))
                                }
                            </select>
                        }
                        {(!!stateValid && formSubmitted) && <ErrorMessage message={stateValid} />}
                    </div>
                    <div className="flex flex-col w-full md:w-1/2">
                        <label className="cursor-pointer pb-2 font-bold" htmlFor="city">Municipio o ciudad capital</label>
                        {loadingCities ?
                            <div className="border p-1.5 rounded-md  bg-[color:var(--border-color)] cursor-not-allowed">Cargando...</div>
                            :
                            <select className="border p-1.5 rounded-md cursor-pointer disabled:bg-[color:var(--border-color)]" disabled={!state.length} id="city" onChange={onInputChange} value={city}>
                                <option value="" disabled={city.length > 0}></option>
                                {
                                    cities.map(({ municipio }, index) => (
                                        <option key={index} value={municipio}>{municipio}</option>
                                    ))
                                }
                            </select>}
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
                                ADRESS_TYPES.map((type, index) => (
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
    )
}
