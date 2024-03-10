import { Profile, Shipping, Payment } from '@/components'

export const StepsContainer = () => {

  return (
    <div className="h-full flex flex-col gap-5 w-full">
      <Profile />
      <Shipping />
      <Payment />
    </div>
  )
}
