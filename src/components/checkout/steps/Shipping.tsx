import { FaRegEdit } from 'react-icons/fa'
import { useCheckoutStepsStore } from '../../../store'
import { NextStepButton } from './index'

export const Shipping = () => {
    
    const { step, setStep } = useCheckoutStepsStore()

    return (
        <section className="bg-[color:var(--bg-color-secondary)] p-6 rounded-lg shadow-md">
            {
                step === 2 ?
                    <>
                        <div className="flex flex-col gap-3">
                            <h2 className="text-2xl font-semibold">Envío</h2>
                        </div>
                        <form className="flex flex-col" onSubmit={e => e.preventDefault()}>
                            <section className="flex flex-col md:flex-row py-5 gap-3">
                                <div className="flex flex-col w-full md:w-1/2">
                                    <label className="cursor-pointer pb-2 font-bold" htmlFor="state">Departamento</label>
                                    <select className="border p-1.5 rounded-md cursor-pointer" id="state" />
                                </div>
                                <div className="flex flex-col w-full md:w-1/2">
                                    <label className="cursor-pointer pb-2 font-bold" htmlFor="city">Municipio o ciudad capital</label>
                                    <select className="border p-1.5 rounded-md cursor-pointer" disabled id="city" />
                                </div>
                            </section>
                            <section className="flex py-5 gap-3">
                                <div className="flex flex-col w-full">
                                    <label className="cursor-pointer pb-2 font-bold" htmlFor="neighborhood">Barrio</label>
                                    <input className="border p-1.5 rounded-md cursor-pointer" type="text" id="neighborhood" />
                                </div>
                            </section>
                            <section className="flex flex-col md:flex-row py-5 gap-3">
                                <div className="flex flex-col w:full md:w-1/3">
                                    <label className="cursor-pointer pb-2 font-bold" htmlFor="address-type">Tipo de calle</label>
                                    <select className="border p-1.5 rounded-md" id="address-type" />
                                </div>
                                <div className="flex flex-col w:full md:w-1/3">
                                    <label className="cursor-pointer pb-2 font-bold" htmlFor="street">Calle</label>
                                    <input className="border p-1.5 rounded-md" type="text" id="street" />
                                </div>
                                <div className="flex flex-col w:full md:w-1/3">
                                    <label className="cursor-pointer pb-2 font-bold" htmlFor="address-number">Número</label>
                                    <input className="border p-1.5 rounded-md" type="text" id="address-number" />
                                </div>
                            </section>
                            <section className="flex py-5 gap-3">
                                <div className="flex flex-col w-full">
                                    <label className="cursor-pointer pb-2 font-bold" htmlFor="dpto">Piso/Departamento (opcional)</label>
                                    <input className="border p-1.5 rounded-md" type="number" id="dpto" />
                                </div>
                            </section>
                            <section className="flex py-5 gap-3">
                                <div className="flex flex-col w-full">
                                    <label className="cursor-pointer pb-2 font-bold" htmlFor="reference">Referencias adicionales de esta dirección</label>
                                    <input className="border p-1.5 rounded-md" type="number" id="reference" />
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
