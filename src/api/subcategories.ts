import axios from 'axios'
import { Subcategory } from '@/types'
import { API_URL } from '@/utils'

export const getSubcategories = async (): Promise<Subcategory[]> => {

    const url = `${API_URL}/subcategories`

    try {
        const { data } = await axios.get<Subcategory[]>(url)

        return data 

    } catch (error) {
        return []
    }
}