export interface Category {
    id: number
    name: string
}

export interface CategoriesResponse {
    categories: Category[]
}

export interface ListProps {
    name: string
    classes: {
        listItem: string
        link: string
        linkText: string
    }
}

export interface UseFetchDataProps<T> {
    fetchDataFunction: () => Promise<T>
}