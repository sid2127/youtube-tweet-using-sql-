import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api'

export default function Register() {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const nav = useNavigate()

  async function submit(e) {
    e.preventDefault()
    setErr('')
    try {
      await api.post('/api/auth/register', { username, email, password })
      nav('/login')
    } catch (e) {
      setErr(e.response?.data?.error || e.message)
    }
  }

  return (
    <div className="card" style={{maxWidth:520, margin:'40px auto'}}>
      <h2>Create account</h2>
      {err && <p style={{color:'salmon'}}>{err}</p>}
      <form onSubmit={submit}>
        <input value={username} onChange={e=>setUsername(e.target.value)} placeholder="Username" />
        <div style={{height:8}} />
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" />
        <div style={{height:8}} />
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" />
        <div style={{height:12}} />
        <button>Register</button>
      </form>
    </div>
  )
}
