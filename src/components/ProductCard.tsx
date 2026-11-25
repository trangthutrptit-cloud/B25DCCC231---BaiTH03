import { Link } from 'react-router-dom'
import { useAppDispatch } from '../app/hooks'
import { addToCart } from '../features/cart/cartSlice'
import type { Product } from '../types'

export default function ProductCard({ product }: { product: Product }) {
  const dispatch = useAppDispatch()

  return (
    <div className="card">
      <Link to={`/products/${product.id}`} className="card-img">
        <img src={product.image} alt={product.title} />
      </Link>
      <h3 className="card-title">{product.title}</h3>
      <p className="muted">{product.category}</p>
      <p className="price">${product.price.toFixed(2)}</p>
      <button className="primary" onClick={() => dispatch(addToCart(product))}>
        Thêm vào giỏ
      </button>
    </div>
  )
}
