import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

export default function Register() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const nav = useNavigate()

  function handleRegister(e) {
    e.preventDefault()
    if (!email || !password) {
      setError('Provide email and password')
      return
    }
    const usersRaw = localStorage.getItem('users')
    const users = usersRaw ? JSON.parse(usersRaw) : []
    if (users.find(u => u.email === email)) {
      setError('Email already registered')
      return
    }
    const newUser = { id: Date.now(), email, password }
    users.push(newUser)
    localStorage.setItem('users', JSON.stringify(users))
    localStorage.setItem('currentUser', JSON.stringify({ id: newUser.id, email: newUser.email }))
    nav('/dashboard')
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <h3>Register</h3>
          {error && <div className="alert alert-danger">{error}</div>}
          <form onSubmit={handleRegister}>
            <input className="form-control mb-3" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" />
            <input type="password" className="form-control mb-3" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" />
            <button className="btn btn-success w-100">Register</button>
          </form>
          <div className="mt-3">Already have an account? <Link to="/login">Login</Link></div>
        </div>
      </div>
    </div>
  )
}
