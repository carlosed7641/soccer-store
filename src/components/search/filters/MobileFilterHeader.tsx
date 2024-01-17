import { IoCloseOutline } from 'react-icons/io5'
import { PiCaretRightBold } from 'react-icons/pi'
import { useFiltersStore } from '../../../store'
import { translations } from '../../../utils'

export const MobileFilterHeader = () => {

    const { setShowFilters, activeFilter, setActiveFilter } = useFiltersStore()

    return (
        <div className="flex justify-between items-center p-4">
            {activeFilter === '' ?
                <>
                    <span className="text-xl">Filtros</span>
                    <div className="cursor-pointer" onClick={() => setShowFilters(false)}>
                        <IoCloseOutline size={25} />
                    </div>
                </>
                :
                <>
                    <div className="flex items-center gap-2">
                        <span className="text-xl underline" onClick={() => setActiveFilter('')}>Filtros</span>
                        <PiCaretRightBold />
                        <span className="text-xl">{translations[activeFilter]}</span>
                    </div>
                    <div className="cursor-pointer" onClick={() => setShowFilters(false)} >
                        <IoCloseOutline size={25} />
                    </div>
                </>
            }
        </div>
    )
}
