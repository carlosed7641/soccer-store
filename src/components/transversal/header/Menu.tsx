import { MenuList } from './MenuList'
import { getCategories } from '../../../api'
import { useFetchData } from '../../../hooks'

export const Menu = () => {

    const { data: categories, loading } = useFetchData({ fetchDataFunction: getCategories })

    return (
        <ul className="flex items-center gap-3 pt-4">
            <p className="text-sm font-bold">Categorías:</p>
            {loading ? <span className="text-sm text-[var(--text-secondary)] font-light">Cargando...</span> :
                categories?.map((props) => (
                    <MenuList name={props.name}
                        classes={{ listItem: 'leading-5', link: 'text-[var(--text-secondary)] font-light hover:underline', linkText: 'text-sm' }}
                        key={props.id} />
                ))
            }
        </ul>
    )
}
