import { Settings } from 'react-slick'
import { Address, Breakpoints, FooterItemsProps, ItemsProps, ProductProps, Translations } from '../types'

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

export const HIDDEN_FILTERS = ['id', 'name', 'image', 'listPrice', 'reference', 'categoryPath', 'sellingPrice']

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
    }
]

export const validHash = ['#cart', '#profile', '#shipping', '#payment']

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

// export const PROFILE_FORM_DATA: ClientProfileData = {
//     email: '',
//     name: '',
//     lastName: '',
//     document: '',
//     phone: '',
//     terms: false
// }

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
export const products: ProductProps[] = [
    {
        id: 1,
        image: 'https://picsum.photos/id/456/1200/1200',
        name: 'Camiseta Bayern Munich',
        brand: 'Adidas',
        reference: 'ABC123',
        category: 'Camisetas',
        subcategory: 'Bundesliga',
        sellingPrice: 45_000,
        listPrice: 90_000
    },
    {
        id: 2,
        image: 'https://picsum.photos/id/404/1200/1200',
        name: 'Camiseta Real Madrid',
        brand: 'Adidas',
        reference: 'ABC124',
        category: 'Camisetas',
        subcategory: 'La Liga',
        sellingPrice: 85_000,
        listPrice: 90_000
    },
    {
        id: 3,
        image: 'https://picsum.photos/id/341/1200/1200',
        name: 'Camiseta Paris Saint Germain',
        brand: 'Nike',
        reference: 'ABC125',
        category: 'Camisetas',
        subcategory: 'Ligue 1',
        sellingPrice: 70_000,
        listPrice: 85_000
    },
    {
        id: 4,
        image: 'https://picsum.photos/id/501/1200/1200',
        name: 'Camiseta Chelsea',
        brand: 'Nike',
        reference: 'ABC126',
        category: 'Camisetas',
        subcategory: 'Premier League',
        sellingPrice: 60_000,
        listPrice: 60_000
    },
    {
        id: 5,
        image: 'https://picsum.photos/id/420/1200/1200',
        name: 'Camiseta Manchester City',
        brand: 'Puma',
        reference: 'ABC127',
        category: 'Camisetas',
        subcategory: 'Premier League',
        sellingPrice: 55_000,
        listPrice: 65_000
    },
    {
        id: 6,
        image: 'https://picsum.photos/id/411/1200/1200',
        name: 'Camiseta Borussia Dortmund',
        brand: 'Puma',
        reference: 'ABC128',
        category: 'Camisetas',
        subcategory: 'Bundesliga',
        sellingPrice: 105_000,
        listPrice: 110_000
    },
    {
        id: 7,
        image: 'https://picsum.photos/id/380/1200/1200',
        name: 'Camiseta Barcelona',
        brand: 'Nike',
        reference: 'ABC129',
        category: 'Camisetas',
        subcategory: 'La Liga',
        sellingPrice: 80_000,
        listPrice: 80_000
    },
    {
        id: 8,
        image: 'https://picsum.photos/id/447/1200/1200',
        name: 'Camiseta Liverpool',
        brand: 'Nike',
        reference: 'ABC130',
        category: 'Camisetas',
        subcategory: 'Premier League',
        sellingPrice: 75_000,
        listPrice: 85_000
    },
    {
        id: 9,
        image: 'https://picsum.photos/id/455/1200/1200',
        name: 'Camiseta Ajax',
        brand: 'Adidas',
        reference: 'ABC131',
        category: 'Camisetas',
        subcategory: 'Otras ligas',
        sellingPrice: 55_000,
        listPrice: 70_000
    },
    {
        id: 10,
        image: 'https://picsum.photos/id/458/1200/1200',
        name: 'Camiseta Atlético de Madrid',
        brand: 'Nike',
        reference: 'ABC132',
        category: 'Camisetas',
        subcategory: 'La Liga',
        sellingPrice: 65_000,
        listPrice: 85_000
    }
]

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
