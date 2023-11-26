import { useEffect, useState } from 'react'
import { UseFetchDataProps } from '../types'

export const useFetchData = <T>({ fetchDataFunction }: UseFetchDataProps<T>) => {
    const [data, setData] = useState<T | undefined>()
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchData = async () => {
            try {
                const result = await fetchDataFunction()
                setData(result)
            } catch (error) {
                console.error('Error: ', error)
            } finally {
                setLoading(false)
            }
        }

        fetchData()
    }, [fetchDataFunction])

    return { data, loading }
}