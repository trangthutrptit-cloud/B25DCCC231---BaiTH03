import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import {
  clearCart,
  selectCartItems,
  selectTotalPrice,
} from '../features/cart/cartSlice'
import { useAuth } from '../contexts/AuthContext'

export default function CheckoutPage() {
  const dispatch = useAppDispatch()
  const { user } = useAuth()
  const items = useAppSelector(selectCartItems)
  const totalPrice = useAppSelector(selectTotalPrice)
  const [ordered, setOrdered] = useState(false)

  const handleOrder = () => {
    dispatch(clearCart())
    setOrdered(true)
  }

  if (ordered) {
    return (
      <div>
        <h1>Đặt hàng thành công! 🎉</h1>
        <p>Cảm ơn {user?.username} đã mua hàng.</p>
        <Link to="/">Về trang chủ</Link>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div>
        <h1>Thanh toán</h1>
        <p>Giỏ hàng trống, không có gì để thanh toán.</p>
        <Link to="/">Tiếp tục mua sắm</Link>
      </div>
    )
  }

  return (
    <div>
      <h1>Thanh toán</h1>
      <ul>
        {items.map((i) => (
          <li key={i.id}>
            {i.title} × {i.quantity} — ${(i.price * i.quantity).toFixed(2)}
          </li>
        ))}
      </ul>
      <p>Tổng tiền: <strong>${totalPrice.toFixed(2)}</strong></p>
      <button className="primary" onClick={handleOrder}>Đặt hàng</button>
    </div>
  )
}
