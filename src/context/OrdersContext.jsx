import { createContext, useContext, useState, useEffect } from 'react'

// Order: { id, date, items: [...], total, address, deliveryDate }
const ORDERS_STORAGE_KEY = 'mini_ecommerce_orders'

const OrdersContext = createContext(null)

export function OrdersProvider({ children }) {
  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem(ORDERS_STORAGE_KEY)
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders))
  }, [orders])

  // Place order: save cart items + address, then clear cart
  const placeOrder = (cartItems, totalPrice, address) => {
    const orderDate = new Date()
    const deliveryDate = new Date(orderDate)
    deliveryDate.setDate(deliveryDate.getDate() + 5)

    const newOrder = {
      id: Date.now(),
      date: orderDate.toISOString(),
      items: cartItems.map(({ id, name, image, price, quantity }) => ({
        id,
        name,
        image,
        price,
        quantity,
      })),
      total: totalPrice,
      address,
      deliveryDate: deliveryDate.toISOString(),
    }

    setOrders((prev) => [newOrder, ...prev])
    return newOrder
  }

  const value = {
    orders,
    placeOrder,
  }

  return (
    <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>
  )
}

export function useOrders() {
  const context = useContext(OrdersContext)
  if (!context) {
    throw new Error('useOrders must be used within OrdersProvider')
  }
  return context
}
