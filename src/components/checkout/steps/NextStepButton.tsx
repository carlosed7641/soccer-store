export const NextStepButton = ({ label = 'Continuar' }: { label?: string }) => {

    return <button type="submit" className="w-full lg:w-1/3 flex justify-center items-center bg-[color:var(--success)] rounded-md text-white py-2 font-bold">{label}</button>
}
