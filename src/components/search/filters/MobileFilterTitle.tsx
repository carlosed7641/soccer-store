import { PiCaretRightBold } from 'react-icons/pi'
import { useFiltersStore } from '../../../store'
import { QuantityAppliedFilters } from './index'
import { translations } from '../../../utils'

export const MobileFilterTitle = ({ title }: {title: string}) => {

    const { setActiveFilter } = useFiltersStore()

    return (
        <div className="flex items-center justify-between py-3 cursor-pointer" onClick={() => setActiveFilter(title)}>
            <div className="flex gap-4 items-center">
                <span className="text-lg">{translations[title]}</span>
                <QuantityAppliedFilters title={title} />
            </div>
            <PiCaretRightBold />
        </div>
    )
}
