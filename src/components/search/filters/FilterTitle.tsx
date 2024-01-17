import { PiCaretDownBold } from 'react-icons/pi'
import { translations } from '../../../utils'

export const FilterTitle = ({ title }: { title: string }) => {


    return (
        <>
            <span className="font-bold block">{translations[title]}</span>
            <PiCaretDownBold />
        </>
    )
}
