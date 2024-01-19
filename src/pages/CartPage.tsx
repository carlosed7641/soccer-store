import { Layout } from '../layout'
import { CartItem, EmptyCart, Summary, EmptySummary } from '../components/cart'
import { useCartStore } from '../store/cartStore'
import { Link, useLocation } from 'react-router-dom'

export const CartPage = () => {

  const { items } = useCartStore()
  const { hash } = useLocation()


  return (
    <Layout>
      <section className="max-w-7xl m-auto flex flex-col lg:flex-row w-full gap-5 my-8 min-h-[100vh] px-3">

        {
        !hash.length ?
        <>
          <div className={`flex flex-col gap-5 w-full lg:w-2/3 items-center justify-start rounded-lg ${!items.length ? 'bg-[color:var(--bg-color-secondary)] h-fit min-h-[400px] shadow-md justify-center' : ''}`.trim()}>
            {
              items.length > 0
                ? items.map(item => <CartItem {...item} key={item.product.id} />)
                : <EmptyCart />
            }
          </div>
          <div className="bg-[color:var(--bg-color-secondary)] flex flex-col w-full lg:w-1/3
         rounded-lg h-fit p-4 gap-4 shadow-md mt-auto lg:m-0 sticky left-0 bottom-0 z-[998] lg:top-[130px]">
            <span>Resumen de compra</span>
            <hr />
            {
              items.length > 0
                ? <Summary items={items} />
                : <EmptySummary />
            }
          </div>
        </>
        :
          hash === '#profile' ? 
          
          <div>
            <Link to="#shipping">Profile</Link>
          </div>
          : hash === '#shipping' ?
          <div>
            <Link to="#payment">Payment</Link>
          </div>
          : hash === '#payment' ? 
         <div>
            <Link to="/order-placed">Payment</Link>
          </div>  
          :
          <>
          <div className={`flex flex-col gap-5 w-full lg:w-2/3 items-center justify-start rounded-lg ${!items.length ? 'bg-[color:var(--bg-color-secondary)] h-fit min-h-[400px] shadow-md justify-center' : ''}`.trim()}>
            {
              items.length > 0
                ? items.map(item => <CartItem {...item} key={item.product.id} />)
                : <EmptyCart />
            }
          </div>
          <div className="bg-[color:var(--bg-color-secondary)] flex flex-col w-full lg:w-1/3
         rounded-lg h-fit p-4 gap-4 shadow-md mt-auto lg:m-0 sticky left-0 bottom-0 z-[998] lg:top-[130px]">
            <span>Resumen de compra</span>
            <hr />
            {
              items.length > 0
                ? <Summary items={items} />
                : <EmptySummary />
            }
          </div>
        </>
             
      }
      </section>
    </Layout>
  )
}
