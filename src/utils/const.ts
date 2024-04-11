import { Settings } from 'react-slick'
import { Address, Breakpoints, FooterItemsProps, ItemsProps, ProductProps, Translations } from '@/types'

export const API_URL = import.meta.env.VITE_API_URL

export const MAIN_SLIDER_SETTINGS: Settings = {
    infinite: true,
    dots: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    lazyLoad: 'ondemand',
    autoplay: true,
    pauseOnHover: true
}

export const SHELF_SLIDER_SETTINGS: Settings = {
    className: 'variable-width',
    infinite: true,
    dots: false,
    slidesToScroll: 5,
    slidesToShow: 5,
    responsive: [
        {
            breakpoint: 1024,
            settings: {
                arrows: false,
                dots: true,
                slidesToShow: 3,
                slidesToScroll: 3,
            }
        },
        {
            breakpoint: 480,
            settings: {
                arrows: false,
                dots: true,
                slidesToShow: 2,
                slidesToScroll: 2,
            }
        }
    ]
}

export const BREAKPOINTS: Breakpoints = {
    md: 768,
    lg: 1024
}

export const options = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

export const HIDDEN_FILTERS = [
'id', 'name', 'image', 'listPrice', 
'reference', 'categoryPath', 'sellingPrice', 'productId',
'status', 'stock', 'description']

export const SORT_OPTIONS = [
    {
        id: 'default',
        value: 'Default'
    },
    {
        id: 'name',
        value: 'Nombre'
    },
    {
        id: 'highest-price',
        value: 'Precio más alto'
    },
    {
        id: 'lowest-price',
        value: 'Precio más bajo'
    },
    {
        id: 'highest-discount',
        value: 'Mayor descuento'
    }
]

export const validHash = ['#profile', '#shipping', '#payment']

export const translations: Translations = {
    brand: 'Marca',
    category: 'Categoría',
    subcategory: 'Subcategoría',
    price: 'Precio',
    size: 'Talla',
    color: 'Color'
}

/** Checkout Steps Forms */
export const ADRESS_TYPES = [
    'Calle',
    'Avenida',
    'Carrera',
    'Diagonal'
]

const validEmail = /^\w+([.-_+]?\w+)*@\w+([.-]?\w+)*(\.\w{2,10})+$/

export const PROFILE_FORM_VALIDATIONS = {
    email: [(value: string) => validEmail.test(value), 'Ingrese un correo válido'],
    name: [(value: string) => value.length >= 2, 'El nombre es obligatorio'],
    lastName: [(value: string) => value.length >= 2, 'El apellido es obligatorio'],
    document: [(value: string) => value.length >= 6, 'La cédula debe de tener mínimo 6 números'],
    phone: [(value: string) => value.length >= 8, 'El teléfono debe de tener mínimo 8 números'],
    terms: [(value: boolean) => value, 'Debes aceptar los términos y condiciones']
}

export const SHIPPING_FORM_DATA: Address = {
    state: '',
    city: '',
    neighborhood: '',
    addressType: '',
    street: '',
    addressNumber: '',
    apartment: '',
    reference: ''
}

export const SHIPPING_FORM_VALIDATIONS = {
    state: [(value: string) => value.length > 0, 'El departamento es obligatorio'],
    city: [(value: string) => value.length > 0, 'La ciudad o municipio es obligatorio'],
    neighborhood: [(value: string) => value.length > 0, 'El barrio es obligatorio'],
    addressType: [(value: string) => value.length > 0, 'Tipo de dirección es obligatorio'],
    street: [(value: string) => value.length > 0, 'Este campo es obligatorio'],
    addressNumber: [(value: string) => value.length > 0, 'El número de dirección es obligatorio'],
    reference: [(value: string) => value.length > 0, 'La referencia es obligatoria']
}

export const INITIAL_ORDER_FORM = {
    orderFormId: '',
    clientProfileData: {
        email: '',
        name: '',
        lastName: '',
        document: '',
        phone: '',
        terms: false
    },
    shippingData: {
        address: {
            addressType: '',
            street: '',
            addressNumber: '',
            apartment: '',
            reference: '',
            neighborhood: '',
            city: '',
            state: ''
        },
        logisticsInfo: {
            selectedDeliveryChannel: '',
            shippingEstimate: 0,
            price: 0
        }
    },
    paymentData: {
        paymentSystem: '',
        installments: 1
    },
    items: [],
    loggedIn: false,
    total: 0,
    completeSteps: 0
}

/** Temporal */
export const products: ProductProps[] = []

export const footerItems: FooterItemsProps[] = [
    {
        title: 'Camisetas',
        items: [
            {
                name: 'Premier League',
                link: '/'
            },
            {
                name: 'La Liga',
                link: '/'
            },
            {
                name: 'Bundesliga',
                link: '/'
            },
            {
                name: 'Serie A',
                link: '/'
            }
        ]
    },
    {
        title: 'Ayuda',
        items: [
            {
                name: 'Preguntas frecuentes',
                link: '/'
            },
            {
                name: 'Términos y condiciones',
                link: '/'
            },
            {
                name: 'Política de privacidad',
                link: '/'
            }
        ]
    },
    {
        title: 'Contáctanos',
        items: [
            {
                name: 'help@soccerstore.com',
                link: '/'
            },
            {
                name: '+57 3004394704',
                link: '/'
            }
        ]
    },
    {
        title: 'Síguenos en',
        items: [
            {
                name: 'Facebook',
                link: '/'
            },
            {
                name: 'Instagram',
                link: '/'
            },
            {
                name: 'YouTube',
                link: '/'
            },
            {
                name: 'Twitter',
                link: '/'
            }
        ]
    }
]

export const teams: ItemsProps[] = [
    {
        id: 2,
        name: 'Real Madrid',
        link: 'https://media.api-sports.io/football/teams/541.png'
    },
    {
        id: 7,
        name: 'Barcelona',
        link: 'https://media.api-sports.io/football/teams/529.png'
    },
    {
        id: 8,
        name: 'Liverpool',
        link: 'https://media.api-sports.io/football/teams/40.png'
    },
    {
        id: 5,
        name: 'Manchester City',
        link: 'https://media.api-sports.io/football/teams/50.png'
    },
    {
        id: 4,
        name: 'Chelsea',
        link: 'https://media.api-sports.io/football/teams/49.png'
    },
    {
        id: 1,
        name: 'Bayern Munich',
        link: 'https://media.api-sports.io/football/teams/157.png'
    },
    {
        id: 6,
        name: 'Borussia Dortmund',
        link: 'https://media.api-sports.io/football/teams/165.png'
    },
    {
        id: 3,
        name: 'Paris Saint-Germain',
        link: 'https://media.api-sports.io/football/teams/85.png'
    },
    {
        id: 9,
        name: 'Ajax',
        link: 'https://media.api-sports.io/football/teams/194.png'
    }
]
