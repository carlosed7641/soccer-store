export const ProductImage = ({src, alt}: {src: string, alt: string}) => {
  return (
    <div className="w-full lg:w-1/2">
        <img src={src} alt={alt} />
    </div>
  )
}
