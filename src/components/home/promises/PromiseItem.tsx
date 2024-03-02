import { FC } from 'react'
import { PromiseItemProps } from '../../../types'

export const PromiseItem: FC<PromiseItemProps> = ({ title, subtitle, icon, idx }) => {
    return (
        <li className={`flex justify-start  items-center gap-2 border-none md:justify-center ${idx == 0 ? 'lg:border-none' : 'lg:border-solid border-l border-l-[#bae6c0]'}`}>
            {icon}
            <div>
                <p className="text-base flex flex-col leading-none">
                    <span className="font-bold text-sm lg:text-base">{title}</span>
                    <span className="text-[var(--text-secondary)] font-light text-xs">{subtitle}</span>
                </p>
            </div>
        </li>
    )
}
