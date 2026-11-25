import { Link, useNavigate } from 'react-router-dom'
import { useAppSelector } from '../app/hooks'
import { selectTotalQuantity } from '../features/cart/cartSlice'
import { useAuth } from '../contexts/AuthContext'
import { useTheme } from '../contexts/ThemeContext'

export default function Header() {
  const totalQuantity = useAppSelector(selectTotalQuantity)
  const { user, logout } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <header className="header">
      <Link to="/" className="logo">🛍️ ShopMini</Link>
      <nav className="header-actions">
        <Link to="/cart" className="cart-link">🛒 Giỏ hàng ({totalQuantity})</Link>
        {user ? (
          <>
            <span>Xin chào, <strong>{user.username}</strong></span>
            <button onClick={handleLogout}>Đăng xuất</button>
          </>
        ) : (
          <Link to="/login">Đăng nhập</Link>
        )}
        <button onClick={toggleTheme} aria-label="Đổi theme">
          {theme === 'light' ? '🌙 Tối' : '☀️ Sáng'}
        </button>
      </nav>
    </header>
  )
}
