import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import './Layout.css'

/**
 * Main layout with nav - shows Products, Cart, Orders, Logout when logged in.
 */
export default function Layout({ children }) {
  const { isLoggedIn, userEmail, logout } = useAuth()
  const { cartItems } = useCart()
  const navigate = useNavigate()
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="layout">
      <nav className="nav">
        <Link to="/products" className="nav-logo">
          Mini Shop
        </Link>
        {isLoggedIn && (
          <div className="nav-links">
            <Link to="/products">Products</Link>
            <Link to="/cart" className="nav-cart">
              Cart {cartCount > 0 && <span className="badge">{cartCount}</span>}
            </Link>
            <Link to="/orders">Orders</Link>
            <span className="nav-user">{userEmail}</span>
            <button type="button" className="btn-logout" onClick={handleLogout}>
              Log out
            </button>
          </div>
        )}
      </nav>
      <main className="main">{children}</main>
    </div>
  )
}
