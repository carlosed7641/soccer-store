import { useEffect } from 'react'
import { useCartStore } from '../../store'

export const CartLocalStorage = () => {

    const { items, loadCart } = useCartStore()

    useEffect(() => {

        const cart = localStorage.getItem('cart')

        if (cart) {

            const parsedCart = JSON.parse(cart)

            loadCart(parsedCart)

        }

    }, []) // eslint-disable-line react-hooks/exhaustive-deps

    useEffect(() => {

        if (!items.length) return localStorage.removeItem('cart')

        localStorage.setItem('cart', JSON.stringify(items))

    }, [items])

    return null

}
