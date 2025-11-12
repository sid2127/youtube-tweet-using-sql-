import React, { useEffect, useState } from 'react'
import api from '../api'

export default function Playlists() {
  const [pls, setPls] = useState([])
  const [items, setItems] = useState([])
  const [active, setActive] = useState(null)
  const [name, setName] = useState('')

  async function load() {
    const { data } = await api.get('/api/playlists')
    setPls(data)
    if (data[0]) select(data[0].id)
  }
  useEffect(() => { load() }, [])

  async function create(e) {
    e.preventDefault()
    const { data } = await api.post('/api/playlists', { name })
    setName('')
    setPls(prev => [data, ...prev])
  }

  async function select(id) {
    setActive(id)
    const { data } = await api.get(`/api/playlists/${id}/items`)
    setItems(data)
  }

  async function remove(vid) {
    await api.delete(`/api/playlists/${active}/items/${vid}`)
    select(active)
  }

  return (
    <div className="row">
      <div className="col" style={{maxWidth:320}}>
        <div className="card">
          <h3>Your Playlists</h3>
          <form onSubmit={create}>
            <input value={name} onChange={e=>setName(e.target.value)} placeholder="New playlist name" />
            <div style={{height:8}} />
            <button>Create</button>
          </form>
        </div>
        <div style={{height:12}} />
        <div className="list">
          {pls.map(p => (
            <div className="card" key={p.id} onClick={()=>select(p.id)} style={{cursor:'pointer', border: active===p.id ? '1px solid #1f6feb' : undefined}}>
              <strong>{p.name}</strong>
              <div className="badge">{new Date(p.created_at).toLocaleDateString()}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="col">
        <div className="card">
          <h3>Items</h3>
          <div className="list">
            {items.map(it => (
              <div className="card" key={it.id}>
                <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                  <div>
                    <strong>{it.title}</strong><br/>
                    <a href={it.video_url} target="_blank" rel="noreferrer">{it.video_url}</a>
                  </div>
                  <button className="ghost" onClick={()=>remove(it.video_id)}>Remove</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
