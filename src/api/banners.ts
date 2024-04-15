import axios from 'axios'
import { API_URL } from '@/utils'
import { BannersResponse } from '@/types'

export const getBanners = async (): Promise<BannersResponse[]> => {

    const url = `${API_URL}/main-banners`

    try {
        const { data } = await axios.get<BannersResponse[]>(url)

        return data

    } catch (error) {
    
        return []
    }
}