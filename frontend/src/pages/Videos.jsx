import React, { useEffect, useState } from 'react'
import api from '../api'

export default function Videos({ me }) {
  const [videos, setVideos] = useState([])
  const [title, setTitle] = useState('')
  const [url, setUrl] = useState('')
  const [desc, setDesc] = useState('')

  async function load() {
    const { data } = await api.get('/api/videos')
    setVideos(data)
  }
  useEffect(() => { load() }, [])

  async function upload(e) {
    e.preventDefault()
    if (!me) return alert('Login first')
    await api.post('/api/videos', { title, video_url: url, description: desc })
    setTitle(''); setUrl(''); setDesc('')
    load()
  }

  async function like(id) {
    await api.post(`/api/likes/video/${id}/toggle`)
    load()
  }

  async function remove(id) {
    await api.delete(`/api/videos/${id}`)
    load()
  }

  async function addToPlaylist(video_id) {
    const name = prompt('Playlist name to add to (will create if not exists)')
    if (!name) return
    // create/find
    const { data: lists } = await api.get('/api/playlists')
    let pl = lists.find(x => x.name.toLowerCase() === name.toLowerCase())
    if (!pl) {
      const { data } = await api.post('/api/playlists', { name })
      pl = data
    }
    await api.post(`/api/playlists/${pl.id}/items`, { video_id })
    alert('Added to playlist ' + pl.name)
  }

  return (
    <div className="row">
      <div className="col">
        <div className="card">
          <h3>Share a video (URL)</h3>
          <form onSubmit={upload}>
            <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Title" />
            <div style={{height:8}} />
            <input value={url} onChange={e=>setUrl(e.target.value)} placeholder="https://..." />
            <div style={{height:8}} />
            <textarea rows="3" value={desc} onChange={e=>setDesc(e.target.value)} placeholder="Description (optional)" />
            <div style={{height:8}} />
            <button>Post</button>
          </form>
        </div>
        <div style={{height:16}} />
        <div className="list">
          {videos.map(v => (
            <div className="card" key={v.id}>
              <div style={{display:'flex', justifyContent:'space-between'}}>
                <strong>{v.title}</strong>
                <span className="badge">@{v.username}</span>
              </div>
              {/* Basic embed if a YouTube link, else show URL */}
              {v.video_url.includes('youtube.com') || v.video_url.includes('youtu.be') ? (
                <iframe className="video" src={v.video_url.replace('watch?v=','embed/')} allowFullScreen />
              ) : (
                <a href={v.video_url} target="_blank" rel="noreferrer">{v.video_url}</a>
              )}
              {v.description && <p>{v.description}</p>}
              <div className="row">
                <button onClick={()=>like(v.id)}>♥ {v.likes}</button>
                {me?.id === v.user_id && <button className="ghost" onClick={()=>remove(v.id)}>Delete</button>}
                {me && <button className="ghost" onClick={()=>addToPlaylist(v.id)}>Add to playlist</button>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
