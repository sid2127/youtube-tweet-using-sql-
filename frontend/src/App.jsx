import React, { useEffect, useState } from 'react'
import { Routes, Route, Link, useNavigate } from 'react-router-dom'
import api from './api'
import Login from './pages/Login'
import Register from './pages/Register'
import Feed from './pages/Feed'
import Videos from './pages/Videos'
import Playlists from './pages/Playlists'
import Profile from './pages/Profile'

export default function App() {
  const [me, setMe] = useState(() => {
    const raw = localStorage.getItem('user')
    return raw ? JSON.parse(raw) : null
  })
  const navigate = useNavigate()

  function logout() {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setMe(null)
    navigate('/login')
  }

  return (
    <div className="container">
      <nav className="nav">
        <Link to="/">YouTwite</Link>
        <Link to="/feed">Feed</Link>
        <Link to="/videos">Videos</Link>
        {me && <Link to="/playlists">Playlists</Link>}
        <div className="spacer" />
        {me ? (
          <>
            <span className="badge">@{me.username}</span>
            <button className="ghost" onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </nav>

      <Routes>
        <Route path="/" element={<Feed me={me} />} />
        <Route path="/feed" element={<Feed me={me} />} />
        <Route path="/videos" element={<Videos me={me} />} />
        <Route path="/playlists" element={<Playlists me={me} />} />
        <Route path="/profile/:id" element={<Profile me={me} />} />
        <Route path="/login" element={<Login setMe={setMe} />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </div>
  )
}
