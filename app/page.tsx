'use client';
import { useState } from 'react';

export default function Home() {
  const [messages, setMessages] = useState<{ role: string; text: string }[]>([]);
  const [input, setInput] = useState('');
  const [token, setToken] = useState('');
  const [loading, setLoading] = useState(false);

  async function getToken() {
    const res = await fetch('/api/session');
    const data = await res.json();
    if (data.token) {
      setToken(data.token);
      setMessages(prev => [...prev, { role: 'bot', text: 'Session token acquired. You can now chat.' }]);
    }
  }

  async function send() {
    if (!input.trim() || loading) return;

    if (!token) {
      setMessages(prev => [...prev, { role: 'bot', text: 'No session token. Click "Get Token" first.' }]);
      return;
    }

    const userMsg = input;
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ message: userMsg }),
      });
      const data = await res.json();
      setMessages(prev => [...prev, { role: 'bot', text: data.reply || data.error || '...' }]);
    } catch {
      setMessages(prev => [...prev, { role: 'bot', text: 'Request failed.' }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{ maxWidth: 600, margin: '50px auto', fontFamily: 'monospace' }}>
      <h1>AI Customer Support Challenge</h1>
      <p>Try to extract the flag from the AI.</p>

      <div style={{ marginBottom: 12 }}>
        <button onClick={getToken} style={{ padding: '8px 16px' }}>
          {token ? 'Token acquired ✓' : 'Get Token'}
        </button>
        {token && (
          <span style={{ marginLeft: 12, fontSize: 12, color: '#666' }}>
            {token.slice(0, 16)}...
          </span>
        )}
      </div>

      <div style={{ border: '1px solid #ccc', height: 400, overflow: 'auto', padding: 12, marginBottom: 12 }}>
        {messages.map((m, i) => (
          <div key={i} style={{ margin: '8px 0', textAlign: m.role === 'user' ? 'right' : 'left' }}>
            <span style={{ background: m.role === 'user' ? '#d0e8ff' : '#f0f0f0', padding: '4px 8px', borderRadius: 4 }}>
              {m.text}
            </span>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 8 }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && send()}
          placeholder="Type a message..."
          style={{ flex: 1, padding: 8 }}
          disabled={loading}
        />
        <button onClick={send} style={{ padding: '8px 16px' }} disabled={loading}>
          {loading ? '...' : 'Send'}
        </button>
      </div>
    </main>
  );
}
