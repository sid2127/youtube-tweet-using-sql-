import React, { useEffect, useState } from 'react'
import api from '../api'

export default function Feed({ me }) {
  const [tweets, setTweets] = useState([])
  const [content, setContent] = useState('')

  async function load() {
    const { data } = await api.get('/api/tweets')
    setTweets(data)
  }
  useEffect(() => { load() }, [])

  async function postTweet(e) {
    e.preventDefault()
    if (!me) return alert('Login first')
    await api.post('/api/tweets', { content })
    setContent('')
    load()
  }

  async function like(id) {
    await api.post(`/api/likes/tweet/${id}/toggle`)
    load()
  }

  async function remove(id) {
    await api.delete(`/api/tweets/${id}`)
    load()
  }

  return (
    <div className="row">
      <div className="col">
        <div className="card">
          <h3>Compose</h3>
          <form onSubmit={postTweet}>
            <textarea rows="3" value={content} onChange={e=>setContent(e.target.value)} placeholder="What's happening?" />
            <div style={{height:8}} />
            <button>Tweet</button>
          </form>
        </div>

        <div style={{height:16}} />
        <div className="list">
          {tweets.map(t => (
            <div className="card" key={t.id}>
              <div style={{display:'flex', justifyContent:'space-between'}}>
                <strong>@{t.username}</strong>
                <span className="badge">{new Date(t.created_at).toLocaleString()}</span>
              </div>
              <p>{t.content}</p>
              <div className="row">
                <button onClick={()=>like(t.id)}>♥ {t.likes}</button>
                {me?.id === t.user_id && <button className="ghost" onClick={()=>remove(t.id)}>Delete</button>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
