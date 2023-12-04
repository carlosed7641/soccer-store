import { useEffect, useState } from 'react'
import { PiCaretUpBold } from 'react-icons/pi'


export const BackToTopButton = () => {

    const [scrollTop, setScrollTop] = useState(window.scrollY)


    const handleBackToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    useEffect(() => {
        window.addEventListener('scroll', () => setScrollTop(window.scrollY))
        return () => {
            window.removeEventListener('scroll', () => setScrollTop(window.scrollY))
        }
    }, [])


    return (
        <button className={`rounded-full bg-[color:var(--primary-color)] h-12 w-12 lg:h-16 lg:w-16 
    items-center justify-center 
    fixed right-4 lg:right-12 bottom-16 shadow-xl lg:hover:opacity-70
    ${scrollTop > 620 ? 'flex' : 'hidden'}`} onClick={handleBackToTop}>
            <PiCaretUpBold size={20} />
        </button>
    )
}
