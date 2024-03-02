import { FooterItem } from './footer/FooterItem'
import { footerItems } from '../../utils'

export const Footer = () => {

    const date = new Date().getFullYear()
    
    return (
        <footer className="bg-[color:var(--primary-color)] mt-4">
            <div className="max-w-7xl m-auto flex flex-col lg:flex-row lg:justify-between gap-4 lg:gap-0 p-5">
                {footerItems.map(({ title, items }) => (
                    <FooterItem
                        title={title}
                        items={items}
                        key={title}
                    />
                ))}
            </div>
            <div className="bg-[color:var(--bg-color)] p-3">
                <p className="text-center text-[var(--text-secondary)] text-xs lg:text-base">Carlos Castro Reales © {date}, Todos los derechos reservados</p>
            </div>
        </footer>
    )
}
