import { Settings } from 'react-slick'
import { ProductProps } from '../types'

export const SLIDER_SETTINGS: Settings = {
    infinite: true,
    dots: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    lazyLoad: 'ondemand',
    autoplay: true,
    pauseOnHover: true
}

export const SHELF_SLIDER_SETTINGS: Settings = {
    className: "variable-width",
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

export const BREAKPOINT_MD = 767
export const BREAKPOINT_LG = 1023

/** Temporal */
export const products: ProductProps[] = [
    {
        id: 1,
        image: 'https://picsum.photos/id/456/500/500',
        name: 'Camiseta Bayern Munich',
        price: 65_000,
        discount: 20_000
    },
    {
        id: 2,
        image: 'https://picsum.photos/id/404/500/500',
        name: 'Camiseta Real Madrid',
        price: 85_000,
        discount: 5_000
    },
    {
        id: 3,
        image: 'https://picsum.photos/id/341/500/500',
        name: 'Camiseta Paris Saint Germain',
        price: 70_000,
        discount: 15_000
    },
    {
        id: 4,
        image: 'https://picsum.photos/id/501/500/500',
        name: 'Camiseta Chelsea',
        price: 60_000
    },
    {
        id: 5,
        image: 'https://picsum.photos/id/420/500/500',
        name: 'Camiseta Juventus',
        price: 55_000,
        discount: 10_000
    },
    {
        id: 6,
        image: 'https://picsum.photos/id/411/500/500',
        name: 'Camiseta Borussia Dortmund',
        price: 105_000,
        discount: 5_500
    },
    {
        id: 7,
        image: 'https://picsum.photos/id/380/500/500',
        name: 'Camiseta Barcelona',
        price: 80_000
    },
    {
        id: 8,
        image: 'https://picsum.photos/id/447/500/500',
        name: 'Camiseta Ajax',
        price: 75_000,
        discount: 10_000
    }
]

export const footerItems = [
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
