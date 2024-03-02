import { PropsHamburguerMenu } from '../../../../types'

export const HamburgerMenu = ({ isMenuOpen, setIsMenuOpen }: PropsHamburguerMenu) => {
    return (
        <button className="hamburguer-menu xl:hidden" aria-expanded={isMenuOpen} onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <span className="my-1.5 block w-6 h-px transition-all duration-200 rounded-3xl bg-[color:var(--text-color)]"></span>
            <span className="my-1.5 block w-6 h-px transition-all duration-200 rounded-3xl bg-[color:var(--text-color)]"></span>
            <span className="my-1.5 block w-6 h-px transition-all duration-200 rounded-3xl bg-[color:var(--text-color)]"></span>
        </button>
    )
}
