import { FC, useState } from 'react'
import { Link } from 'react-router-dom'
import { PiCaretDownBold, PiCaretUpBold } from 'react-icons/pi'
import { FooterItemsProps } from '../../../types'

export const FooterItem:FC<FooterItemsProps> = ({ title, items }) => {

    const [isOpen, setIsOpen] = useState(false)

    return (
        <div onClick={() => setIsOpen(!isOpen)}>
            <div className="flex items-center justify-between mb-2">
                <span className="font-bold block">{title}</span>
                <span className="lg:hidden">{isOpen ? <PiCaretUpBold /> : <PiCaretDownBold />}</span>
            </div>
            <div className={`grid ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'} lg:block lg:mt-4`} style={{ transition: 'grid-template-rows 0.5s ease-out' }}>
                <ul className={`overflow-hidden text-[var(--text-secondary)] pl-2.5 lg:pl-0 flex flex-col gap-2 lg:gap-5 lg:text-sm`}>
                    {
                        items.map(({name, link}) => (
                            <li key={name}>
                                <Link to={link} className="hover:underline">{name}</Link>
                            </li>
                        ))
                    }
                </ul>
            </div>
        </div>
    )
}
