import axios from 'axios'
import { Category } from '@/types'

export const getMainSubCategories = async (): Promise<Category[]> => {

    try {
        const { data } = await axios.get<Category[]>('/categories.json')

        return data 

    } catch (error) {
        return []
    }
}