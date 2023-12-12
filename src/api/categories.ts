import axios from 'axios'
import { CategoriesResponse, Category } from '../types'

export const getCategories = async (): Promise<Category[]> => {

    try {
        const { data } = await axios.get<CategoriesResponse>('/categories.json')
        return data.categories

    } catch (error) {
        return []
    }
}