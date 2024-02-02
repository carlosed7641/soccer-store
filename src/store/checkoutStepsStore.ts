import { create } from 'zustand'

interface CheckoutStepsState {
    step: number
    setStep: (step: number) => void
}

export const useCheckoutStepsStore = create<CheckoutStepsState>(set => ({
    step: 1,
    setStep: step => set({ step })
}))