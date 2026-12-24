import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'
import { loadFaqs, findFaq } from './faq.js'

function Icon({path}) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={path}/></svg>
}

function Face() {
  return <span className="face"><Icon path="M7 9v1 M17 9v1 M8 14q4 5 8 0"/></span>
}

function App() {
  const [messages, setMessages] = useState([])
  const [draft, setDraft] = useState('')
  const [topics, setTopics] = useState([])
  const [status, setStatus] = useState('Loading FAQs…')
  useEffect(() => {
    const { VITE_SUPABASE_URL: url, VITE_SUPABASE_PUBLISHABLE_KEY: key } = import.meta.env
    loadFaqs(url, key).then(rows => {
      setTopics(rows)
      setStatus(rows.length ? '' : 'No FAQs are published yet.')
    }).catch(() => {
      setStatus(!url || !key?.startsWith('sb_publishable_')
        ? 'Set the Supabase URL and publishable key in .env.local, then restart Sahaay.'
        : 'Could not load FAQs. Check the connection and refresh the page.')
    })
  }, [])

  const log = useRef(null)

  useEffect(() => {
    log.current.scrollTop = log.current.scrollHeight
  }, [messages])

  function ask(question, topic = findFaq(topics, question)) {
    const reply = topic?.answer ?? 'I couldn’t match that question. Try one of the FAQs above.'
    setMessages(previous => [...previous, {question, reply}])
  }

  function submit(event) {
    event.preventDefault()
    if (status || !draft.trim()) return
    ask(draft.trim())
    setDraft('')
  }

  return <>
    <header><strong><Face/>Sahaay</strong><span className="badge">Demo data</span></header>
    <main>
      <h1>How can we help?</h1>
      <p>Pick a common question or type your own below.</p>
      <section aria-label="Frequently asked questions" className="cards">
        {topics.map(t => <button key={t.id} onClick={() => ask(t.question, t)}>
          <span className="tile"><Icon path={t.icon}/></span>
          <b>{t.title}</b>
          <span>{t.question}</span>
        </button>)}
      </section>
      <section className="chat" aria-label="Support chat">
        <div className="bar"><Face/>Sahaay support
          <button onClick={() => {setMessages([]); setDraft('')}}><Icon path="M3 4v6h6 M3 10a9 9 0 119 11 9 9 0 01-8-5"/>Start over</button>
        </div>
        <div ref={log} role="log" aria-label="Conversation">
          <div>Hi! I’m Sahaay. {status || 'How can I help?'}</div>
          {messages.map(({question, reply}, i) => <React.Fragment key={i}>
            <div className="mine">{question}</div>
            <div>{reply}</div>
          </React.Fragment>)}
        </div>
        <form onSubmit={submit}>
          <input aria-label="Message" disabled={!!status} placeholder="Type a message…" value={draft} onChange={e => setDraft(e.target.value)}/>
          <button aria-label="Send message" disabled={!!status || !draft.trim()}><Icon path="M12 20V4 M5 11l7-7 7 7"/></button>
        </form>
      </section>
      <small>Fictional orders and preset replies. Please leave out personal details.</small>
      <footer><small>© {new Date().getFullYear()} Sahaay. All rights reserved.</small></footer>
    </main>
  </>
}

createRoot(document.getElementById('root')).render(<App/>)

