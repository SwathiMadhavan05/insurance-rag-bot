import { useState, useEffect, useRef, useCallback } from 'react';

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const API_URL = 'http://localhost:8000';

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (messages.length === 0) {
      setMessages([{
        type: 'ai',
        content: "Hey! 👋 I'm Lia, your insurance AI assistant. I can help you with claims, coverage, policies, and more! What insurance question do you have?"
      }]);
    }
  }, [messages.length]);

  const quickLinks = [
    { name: 'Health Claims', message: 'health insurance claim process' },
    { name: 'Car Insurance', message: 'car insurance types coverage' },
    { name: 'Life Coverage', message: 'life insurance policy types' },
    { name: 'Claim Documents', message: 'insurance claim documents required' },
  ];

  const handleSubmit = useCallback(async (e) => {
    if (e) e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setMessages(prev => [...prev, { type: 'user', content: userMessage }]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch(`${API_URL}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage }),
      });
      const data = await response.json();
      setMessages(prev => [...prev, { type: 'ai', content: data.response || 'Great question!' }]);
    } catch (error) {
      setMessages(prev => [...prev, { type: 'ai', content: "Connection error. Please try again." }]);
    } finally {
      setIsLoading(false);
    }
  }, [input, isLoading]);

  const isDesktop = window.innerWidth >= 1024;

  return (
    <div style={{
      height: '100vh',
      width: '100vw',
      background: '#050505', // Pure Black Base
      backgroundImage: 'radial-gradient(circle at top right, #2e1065, transparent), radial-gradient(circle at bottom left, #1e1b4b, transparent)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      fontFamily: '"Inter", -apple-system, sans-serif',
      overflow: 'hidden'
    }}>
      {/* ANIMATIONS */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .message-bubble { animation: fadeIn 0.3s ease forwards; }
        .purple-glow:focus { border-color: #a855f7 !important; box-shadow: 0 0 15px rgba(168, 85, 247, 0.4); }
      `}</style>

      <div style={{ 
        width: '95%',
        maxWidth: '1200px',
        height: '90vh',
        display: 'flex',
        flexDirection: 'column',
        background: 'rgba(10, 10, 10, 0.7)',
        backdropFilter: 'blur(40px)',
        borderRadius: '32px',
        boxShadow: '0 0 40px rgba(0, 0, 0, 0.8)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        overflow: 'hidden'
      }}>
        
        {/* HEADER */}
        <div style={{
          padding: '1.5rem 2rem',
          background: 'rgba(255, 255, 255, 0.03)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
          display: 'flex',
          alignItems: 'center',
          gap: '1rem'
        }}>
          <div style={{
            width: '45px', height: '45px',
            background: 'linear-gradient(135deg, #7c3aed, #a855f7)',
            borderRadius: '14px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.2rem',
            boxShadow: '0 0 15px rgba(124, 58, 237, 0.5)'
          }}>👩‍💼</div>
          <h2 style={{ color: 'white', margin: 0, fontSize: '1.5rem', fontWeight: '700', letterSpacing: '-0.5px' }}>Lia AI</h2>
        </div>

        {/* MAIN BODY AREA */}
        <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
          
          {/* CHAT SECTION */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', position: 'relative' }}>
            
            {/* MESSAGES AREA */}
            <div style={{
              flex: 1,
              overflowY: 'auto',
              padding: '2rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.5rem',
            }}>
              {messages.map((msg, idx) => (
                <div key={idx} className="message-bubble" style={{
                  display: 'flex',
                  gap: '1rem',
                  flexDirection: msg.type === 'user' ? 'row-reverse' : 'row',
                  alignItems: 'flex-start'
                }}>
                  <div style={{
                    width: '40px', height: '40px', borderRadius: '50%',
                    background: msg.type === 'ai' ? '#7c3aed' : '#ffffff',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', 
                    fontSize: '1rem', flexShrink: 0,
                    boxShadow: msg.type === 'ai' ? '0 0 10px rgba(124, 58, 237, 0.3)' : 'none'
                  }}>{msg.type === 'ai' ? '👩‍💼' : '👤'}</div>
                  <div style={{
                    maxWidth: '70%',
                    padding: '1rem 1.5rem',
                    borderRadius: '22px',
                    background: msg.type === 'ai' ? 'rgba(124, 58, 237, 0.15)' : '#ffffff',
                    color: msg.type === 'ai' ? '#ffffff' : '#000000',
                    lineHeight: '1.5',
                    border: msg.type === 'ai' ? '1px solid rgba(124, 58, 237, 0.3)' : 'none',
                    fontWeight: '400',
                    boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
                  }}>
                    {msg.content}
                  </div>
                </div>
              ))}
              {isLoading && <div style={{ color: '#a855f7', marginLeft: '3.5rem', fontSize: '0.9rem', opacity: 0.8 }}>Lia is thinking...</div>}
              <div ref={messagesEndRef} />
            </div>

            {/* INPUT AREA */}
            <form onSubmit={handleSubmit} style={{
              padding: '1.5rem 2rem',
              background: 'rgba(0,0,0,0.2)',
              display: 'flex',
              gap: '1rem',
              alignItems: 'center'
            }}>
              <div style={{
                flex: 1,
                position: 'relative',
                display: 'flex',
                alignItems: 'center'
              }}>
                <input
                  className="purple-glow"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type your question..."
                  style={{
                    width: '100%',
                    padding: '1.2rem 1.5rem',
                    borderRadius: '100px',
                    border: '1px solid rgba(255,255,255,0.1)',
                    background: 'rgba(255,255,255,0.05)',
                    color: 'white',
                    fontSize: '1rem',
                    outline: 'none',
                    transition: 'all 0.3s ease'
                  }}
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  style={{
                    position: 'absolute',
                    right: '8px',
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    border: 'none',
                    background: 'linear-gradient(135deg, #7c3aed, #a855f7)',
                    color: 'white',
                    cursor: input.trim() ? 'pointer' : 'default',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.2rem',
                    opacity: input.trim() ? 1 : 0.5,
                    transition: 'all 0.2s ease',
                    boxShadow: input.trim() ? '0 0 15px rgba(124, 58, 237, 0.4)' : 'none'
                  }}
                >
                  ➤
                </button>
              </div>
            </form>
          </div>

          {/* SIDEBAR */}
          {isDesktop && (
            <div style={{
              width: '280px',
              background: 'rgba(255, 255, 255, 0.02)',
              borderLeft: '1px solid rgba(255,255,255,0.05)',
              padding: '2rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem'
            }}>
              <h4 style={{ color: 'white', margin: '0 0 1rem 0', opacity: 0.5, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Quick Actions</h4>
              {quickLinks.map((link, i) => (
                <button 
                  key={i}
                  onClick={() => { setInput(link.message); }}
                  style={{
                    padding: '0.9rem 1.2rem',
                    textAlign: 'left',
                    borderRadius: '16px',
                    border: '1px solid rgba(255,255,255,0.05)',
                    background: 'rgba(255,255,255,0.03)',
                    color: 'white',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    fontSize: '0.9rem'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = 'rgba(124, 58, 237, 0.1)';
                    e.target.style.borderColor = 'rgba(124, 58, 237, 0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'rgba(255, 255, 255, 0.03)';
                    e.target.style.borderColor = 'rgba(255, 255, 255, 0.05)';
                  }}
                >
                  {link.name}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;