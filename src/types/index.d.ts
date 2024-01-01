import React from 'react'

export interface Category {
    id: number
    name: string
}

export interface CategoriesResponse {
    categories: Category[]
}

interface SourceImages {
    desktop: string
    mobile: string
}

export interface Banner {
    id: number
    alt: string
    url: string
    target?: string
    src: SourceImages
}

export interface BannersResponse {
    banners: Banner[]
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

export interface SliderSettings {
    infinite: boolean
    dots: boolean
    slidesToShow: number
    slidesToScroll: number
    lazyLoad: boolean
    autoplay: boolean
    autoplaySpeed: number
}

export interface PromiseItemProps {
    title: string
    subtitle: string
    idx?: number
    icon: React.ReactNode
}

export interface ProductProps {
    id: number
    image: string
    name: string
    brand: string
    reference: string
    categoryPath: string[]
    category: string
    subcategory: string
    sellingPrice: number
    listPrice: number
}

export interface DiscountTagProps {
   price: number
   priceWithDiscount: number
   fontSize?: string
}

export interface ItemsProps  {
    id: number
    name: string
    link: string
}
interface FooterItems  {
    name: string
    link: string
}

export interface FooterItemsProps {
    title: string
    items: FooterItems[]
}

export interface Breakpoints {
    md: number
    lg: number
}

export interface Cart {
    product: ProductProps
    quantity: number
}

export interface PropsCartSummary {
    items: Cart[]
}

export interface SearchResultProps {
    products: ProductProps[]
}

export interface FilterProps {
    title: string
    products: ProductProps[]
}

export interface FiltersState {
    filters: Filters
    setFilters: (value: string , title: string) => void
}

export interface Filters {
    [key: string]: string[]
}