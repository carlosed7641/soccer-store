import React from 'react'


interface Category {
    _id: number
    name: string
}
interface Subcategory {
    id: number
    name: string
    category: Category
}

interface FeaturedBrandsResponse {
    name: string
    image: string
    productId: string
}

interface PaymentMethodsResponse {
    id: string
    name: string
    description?: string
    accountNumber?: string
}

interface BannersResponse {
    title: string
    link: {
        url: string
        target: string
    },
    src: {
        desktop: string
        mobile: string
    }
}

interface SecondaryBannerResponse {
    title: string
    bannerId: string
    src: {
        desktop: string
        mobile: string
    }
}

interface MenuListProps {
    name: string
    category: string
    classes: {
        listItem: string
        link: string
        linkText: string
    }
}

interface UseFetchDataProps<T> {
    fetchDataFunction: () => Promise<T>
}

interface PropsHamburguerMenu {
    isMenuOpen: boolean
    setIsMenuOpen: (value: boolean) => void
}

interface PromiseItemProps {
    title: string
    subtitle: string
    idx?: number
    icon: React.ReactNode
}

interface CategoryResponse {
    _id: string
    name: string
}

interface SubcategoryResponse {
    _id: string
    name: string
    category: CategoryResponse
}

interface ProductResponse {
    total: number
    products: ProductProps[]
}

interface ProductProps {
    id: number
    image: string
    name: string
    brand: string
    reference: string
    subcategory: SubcategoryResponse
    sellingPrice: number
    listPrice: number
    status: boolean
    stock: number
    description?: string
    productId: string
}

interface DiscountTagProps {
    price: number
    priceWithDiscount: number
    fontSize?: string
}

interface FooterItems {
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
    setFilters: (value: string, title: string) => void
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

interface Department {
    departamento: string
}

interface City {
    municipio: string
}

interface ClientProfileData {
    email: string
    name: string
    lastName: string
    document: string
    phone: string
    terms: boolean
}

interface ClientProfileValidData {
    emailValid: string
    nameValid: string
    lastNameValid: string
    documentValid: string
    phoneValid: string
    termsValid: string
}


interface Address {
    addressType: string
    street: string
    addressNumber: string
    apartment?: string
    reference: string
    neighborhood: string
    city: string
    state: string
}

interface AddressValid {
    addressTypeValid: string
    streetValid: string
    addressNumberValid: string
    apartmentValid?: string
    referenceValid: string
    neighborhoodValid: string
    cityValid: string
    stateValid: string
}

interface LogisticsInfo {
    selectedDeliveryChannel: string
    shippingEstimate: number
    price: number
}


interface ShippingData {
    address: Address
    logisticsInfo: LogisticsInfo
}

interface PaymentData {
    paymentSystem: string
    installments: number
}

interface OrderForm {
    orderFormId: string,
    clientProfileData: ClientProfileData,
    shippingData: ShippingData
    paymentData: PaymentData,
    items: Cart[]
    loggedIn: boolean
    total: number
    completeSteps: number
}

interface FormValidations {
    [key: string]: [(value: string | boolean) => boolean, string]
}

interface FormDataValues {
    [key: string]: string | boolean
}

interface CollectionResponse {
    title: string
    status: boolean
    collectionId: string
    products: ProductProps[]
    id: string
}