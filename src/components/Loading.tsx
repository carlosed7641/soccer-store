import { AiOutlineLoading3Quarters } from 'react-icons/ai'

export const Loading = () => {
    return (
        <div className="h-[100vh] flex justify-center items-center">
            <AiOutlineLoading3Quarters className="animate-spin text-5xl text-[color:var(--success)]" />
        </div>
    )
}
