import { MobileFilterContent, MobileFilterHeader, MobileFilterFooter } from './index'

export const MobileFilters = () => {


    return (
        <div className="bg-[color:var(--bg-color-secondary)] fixed top-0 left-0 z-[999] h-full w-full" style={{ transition: 'transform 0.4s ease-in-out 0s' }}>
            <MobileFilterHeader />
            <hr />
            <MobileFilterContent />
            <MobileFilterFooter />
        </div>
    )
}
