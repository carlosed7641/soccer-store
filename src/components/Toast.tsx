import toast, { ToastBar, Toaster } from 'react-hot-toast'
import { useResize } from '../hooks/useResize'
import { BREAKPOINTS } from '../utils/const'

export const Toast = () => {

    const { width } = useResize()
    
    return (
        <Toaster
            position={width >= BREAKPOINTS.md ? 'top-right' : 'bottom-center'}
            toastOptions={{
                duration: 2000,
                className: 'bg-[color:var(--secondary-color)] text-[color:var(--text-colors)]',
                style: {
                    padding: '16px',
                    fontSize: '16px',
                }
            }}
        >
            {(t) => (
                <ToastBar toast={t}>
                    {({ icon, message }) => (
                        <>
                            {icon}
                            {message}
                            {t.type !== 'loading' && (
                                <button onClick={() => toast.dismiss(t.id)}>X</button>
                            )}
                        </>
                    )}
                </ToastBar>
            )}
        </Toaster>
    )
}
