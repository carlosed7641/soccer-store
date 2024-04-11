import { Link } from 'react-router-dom'
import { IoHomeOutline } from 'react-icons/io5'
import { useProductStore } from '@/store'
import { createLink } from '@/helpers'

export const ProductBreadcrumb = () => {

    const { product } = useProductStore()

    return (
        <div className="pb-3 flex items-center gap-2 pl-2 lg:pl-0">
            <div className="flex gap-2">
                <Link
                    to="/"
                    className="text-[color:var(--text-color)] flex items-center text-xs lg:text-base"
                >
                    <IoHomeOutline />
                </Link>
                <span className="text-[color:var(--text-color)] text-xs lg:text-base">/</span>
            </div>
            <div className="flex gap-2" key={product.subcategory.name}>
                <Link
                    to={createLink(`/c/${product.subcategory.category.name}`)}
                    className="text-[color:var(--success)] underline text-xs lg:text-base">
                    {product.subcategory.category.name}
                </Link>
                <span className="text-[color:var(--text-color)] text-xs lg:text-base">/</span>
                <Link
                    to={createLink(`/c/${product.subcategory.category.name}/${product.subcategory.name}`)}
                    className="text-[color:var(--success)] underline text-xs lg:text-base">
                    {product.subcategory.name}
                </Link>
                <span className="text-[color:var(--text-color)] text-xs lg:text-base">/</span>
            </div>

            <span className="text-[color:var(--text-color)] text-xs lg:text-base">{product.name}</span>
        </div>
    )
}
