import { Link } from 'react-router-dom'
import { FaRegEdit } from 'react-icons/fa'
import { useCheckoutStepsStore } from '../../../store'
import { NextStepButton } from './index'


export const Profile = () => {

      const { step, setStep } = useCheckoutStepsStore()

    return (
        <section className="bg-[color:var(--bg-color-secondary)] p-6 rounded-lg shadow-md">
            {
                step === 1 ?
                    <>
                        <div className="flex flex-col gap-3">
                            <h2 className="text-2xl font-semibold">Identificación</h2>
                            <p className="text-[var(--text-secondary)]">Solicitamos únicamente la información esencial para la finalización de la compra</p>
                        </div>
                        <form className="flex flex-col" onSubmit={(e) => e.preventDefault()}>
                            <section className="flex py-5 gap-3">
                                <div className="flex flex-col w-full">
                                    <label className="cursor-pointer pb-2 font-bold" htmlFor="email">Correo</label>
                                    <input className="border p-1.5 rounded-md" type="email" id="email" />
                                </div>
                            </section>
                            <section className="flex flex-col md:flex-row py-5 gap-3">
                                <div className="flex flex-col w-full md:w-1/2">
                                    <label className="cursor-pointer pb-2 font-bold" htmlFor="name">Nombre/s</label>
                                    <input className="border p-1.5 rounded-md" type="text" id="name" />
                                </div>
                                <div className="flex flex-col w-full md:w-1/2">
                                    <label className="cursor-pointer pb-2 font-bold" htmlFor="surname">Apellidos</label>
                                    <input className="border p-1.5 rounded-md" type="text" id="surname" />
                                </div>
                            </section>
                            <section className="flex flex-col md:flex-row py-5 gap-3">
                                <div className="flex flex-col w-full md:w-1/2">
                                    <label className="cursor-pointer pb-2 font-bold" htmlFor="id">Cédula</label>
                                    <input className="border p-1.5 rounded-md" type="number" id="id" />
                                </div>
                                <div className="flex flex-col w-full md:w-1/2">
                                    <label className="cursor-pointer pb-2 font-bold" htmlFor="phone">Teléfono</label>
                                    <input className="border p-1.5 rounded-md" type="number" id="phone" />
                                </div>
                            </section>
                            <section className="flex py-5 gap-3">
                                <div className="flex items-center gap-2">
                                    <input className="cursor-pointer w-3.5 h-3.5 accent-[color:var(--success)]" type="checkbox" id="terms" />
                                    <label className="cursor-pointer" htmlFor="terms">Acepto los <Link to="/" target="_blank" className="underline text-[color:var(--success)]">términos y condiciones</Link> de Soccer Store</label>
                                </div>
                            </section>
                            <section className="flex justify-end">
                                <NextStepButton />
                            </section>
                        </form>
                    </>
                    :
                    <>
                        <div className="flex items-center justify-between">
                            <h2 className="text-2xl font-semibold">Identificación</h2>
                            <FaRegEdit className="text-xl cursor-pointer" onClick={() => setStep(1)} />
                        </div>
                        <div className="pt-3 flex flex-col gap-2">
                            <p>correo@correo.com</p>
                            <p>John Smith</p>
                            <p>3004394704</p>
                        </div>
                    </>
            }
        </section>
    )
}
