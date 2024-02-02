import { useCartStore } from '../store'
import { Layout } from '../layout'
import {  CartContainer, StepsContainer, SummaryContainer } from '../components'
import { useLocation, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { validHash } from '../utils'

export const CheckoutPage = () => {

  const { items } = useCartStore()
  const { hash } = useLocation()
  const navigate = useNavigate()
  const [hashState, setHashState] = useState('')
  

  useEffect(() => {

    setHashState('')

    const isValidHash = validHash.includes(hash)

    if (hash === '#cart') return 

    if (!hash.length) return navigate('#cart')

    if (!isValidHash || !items.length) return navigate(-1)

    setHashState(hash)

  }, [hash, navigate, items])

  return (
    <Layout>
      <section className="max-w-7xl m-auto flex flex-col lg:flex-row w-full gap-5 my-8 min-h-[100vh] px-3">
          <div className={`flex flex-col gap-5 w-full lg:w-2/3 items-center justify-start rounded-lg ${!items.length ? 'bg-[color:var(--bg-color-secondary)] h-fit min-h-[400px] shadow-md justify-center' : ''}`.trim()}>
            {
              hashState.length > 0  ? <StepsContainer /> : <CartContainer />
            }
          </div>
         <SummaryContainer />
      </section>
    </Layout>
  )
}
