export const decodeParam = (value: string) => {

    const words = value.split('-')

    const capitalizedWords = words.map(word => word.charAt(0).toUpperCase() + word.slice(1))

    const convertedString = capitalizedWords.join(' ')

    return convertedString
}