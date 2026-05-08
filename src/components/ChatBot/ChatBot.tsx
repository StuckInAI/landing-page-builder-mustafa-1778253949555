import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, RefreshCw } from 'lucide-react';
import styles from './ChatBot.module.css';
import { ChatMessage } from '@/types';
import { generateAIResponse } from '@/lib/ai';

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '0',
      role: 'assistant',
      content: 'Hey there! 👋 I\'m Nex, your AI assistant. How can I supercharge your experience today?',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  async function handleSend() {
    const text = input.trim();
    if (!text || loading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    const reply = await generateAIResponse(text);

    const botMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: reply,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, botMsg]);
    setLoading(false);
  }

  function handleKey(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') handleSend();
  }

  function reset() {
    setMessages([
      {
        id: '0',
        role: 'assistant',
        content: 'Chat reset! How can I help you?',
        timestamp: new Date(),
      },
    ]);
  }

  return (
    <>
      {!open && (
        <button className={styles.fab} onClick={() => setOpen(true)} aria-label="Open chat">
          <MessageCircle size={26} />
          <span className={styles.fabBadge}>AI</span>
        </button>
      )}

      {open && (
        <div className={styles.window}>
          <div className={styles.header}>
            <div className={styles.headerLeft}>
              <div className={styles.avatar}>
                <Bot size={18} />
              </div>
              <div>
                <div className={styles.botName}>Nex AI</div>
                <div className={styles.botStatus}>
                  <span className={styles.dot} />
                  Online
                </div>
              </div>
            </div>
            <div className={styles.headerRight}>
              <button onClick={reset} className={styles.iconBtn} title="Reset">
                <RefreshCw size={16} />
              </button>
              <button onClick={() => setOpen(false)} className={styles.iconBtn} title="Close">
                <X size={18} />
              </button>
            </div>
          </div>

          <div className={styles.messages}>
            {messages.map((m) => (
              <div key={m.id} className={m.role === 'user' ? `${styles.msg} ${styles.msgUser}` : `${styles.msg} ${styles.msgBot}`}>
                {m.role === 'assistant' && (
                  <div className={styles.msgAvatar}>
                    <Bot size={12} />
                  </div>
                )}
                <div className={styles.bubble}>{m.content}</div>
              </div>
            ))}
            {loading && (
              <div className={`${styles.msg} ${styles.msgBot}`}>
                <div className={styles.msgAvatar}><Bot size={12} /></div>
                <div className={styles.bubble}>
                  <span className={styles.typing}>
                    <span /><span /><span />
                  </span>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <div className={styles.inputRow}>
            <input
              className={styles.input}
              value={input}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Ask Nex anything..."
              disabled={loading}
            />
            <button
              className={styles.sendBtn}
              onClick={handleSend}
              disabled={loading || !input.trim()}
              aria-label="Send"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
