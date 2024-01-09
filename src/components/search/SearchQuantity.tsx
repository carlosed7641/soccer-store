import { useParams } from 'react-router-dom'
import { useSearchProductStore } from '../../store'
import { decodeParam } from '../../helpers'

export const SearchQuantity = () => {

    const { category, subcategory } = useParams()
    const { filteredProducts } = useSearchProductStore()

    const quantity = filteredProducts.length

    return (
        <>
            { 
                (category) ?
                    <p className="flex gap-2 items-center my-3">
                        {

                            <>
                                <span className="font-bold text-xl">{decodeParam(subcategory ? subcategory : category)}</span>
                                <span className="text-[color:var(--text-secondary)]">
                                    {
                                        `${quantity > 0 ?
                                            `${quantity === 1 ? '1 producto' : `${quantity} productos`}`
                                            : 'Ningún producto'}`
                                    }
                                </span>
                            </>
                        }

                    </p>
                    :
                    <span className="block my-3 text-[color:var(--text-secondary)]">
                        {
                            `${quantity > 0 ?
                                `${quantity === 1 ? '1 producto encontrado' : `${quantity} productos encontrados`}`
                                : 'Ningún producto encontrado'}`
                        }
                    </span>

            }
        </>
    )
}
