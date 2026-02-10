import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { products } from '../data/products'
import './Products.css'

/**
 * Products listing - static products from local JS file.
 * Each product shows name, image, price, and add to cart button.
 * Shows "Item added to cart" on the card after adding.
 */
export default function Products() {
  const { userEmail } = useAuth()
  const { addToCart, cartItems } = useCart()
  // Track which product was just added so we can show feedback on that card
  const [justAddedId, setJustAddedId] = useState(null)

  // Clear "Item added to cart" message after 2 seconds
  useEffect(() => {
    if (justAddedId === null) return
    const timer = setTimeout(() => setJustAddedId(null), 2000)
    return () => clearTimeout(timer)
  }, [justAddedId])

  const handleAddToCart = (product) => {
    addToCart(product)
    setJustAddedId(product.id)
  }

  const getCartQuantity = (productId) => {
    const item = cartItems.find((i) => i.id === productId)
    return item ? item.quantity : 0
  }

  return (
    <div className="products-page">
      <header className="products-header">
        <h1>Products</h1>
        <p className="user-email">Logged in as {userEmail}</p>
      </header>
      <div className="products-grid">
        {products.map((product) => {
          const inCart = getCartQuantity(product.id) > 0
          const showAdded = justAddedId === product.id
          return (
            <article key={product.id} className="product-card">
              <div className="product-image-wrap">
                <img src={product.image} alt={product.name} />
              </div>
              <h2>{product.name}</h2>
              <p className="product-price">${product.price.toFixed(2)}</p>
              {showAdded && (
                <p className="product-added-msg">Item added to cart</p>
              )}
              <button
                type="button"
                className="btn-add-cart"
                onClick={() => handleAddToCart(product)}
              >
                {inCart ? `Add more (${getCartQuantity(product.id)} in cart)` : 'Add to cart'}
              </button>
            </article>
          )
        })}
      </div>
    </div>
  )
}
