import { useOrders } from '../context/OrdersContext'
import './Orders.css'

/**
 * Orders page - list of placed orders.
 * Each order shows: products, total amount, delivery date (order date + 5 days).
 */
export default function Orders() {
  const { orders } = useOrders()

  const formatDate = (isoString) => {
    return new Date(isoString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    })
  }

  if (orders.length === 0) {
    return (
      <div className="orders-page">
        <h1>My orders</h1>
        <p className="orders-empty">You haven&apos;t placed any orders yet.</p>
      </div>
    )
  }

  return (
    <div className="orders-page">
      <h1>My orders</h1>
      <div className="orders-list">
        {orders.map((order) => (
          <div key={order.id} className="order-card">
            <div className="order-header">
              <span className="order-id">Order #{order.id}</span>
              <span className="order-date">
                Placed: {formatDate(order.date)}
              </span>
            </div>
            {order.address && (
              <p className="order-address">
                <strong>Address:</strong> {order.address}
              </p>
            )}
            <ul className="order-items">
              {order.items.map((item) => (
                <li key={`${order.id}-${item.id}`} className="order-item">
                  <img src={item.image} alt={item.name} />
                  <span>
                    {item.name} × {item.quantity}
                  </span>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </li>
              ))}
            </ul>
            <div className="order-footer">
              <strong>Total: ${order.total.toFixed(2)}</strong>
              <span className="delivery-date">
                Delivery by: {formatDate(order.deliveryDate)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
