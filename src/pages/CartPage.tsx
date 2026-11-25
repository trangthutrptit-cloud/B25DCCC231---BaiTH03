import { Link } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import {
  clearCart,
  removeFromCart,
  selectCartItems,
  selectTotalPrice,
  selectTotalQuantity,
  updateQuantity,
} from '../features/cart/cartSlice'

export default function CartPage() {
  const dispatch = useAppDispatch()
  const items = useAppSelector(selectCartItems)
  const totalQuantity = useAppSelector(selectTotalQuantity)
  const totalPrice = useAppSelector(selectTotalPrice)

  if (items.length === 0) {
    return (
      <div>
        <h1>Giỏ hàng</h1>
        <p>Giỏ hàng đang trống.</p>
        <Link to="/">Tiếp tục mua sắm</Link>
      </div>
    )
  }

  return (
    <div>
      <h1>Giỏ hàng</h1>
      {items.map((item) => (
        <div key={item.id} className="cart-row">
          <img src={item.image} alt={item.title} />
          <div className="cart-info">
            <strong>{item.title}</strong>
            <span>${item.price.toFixed(2)}</span>
          </div>
          <div className="qty">
            <button onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}>−</button>
            <span>{item.quantity}</span>
            <button onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}>+</button>
          </div>
          <span className="line-total">${(item.price * item.quantity).toFixed(2)}</span>
          <button onClick={() => dispatch(removeFromCart(item.id))}>Xoá</button>
        </div>
      ))}
      <div className="summary">
        <p>Tổng số lượng: <strong>{totalQuantity}</strong></p>
        <p>Tổng tiền: <strong>${totalPrice.toFixed(2)}</strong></p>
        <button onClick={() => dispatch(clearCart())}>Xoá giỏ hàng</button>{' '}
        <Link to="/checkout" className="btn-link primary">Thanh toán</Link>
      </div>
    </div>
  )
}
