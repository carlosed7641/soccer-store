export const getDiscountPercentage = (price: number, priceWithDiscount: number) => Math.round(((price - priceWithDiscount) / price) * 100)
