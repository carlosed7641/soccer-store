import { PiCaretDownBold } from 'react-icons/pi'

export const FilterTitle = ({ title }: { title: string }) => {
    return (
        <>
            <span className="font-bold block">{title.charAt(0).toUpperCase() + title.slice(1)}</span>
            <PiCaretDownBold />
        </>
    )
}
