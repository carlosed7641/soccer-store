export const validatePriceRange = (priceRange: string) => {

    const decodedPrice = decodeURIComponent(priceRange)

    if (decodedPrice.includes(',')) {

        const [min, max] = decodedPrice.split(',')

        if (Number(min) <= 0 || Number(max) <= 0) return false
        
        if (Number.isNaN(Number(min)) || Number.isNaN(Number(max))) return false

        return true

    } else return false

}