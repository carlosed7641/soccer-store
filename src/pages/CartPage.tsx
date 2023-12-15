import { Layout } from '../layout'
import { CartItem, EmptyCart, Summary, EmptySummary } from '../components/cart'
import { useCartStore } from '../store/cartStore'

export const CartPage = () => {

  const { items } = useCartStore()

  return (
    <Layout>
      <section className="max-w-7xl m-auto flex w-full gap-5 my-8 p-3">
        <div className={`flex flex-col gap-5 w-full lg:w-2/3 items-center justify-center rounded-lg  ${!items.length && 'bg-[color:var(--bg-color-secondary)] min-h-[400px] shadow-md'}`}>
          {
            items.length > 0
              ? items.map(item => <CartItem {...item} key={item.product.id} />)
              : <EmptyCart />
          }
        </div>
        <div className="bg-[color:var(--bg-color-secondary)] hidden lg:flex flex-col w-1/3 rounded-lg h-fit p-4 gap-4 shadow-md sticky top-[130px]">
          <span>Resumen de compra</span>
          <hr />
          {
            items.length > 0
              ? <Summary items={items} />
              : <EmptySummary /> 
          }
        </div>
      </section>
    </Layout>
  )
}
