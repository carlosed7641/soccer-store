import axios from 'axios'
import { City, Department } from '../types'

export const getDepartments = async (): Promise<Department[]> => {
    try {

        const { data } = await axios.get('https://www.datos.gov.co/resource/95qx-tzs7.json?$select=distinct%20departamento')
        return data

    } catch (error) {
        return []
    }
}

export const getCities = async (department: string): Promise<City[]> => {
    try {

        const { data } = await axios.get(`https://www.datos.gov.co/resource/95qx-tzs7.json?departamento=${department}&$select=municipio`)
        return data

    } catch (error) {
        return []
    }
}