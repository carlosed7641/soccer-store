import { getSubcategories } from '@/api'
import { useFetchData } from '@/hooks'
import { MenuList } from './MenuList'

export const Menu = () => {

    const { data: subcategories } = useFetchData({ fetchDataFunction: getSubcategories })

    return (
        <ul className="flex items-center gap-3 pt-4">
            {
                subcategories?.map(({ name, category, id }) => (
                    <MenuList
                        name={name}
                        category={category.name}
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
