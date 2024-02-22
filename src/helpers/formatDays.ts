export const formatDays = (shippingEstimate: number) => {

    const days = shippingEstimate === 0 ? 'Hoy' : shippingEstimate === 1 ? 'Mañana' : `En ${shippingEstimate - 1} a ${shippingEstimate} días`

    return { days }

}