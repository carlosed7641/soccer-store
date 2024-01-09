import { useSearchProductStore } from '../../store'
import { Product } from '../index'

export const ProductsResult = () => {

    const { filteredProducts } = useSearchProductStore()

    return (
        <div className="lg:w-[80%]">
            {
                filteredProducts.length > 0 ?
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 w-full">
                        {
                            filteredProducts.map((product) => (
                                <Product 
                                    {...product} 
                                    key={product.id} 
                                />
                            ))
                        }
                    </div>
                    :
                    <div className="flex items-center justify-center h-full mt-12 lg:mt-0">
                        <span className="text-sm text-center lg:text-2xl">No se encontraron productos con los filtros seleccionados</span>
                    </div>
            }
        </div>
    )
}
