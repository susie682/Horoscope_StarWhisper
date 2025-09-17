import React, { useContext, useState, useEffect, useRef } from 'react';
import ChatContext from '../../context/ChatContext';
import '../../styles/FateAI/ChatWindow.css';
import styles from './FateAISection.module.css';
function ChatWindow() {
  const { state, dispatch } = useContext(ChatContext);
  const [input, setInput] = useState('');
  const [localMessages, setLocalMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const { selectConversation } = useContext(ChatContext);
  useEffect(() => {
    if (Array.isArray(state.messages)) {
      setLocalMessages(state.messages);
    }
  }, [state.currentConversationId, state.messages]);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [localMessages]);

  useEffect(() => {
  if (
    !state.currentConversationId &&
    Array.isArray(state.conversations) &&
    state.conversations.length > 0
  ) {
      const load = async () => {
        await selectConversation(state.conversations[0].chatId);
      };
      load();
    }
  
}, [state.conversations, state.currentConversationId, localStorage.getItem('token')]);



  async function sendMessage() {
    if (!input.trim() || !state.currentConversationId) {
      return;
    }

    const userMessage = { role: 'user', content: input };
    setLocalMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const res = await fetch('http://localhost:3001/chat', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chatId: state.currentConversationId,
          message: userMessage.content,
          role: 'user',
        }),
      });

      const data = await res.json();
      const assistantMessage = { role: 'assistant', content: data.content };
      setLocalMessages(prev => [...prev, assistantMessage]);

    } catch (error) {
      console.error('Failed to send message', error);
    } finally {
      setIsLoading(false);
            const load = async () => {
        await selectConversation(state.currentConversationId);
      };
      load();
    }
  }

  if (!state.currentConversationId) {
    return <div className={styles.cardContainer}>
            {/* Life Planning */}
            <div className={`${styles.card} ${styles.cardLarge}`}>
              <div className={styles.textBlock}>
                <span className={styles.label}>Astrological, Birthdate, MBTI</span>
                <h3 className={styles.cardTitle}>Explore Life Planning</h3>
                <p className={styles.cardDesc}>Get accurate forecasts and analytics</p>
              </div>
              <img src="/life-planning.png" alt="Life Planning" className={styles.rightImage} />
            </div></div>;
  }

  return (
    <div className="chat-window">
      <div className="messages">
        {localMessages.filter((m) => m.role !== 'system').map((m, idx) => (
          <div key={idx} className={`message-bubble ${m.role}`}>
            {m.content}
          </div>
        ))}
        {isLoading && <div className="message-bubble assistant">FateAI is predicting...</div>}
        <div ref={messagesEndRef} />
      </div>

      <div className="input-area">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
          placeholder="Tell FateAI something about yourself..."
          disabled={isLoading}
        />
        <button onClick={sendMessage} disabled={isLoading || !input.trim()}>
          Send
        </button>
      </div>
    </div>
  );
}

export default ChatWindow;