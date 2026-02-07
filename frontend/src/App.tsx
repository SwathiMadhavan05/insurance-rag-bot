import { useState } from 'react'

function App() {
  const [message, setMessage] = useState('')
  const [answer, setAnswer] = useState('')
  const [loading, setLoading] = useState(false)

  const sendMessage = async () => {
    if (!message.trim()) return
    setLoading(true)
    setAnswer('')
    
    try {
      const res = await fetch('/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message })
      })
      const data = await res.json()
      setAnswer(data.answer)
    } catch (e) {
      setAnswer('❌ Error - Backend not running?')
    }
    setLoading(false)
  }

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #1e1b4b 0%, #3b1f6a 100%)',
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      fontFamily: 'system-ui',
      padding: '2rem'
    }}>
      <div style={{ 
        background: 'rgba(255,255,255,0.1)',
        backdropFilter: 'blur(20px)',
        borderRadius: '24px', 
        padding: '3rem', 
        boxShadow: '0 25px 50px rgba(0,0,0,0.5)',
        border: '1px solid rgba(255,255,255,0.2)',
        maxWidth: '600px',
        width: '100%'
      }}>
        <h1 style={{ 
          color: 'white', 
          textAlign: 'center', 
          fontSize: '32px',
          marginBottom: '1rem',
          background: 'linear-gradient(135deg, #8b5cf6, #d946ef)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          🛡️ Insurance AI
        </h1>
        
        <div style={{
          background: 'rgba(255,255,255,0.2)',
          borderRadius: '16px',
          padding: '2rem',
          marginBottom: '2rem',
          minHeight: '200px',
          border: '1px solid rgba(255,255,255,0.3)',
          color: 'white'
        }}>
          {answer ? answer : 'Ask me about insurance claims, deductibles, coverage...'}
        </div>

        <div style={{ display: 'flex', gap: '1rem' }}>
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type your question..."
            style={{
              flex: 1,
              padding: '1.25rem',
              background: 'rgba(255,255,255,0.2)',
              borderRadius: '12px',
              border: '1px solid rgba(255,255,255,0.3)',
              color: 'white',
              fontSize: '16px'
            }}
            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
          />
          <button onClick={sendMessage} disabled={loading || !message.trim()}
            style={{
              padding: '1.25rem 2rem',
              background: '#8b5cf6',
              color: 'white',
              border: 'none',
              borderRadius: '12px',
              fontSize: '16px',
              cursor: 'pointer'
            }}
          >
            {loading ? 'Thinking...' : 'Send'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default App

