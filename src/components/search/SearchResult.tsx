import { Product } from '../'
import { Filters } from './Filters'
import { getFilteredProducts, getProductByName } from '../../helpers'
import { useFiltersStore } from '../../store'

export const SearchResult = ({ search }: { search: string }) => {

    const { filters } = useFiltersStore()

    const products = getProductByName(search) || []
    const filteredProducts = getFilteredProducts(products, filters)
    return (
        <>
            {products.length > 0 &&
                <div>
                    <span className="block my-3 text-[color:var(--text-secondary)]">
                        {
                            `${filteredProducts.length > 0 ?
                                `${filteredProducts.length === 1 ? '1 productos encontrado' : `${filteredProducts.length} productos encontrados`}`
                                : 'Ningún producto encontrado'}`
                        }
                    </span>
                    <div className="flex">
                        <Filters products={products} />
                        <div className="lg:w-[80%]">
                            {

                                filteredProducts.length > 0 ?
                                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 w-full px-4">
                                        {
                                            filteredProducts.map((product) => (
                                                <Product {...product} key={product.id} />
                                            ))}

                                    </div>
                                    : 
                                    <div className="flex items-center justify-center h-full">
                                        <span className="text-2xl">No se encontraron productos con los filtros seleccionados</span>
                                    </div>
                            }
                        </div>
                    </div>
                </div>
            }
        </>
    )
}
