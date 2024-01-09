import { FilterValues, MobileFilterTitle } from './index'
import { useFiltersStore, useSearchProductStore } from '../../../store'
import { HIDDEN_FILTERS } from '../../../utils'

export const MobileFilterContent = () => {

    const { activeFilter } = useFiltersStore()
    const { products } = useSearchProductStore()

    return (
        <div className="p-4 overflow-scroll h-full">
            {activeFilter === '' ?
                <>
                    {
                        Object.keys(products[0]).map(value => !HIDDEN_FILTERS.includes(value) &&
                            <MobileFilterTitle
                                title={value}
                                key={value}
                            />
                        )
                    }
                    <MobileFilterTitle
                        title="price"
                        key="price"
                    />
                </>
                :
                <FilterValues
                    filter={activeFilter}
                    isMobile={true}
                />
            }
        </div>
    )
}
