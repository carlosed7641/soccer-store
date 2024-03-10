import { useEffect } from 'react'
import { useCartStore } from '@/store'

export const CartLocalStorage = () => {

    const { items, loadCart, setLoadingCart } = useCartStore()

    useEffect(() => {
        
        const cart = localStorage.getItem('cart')

        if (cart) {

            const parsedCart = JSON.parse(cart)

            loadCart(parsedCart)

        } else setLoadingCart(false)

    }, []) // eslint-disable-line react-hooks/exhaustive-deps

    useEffect(() => {

        if (!items.length) return localStorage.removeItem('cart')

        localStorage.setItem('cart', JSON.stringify(items))

        setLoadingCart(false)

    }, [items, setLoadingCart])

    return null

}
