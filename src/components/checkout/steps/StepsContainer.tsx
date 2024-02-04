import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useCheckoutStepsStore } from '../../../store'
import { Profile, Shipping, Payment } from './index'

export const StepsContainer = () => {

  const navigate = useNavigate()
  const { hash } = useLocation()
  const { step } = useCheckoutStepsStore()

  //TODO: https://www.datos.gov.co/resource/xdk5-pm3f.json

  useEffect(() => {

    switch (step) {
      case 1:
        if (hash === '#profile') return
        navigate('#profile')
        break
      case 2:
        if (hash === '#shipping') return
        navigate('#shipping')
        break
      case 3:
        if (hash === '#payment') return
        navigate('#payment')
        break
    }

  }, [step, hash, navigate])

  return (
    <div className="h-full flex flex-col gap-5 w-full">
      <Profile />
      <Shipping />
      <Payment />
    </div>
  )
}
