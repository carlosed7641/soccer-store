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
  