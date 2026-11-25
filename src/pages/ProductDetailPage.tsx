import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import { addToCart } from '../features/cart/cartSlice'
import {
  fetchProducts,
  selectProductById,
  selectProductsStatus,
} from '../features/products/productsSlice'

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>()
  const productId = Number(id)
  const dispatch = useAppDispatch()
  const status = useAppSelector(selectProductsStatus)
  const product = useAppSelector((state) => selectProductById(state, productId))

  useEffect(() => {
    if (status === 'idle') dispatch(fetchProducts())
  }, [status, dispatch])

  if (status === 'idle' || status === 'loading') return <p>Đang tải...</p>
  if (status === 'failed') return <p className="error">Không tải được dữ liệu sản phẩm.</p>
  if (!product) {
    return (
      <div>
        <p>Không tìm thấy sản phẩm.</p>
        <Link to="/">← Về trang chủ</Link>
      </div>
    )
  }

  return (
    <div className="detail">
      <img src={product.image} alt={product.title} />
      <div>
        <Link to="/">← Quay lại</Link>
        <h1>{product.title}</h1>
        <p className="muted">{product.category}</p>
        <p className="price">${product.price.toFixed(2)}</p>
        <p>{product.description}</p>
        <button className="primary" onClick={() => dispatch(addToCart(product))}>
          Thêm vào giỏ
        </button>
      </div>
    </div>
  )
}
