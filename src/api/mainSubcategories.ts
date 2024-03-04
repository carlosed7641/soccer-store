import axios from 'axios'
import { CategoriesResponse, Category } from '../types'

export const getMainSubCategories = async (): Promise<Category[]> => {

    try {
        const { data } = await axios.get<CategoriesResponse>('/categories.json')
        return data.mainSubcategories 

    } catch (error) {
        return []
    }
}