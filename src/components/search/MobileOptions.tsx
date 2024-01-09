import { useEffect } from 'react'
import { IoFilterSharp } from 'react-icons/io5'
import { SortDropdown, MobileFilters } from './filters/index'
import { useFiltersStore } from '../../store'


export const MobileOptions = () => {

    const { showFilters, setShowFilters } = useFiltersStore()

    useEffect(() => {
        document.body.classList.toggle('max-[1023px]:overflow-hidden', showFilters)
        return () => {
            document.body.classList.remove('max-[1023px]:overflow-hidden')
        }
    }, [showFilters])

    return (
        <div className="lg:hidden my-3 w-full bg-[color:var(--bg-color-secondary)] rounded-3xl flex items-center">
            <div className="w-1/2 py-3" onClick={() => setShowFilters(!showFilters)}>
                <div className="flex items-center justify-center gap-2">
                    <span>Filtros</span>
                    <IoFilterSharp />
                </div>
            </div>
            <div className="w-1/2 border-l border-[color:var(--border-color)]">
                <SortDropdown />
            </div>
            {
                showFilters &&
                <MobileFilters />
            }
        </div>
    )
}
