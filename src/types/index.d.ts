import React from 'react'

interface Category {
    id: number
    name: string
}

interface CategoriesResponse {
    mainSubcategories: Category[]
}

interface SourceImages {
    desktop: string
    mobile: string
}

interface Banner {
    id: number
    alt: string
    url: string
    target?: string
    src: SourceImages
}

interface BannersResponse {
    banners: Banner[]
}

interface ListProps {
    name: string
    classes: {
        listItem: string
        link: string
        linkText: string
    }
}

interface UseFetchDataProps<T> {
    fetchDataFunction: () => Promise<T>
}

interface SliderSettings {
    infinite: boolean
    dots: boolean
    slidesToShow: number
    slidesToScroll: number
    lazyLoad: boolean
    autoplay: boolean
    autoplaySpeed: number
}

interface PromiseItemProps {
    title: string
    subtitle: string
    idx?: number
    icon: React.ReactNode
}

interface ProductProps {
    id: number
    image: string
    name: string
    brand: string
    reference: string
    category: string
    subcategory: string
    sellingPrice: number
    listPrice: number
}

interface DiscountTagProps {
   price: number
   priceWithDiscount: number
   fontSize?: string
}

interface ItemsProps  {
    id: number
    name: string
    link: string
}
interface FooterItems  {
    name: string
    link: string
}

interface FooterItemsProps {
    title: string
    items: FooterItems[]
}

interface Breakpoints {
    md: number
    lg: number
}

interface Cart {
    product: ProductProps
    quantity: number
}

interface PropsCartSummary {
    items: Cart[]
}


interface FiltersState {
    filters: Filters
    activeFilter: string
    showFilters: boolean
    setActiveFilter: (activeFilter: string) => void
    setShowFilters: (showFilters: boolean) => void
    clearFilters: () => void
    setFilters: (value: string , title: string) => void
}

interface Filters {
    [key: string]: string[]
}
interface FilterValuesProps {
    filter: string
    isMobile?: boolean
}

interface Translations {
    [key: string]: string
}