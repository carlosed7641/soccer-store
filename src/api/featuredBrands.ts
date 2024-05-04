import axios from 'axios'
import { FeaturedBrandsResponse } from '@/types'
import { API_URL } from '@/utils'

export const getFeaturedBrands = async (): Promise<FeaturedBrandsResponse[]> => {

    const url = `${API_URL}/featured-brands`

    try {
        const { data } = await axios.get<FeaturedBrandsResponse[]>(url)

        return data 

    } catch (error) {
        return []
    }
}