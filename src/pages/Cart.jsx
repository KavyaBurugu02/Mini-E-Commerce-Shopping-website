import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useOrders } from '../context/OrdersContext'
import './Cart.css'

/**
 * Cart page - cart items, delivery address input, place order.
 * On place order: save as order, clear cart.
 */
export default function Cart() {
  const { cartItems, totalPrice, updateQuantity, removeFromCart, clearCart } =
    useCart()
  const { placeOrder } = useOrders()
  const [address, setAddress] = useState('')
  const navigate = useNavigate()

  const handlePlaceOrder = () => {
    if (cartItems.length === 0) return
    placeOrder(cartItems, totalPrice, address)
    clearCart()
    setAddress('')
    navigate('/orders', { replace: true })
  }

  if (cartItems.length === 0 && !address) {
    return (
      <div className="cart-page">
        <h1>Your cart</h1>
        <p className="cart-empty">Your cart is empty.</p>
        <button type="button" className="btn-secondary" onClick={() => navigate('/products')}>
          Browse products
        </button>
      </div>
    )
  }

  return (
    <div className="cart-page">
      <h1>Your cart</h1>
      <div className="cart-layout">
        <div className="cart-items">
          {cartItems.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} />
              <div className="cart-item-info">
                <h3>{item.name}</h3>
                <p>${item.price.toFixed(2)} each</p>
                <div className="cart-item-actions">
                  <div className="quantity-controls">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                  <button
                    type="button"
                    className="btn-remove"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
              <p className="cart-item-total">
                ${(item.price * item.quantity).toFixed(2)}
              </p>
            </div>
          ))}
        </div>
        <div className="cart-summary">
          <div className="address-section">
            <label htmlFor="address">Delivery address</label>
            <textarea
              id="address"
              placeholder="Enter your delivery address..."
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              rows={3}
            />
          </div>
          <div className="total-row">
            <span>Total</span>
            <strong>${totalPrice.toFixed(2)}</strong>
          </div>
          <button
            type="button"
            className="btn-place-order"
            onClick={handlePlaceOrder}
            disabled={cartItems.length === 0}
          >
            Place order
          </button>
        </div>
      </div>
    </div>
  )
}
