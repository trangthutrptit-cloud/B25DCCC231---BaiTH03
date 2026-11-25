import { useEffect, useState } from 'react'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import {
  fetchProducts,
  selectProducts,
  selectProductsError,
  selectProductsStatus,
} from '../features/products/productsSlice'
import ProductCard from '../components/ProductCard'

export default function HomePage() {
  const dispatch = useAppDispatch()
  const products = useAppSelector(selectProducts)
  const status = useAppSelector(selectProductsStatus)
  const error = useAppSelector(selectProductsError)
  const [keyword, setKeyword] = useState('')

  useEffect(() => {
    if (status === 'idle') dispatch(fetchProducts())
  }, [status, dispatch])

  const filtered = products.filter((p) =>
    p.title.toLowerCase().includes(keyword.trim().toLowerCase()),
  )

  return (
    <section>
      <input
        className="search"
        type="search"
        placeholder="Tìm sản phẩm theo tên..."
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />
      {status === 'loading' && <p>Đang tải sản phẩm...</p>}
      {status === 'failed' && (
        <p className="error">
          {error} <button onClick={() => dispatch(fetchProducts())}>Thử lại</button>
        </p>
      )}
      {status === 'succeeded' && filtered.length === 0 && <p>Không tìm thấy sản phẩm nào.</p>}
      <div className="grid">
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  )
}
