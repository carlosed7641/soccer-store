import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useCheckoutStepsStore, useOrderFormStore } from '../../../store'
import { Profile, Shipping, Payment } from './index'
import { validHash } from '../../../utils'

export const StepsContainer = () => {

  const { setStep } = useCheckoutStepsStore()
  const { hash } = useLocation()
  const navigate = useNavigate()
  const { completeSteps } = useOrderFormStore().orderForm

  useEffect(() => {

    if (!validHash.includes(hash)) return setStep(0)

    switch (hash) {
      
      //TODO: Validate when no items in cart
      case '#profile':
        setStep(1)
        break
      case '#shipping':
        if (completeSteps < 1) return navigate(-1) 
        setStep(2)
        break
      case '#payment':
        if (completeSteps < 2) return navigate(-1)
        setStep(3)
        break
    }

  }, [hash]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="h-full flex flex-col gap-5 w-full">
      <Profile />
      <Shipping />
      <Payment />
    </div>
  )
}
