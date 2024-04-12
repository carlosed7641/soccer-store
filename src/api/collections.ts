import axios from 'axios'
import { API_URL } from '@/utils'
import { CollectionResponse } from '@/types'

export const getCollectionById = async (id: string): Promise<CollectionResponse[]>  => {

    const url = `${API_URL}/collections/${id}`

    try {

        const { data } = await axios.get<CollectionResponse[]>(url)

        return data

    } catch (error) {
        return []
    }

}