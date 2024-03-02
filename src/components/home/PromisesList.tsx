import { PromiseItem } from './promises/PromiseItem'
import { promises } from '../../utils'

export const PromisesList = () => {
  return (
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4 bg-[color:var(--secondary-color)] p-4">
        {
          promises.map((props, idx) => (
            <PromiseItem {...props} idx={idx} key={idx} />
          ))
        }
    </ul>
  )
}
