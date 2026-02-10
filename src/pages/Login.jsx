import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './Login.css'

/**
 * Mock login page - user enters email only, no password validation.
 * Login state is stored in AuthContext and persisted via local storage.
 */
export default function Login() {
  const [email, setEmail] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    login(email.trim())
    navigate('/products', { replace: true })
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>Welcome</h1>
        <p className="login-subtitle">Enter your email to continue</p>
        <form onSubmit={handleSubmit} className="login-form">
          <input
            type="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoFocus
          />
          <button type="submit">Log in</button>
        </form>
      </div>
    </div>
  )
}
