import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const nav = useNavigate()

  function handleLogin(e) {
    e.preventDefault()
    const usersRaw = localStorage.getItem('users')
    const users = usersRaw ? JSON.parse(usersRaw) : []
    const found = users.find(u => u.email === email && u.password === password)
    if (!found) {
      setError('Invalid credentials')
      return
    }
    localStorage.setItem('currentUser', JSON.stringify({ id: found.id, email: found.email }))
    nav('/dashboard')
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <h3>Login</h3>
          {error && <div className="alert alert-danger">{error}</div>}
          <form onSubmit={handleLogin}>
            <input className="form-control mb-3" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" />
            <input type="password" className="form-control mb-3" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" />
            <button className="btn btn-primary w-100">Login</button>
          </form>
          <div className="mt-3">Don't have an account? <Link to="/register">Register</Link></div>
        </div>
      </div>
    </div>
  )
}
