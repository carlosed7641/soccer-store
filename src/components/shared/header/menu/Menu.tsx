import { getMainSubCategories } from '@/api'
import { useFetchData } from '@/hooks'
import { MenuList } from './MenuList'

export const Menu = () => {

    const { data: mainSubCategories } = useFetchData({ fetchDataFunction: getMainSubCategories })

    return (
        <ul className="flex items-center gap-3 pt-4">
            {
                mainSubCategories?.map(({ name, category, id }) => (
                    <MenuList
                        name={name}
                        category={category}
                        classes={{
                            listItem: 'leading-5',
                            link: 'text-[var(--text-secondary)] font-light hover:underline',
                            linkText: 'text-sm'
                        }}
                        key={id}
                    />
                ))
            }
        </ul>
    )
}
