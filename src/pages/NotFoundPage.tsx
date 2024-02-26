import { PiWarningCircle } from 'react-icons/pi'
import { Link } from 'react-router-dom'

export const NotFoundPage = () => {
    return (
        <div className="max-w-7xl m-auto my-8 min-h-[100vh] px-4">
            <div className="flex justify-center items-center">
                <div className="p-10 flex flex-col justify-center items-center mt-10 gap-5">
                    <PiWarningCircle className="text-[5rem] lg:text-[7rem] text-[color:var(--success)]" />
                    <div className="text-center">
                        <p className="text-base lg:text-2xl">Parece que esta página no existe</p>
                        <div className="mt-5 lg:mt-8">
                            <Link to="/" className="bg-[color:var(--button-color)] text-[var(--bg-color-secondary)] text-center rounded-md px-4 text-sm lg:text-xl font-semibold py-2.5">
                                Volver al inicio
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
