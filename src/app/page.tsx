'use client';

import { useEffect, useRef, useState } from 'react';

export default function ChatPage() {
  const [messages, setMessages] = useState<string[]>([]);
  const [connected, setConnected] = useState(false);
  const wsRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const ws = new WebSocket(`${protocol}//${window.location.host}/api/ws`);
    wsRef.current = ws;
    ws.onopen = () => setConnected(true);
    ws.onmessage = (e) => setMessages((prev) => [...prev, e.data]);
    ws.onclose = () => setConnected(false);
    return () => ws.close();
  }, []);

  return (
    <main>
      <h1>Dogfood Stack 5: Chat App</h1>
      <p>WebSocket: {connected ? 'connected' : 'disconnected'}</p>
      <ul>{messages.map((m, i) => <li key={i}>{m}</li>)}</ul>
    </main>
  );
}
