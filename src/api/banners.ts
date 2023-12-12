import axios from 'axios'
import { Banner, BannersResponse } from '../types'

export const getBanners = async (): Promise<Banner[]> => {

    try {
        const { data } = await axios.get<BannersResponse>('/banners.json')
        return data.banners

    } catch (error) {
        console.error('Error: ', error)
        return []
    }
}