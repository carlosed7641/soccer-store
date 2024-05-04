import axios from 'axios'
import { API_URL } from '@/utils'
import { BannersResponse, SecondaryBannerResponse } from '@/types'

export const getBanners = async (): Promise<BannersResponse[]> => {

    const url = `${API_URL}/main-banners`

    try {
        const { data } = await axios.get<BannersResponse[]>(url)

        return data

    } catch (error) {
    
        return []
    }
}

export const getSecondaryBannerById = async (id: string): Promise<SecondaryBannerResponse | null> => {
    
        const url = `${API_URL}/secondary-banners/${id}`
    
        try {
            const { data } = await axios.get<SecondaryBannerResponse>(url)
    
            return data
    
        } catch (error) {
        
            return null
        }
}