import { Link } from 'react-router-dom'
import { FaRegEdit } from 'react-icons/fa'
import { useCartStore, useCheckoutStepsStore } from '../../../store'

export const StepsContainer = () => {


  const { step, setStep } = useCheckoutStepsStore()
  const { items } = useCartStore()


  const handleNextStep = () => setStep(step + 1)


  return (
    <div className="h-full flex flex-col gap-5 w-full">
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
                  <button onClick={handleNextStep} className="w-full lg:w-1/3 flex justify-center items-center bg-[color:var(--success)] rounded-md text-white py-2 font-bold">Continuar</button>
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
                  <button onClick={handleNextStep} className="w-full lg:w-1/3 flex justify-center items-center bg-[color:var(--success)] rounded-md text-white py-2 font-bold">Continuar</button>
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
      <section className="bg-[color:var(--bg-color-secondary)] p-6 rounded-lg shadow-md">
        {
          step === 3 ?
            <>
              <div className="flex flex-col gap-3">
                <h2 className="text-2xl font-semibold">Pago</h2>
              </div>
              <section className="py-5">
                <ul className="flex flex-col gap-3">
                  <li>
                    <div className="p-3 w-full bg-[color:var(--payments-color)] rounded-lg cursor-pointer hover:bg-[color:var(--primary-color)] flex items-center gap-2" onClick={()=> {}}>
                      <p className="h-2 p-2 border-2 border-[color:var(--success)] bg-[color:var(--bg-color-secondary)] rounded-full"></p>
                      <span className="font-bold">Tarjeta de crédito o débito</span>
                    </div>
                  </li>
                  <li>
                    <div className="p-3 w-full bg-[color:var(--payments-color)] rounded-lg cursor-pointer hover:bg-[color:var(--primary-color)] flex items-center gap-2" onClick={()=> {}}>
                      <p className="h-2 p-2 border-2 border-[color:var(--success)] bg-[color:var(--bg-color-secondary)] rounded-full"></p>
                      <span className="font-bold">PSE</span>
                    </div>
                  </li>
                  <li>
                    <div className="p-3 w-full bg-[color:var(--payments-color)] rounded-lg cursor-pointer hover:bg-[color:var(--primary-color)] flex items-center gap-2" onClick={()=> {}}>
                      <p className="h-2 p-2 border-2 border-[color:var(--bg-color-secondary)] rounded-full bg-[color:var(--success)]"></p>
                      <span className="font-bold">Efectivo</span>
                    </div>
                    <div className="p-3 border rounded-lg">
                      <p className="flex flex-col gap-3">
                        <span className="text-[var(--text-secondary)]">Paga en efectivo al recibir tu pedido</span>
                        <span className="text-[var(--text-secondary)]">No. de cuenta: <b>9876543</b></span>
                        <span>Total: ${items.reduce((acc, item) => acc + (item.product.sellingPrice * item.quantity), 0).toLocaleString('ES-es')}</span>
                      </p>
                    </div>
                  </li>
                </ul>
              </section>
            </> : 
            <>
             <div className="flex items-center justify-between">
                <h2 className="text-2xl font-semibold">Pago</h2>
                <FaRegEdit className="text-xl cursor-pointer" onClick={() => setStep(3)} />
              </div>
            </>
        }
      </section>
    </div>
  )
}
