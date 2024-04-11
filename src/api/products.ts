import axios from 'axios'
import { API_URL } from '@/utils'
import { ProductResponse } from '@/types'

export const getProducts = async (collection: string, term: string): Promise<ProductResponse>  => {

    const url = `${API_URL}/products/search/${collection}/${term}`

    try {

        const { data } = await axios.get<ProductResponse>(url)

        return data

    } catch (error) {
        return { total: 0, products: []}
    }

}