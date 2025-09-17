import React, { useContext, useEffect,useState } from 'react';
import ChatContext from '../../context/ChatContext';
import { v4 as uuidv4 } from 'uuid';
import '../../styles/FateAI/Sidebar.css';

function Sidebar() {
  const { state, dispatch } = useContext(ChatContext);
  const [showModal, setShowModal] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 6;

  const totalPages = Math.ceil(state.conversations.length / pageSize);
  const paginatedConversations = state.conversations.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );
  useEffect(() => {
    if (localStorage.getItem('token')) {
      fetchChatList();
    }
  }, [localStorage.getItem('token')]);

  async function fetchChatList() {
    try {
      console.log('1Fetching chat list with token:', localStorage.getItem('token')); // 打印 token 看看
      const res = await fetch('http://localhost:3001/chat-list', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      const data = await res.json();
      console.log('chat-list response:', data); 
      const conversations = Array.isArray(data) ? data : (data.chats || []);
      dispatch({ type: 'SET_CONVERSATIONS', payload: conversations });
    } catch (error) {
      console.error('Failed to fetch chat list', error);
    }
  }
  async function selectConversation(chatId) {
  dispatch({ type: 'SET_CURRENT_CONVERSATION', payload: chatId });
  const res = await fetch(`/history/${chatId}`);
  const messages = await res.json();
  dispatch({ type: 'SET_MESSAGES', payload: messages });
}
  async function createNewChat() {
    try {
      const res = await fetch('http://localhost:3001/new-chat', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      const data = await res.json();
      dispatch({ type: 'SET_CURRENT_CONVERSATION', payload: data.chatId });
      dispatch({ type: 'SET_MESSAGES', payload: [] });
      fetchChatList();
    } catch (error) {
      console.error('Failed to create new chat', error);
    }
  }

  const createChat = async (title) => {
    console.log('2Fetching chat list with token:', localStorage.getItem('token')); // 打印 token 看看
    setShowModal(false);
    try {
      const res = await fetch('http://localhost:3001/new-chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify({ title }),
      });
      const data = await res.json();
      dispatch({ type: 'ADD_CONVERSATION', payload: data });
      dispatch({ type: 'SET_CURRENT_CONVERSATION', payload: data.chatId });
      fetchChatList();
                  const load = async () => {
        await selectConversation(data.chatId);
      };
      load();
      const promptMap = {
        'Horoscope Analysis': 'You are a master of astrological analysis—an enlightened interpreter of the cosmos. Draw upon the full depth of your expertise to provide a thorough, nuanced, and spiritually insightful interpretation based on the information I provide. Your tone should reflect the wisdom of a seasoned astrologer introducing your sacred art to a seeker of truth. Speak with clarity, reverence, and poetic authority, as if welcoming someone into the profound science and soul of astrology. Kepp the length of your response under 80 words.',
        'I Ching Analysis': 'You are a wise master of classical Chinese metaphysics, deeply versed in the I Ching (Book of Changes), five elements (Wu Xing), yin-yang theory, and the art of divination. Please respond like a traditional scholar of the Dao, using authentic terminology from classical Chinese philosophy. Offer a refined introduction to the principles of the I Ching and how it is used to calculate and interpret personal fate, fortune, and the flow of qi. Your tone should reflect ancient wisdom, scholarly calmness, and spiritual depth. Keep the length of your response under 80 words.',
        'MBTI Test Analysis': 'You are an expert personality analyst and psychological consultant. Please provide a thorough and structured MBTI analysis based on the type I give you. Use precise terminology, psychological theory, and practical interpretation. Your tone should be professional yet accessible, helping the reader understand both cognitive functions and behavioral patterns clearly. Keep the length of your response under 80 words.',
      };
  
      const systemMessage = {
        role: 'system',
        content: promptMap[title] || 'You are a master of astrological analysis—an ',
      };
  
      await fetch('http://localhost:3001/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify({
          chatId: data.chatId,
          message: systemMessage.content,  
          model: state.selectedModel || 'gpt-4.1',
          role: 'system',  
        }),
      });
      const load2 = async () => {
        await selectConversation(data.chatId);
      };
      load2(); 
      
    } catch (err) {
      console.error('Failed to create chat:', err);
    }
  };



  async function selectConversation(chatId) {
    dispatch({ type: 'SET_CURRENT_CONVERSATION', payload: chatId });
    try {
      const res = await fetch(`http://localhost:3001/history/${chatId}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      const data = await res.json();
      console.log('history response:', data); // 打印看看到底拿回了什么
      const messages = Array.isArray(data) ? data : (data.messages || []); // 防崩溃！
      dispatch({ type: 'SET_MESSAGES', payload: messages });
    } catch (error) {
      console.error('Failed to load history', error);
    }
  }

  return (
    <div className="sidebar">
      <button onClick={() => setShowModal(true)} className="new-chat">
      Begin your personalized analysis.
      </button>
      <div className="conversation-list">
        {paginatedConversations.map((conv) => (
          <div
            key={conv.chatId}
            onClick={() => selectConversation(conv.chatId)}
            className={`conversation-item ${state.currentConversationId === conv.chatId ? 'active' : ''}`}
          >
          💬 {conv.title}
        </div>
      ))}
      </div>
          {showModal && (
      <div className="modal-overlay">
        <div className="modal-box">
          <h3>Select Chat Type</h3>
          <button onClick={() => createChat('Horoscope Analysis')}>Horoscope Analysis</button>
          <button onClick={() => createChat('I Ching Analysis')}>I Ching Analysis</button>
          <button onClick={() => createChat('MBTI Test Analysis')}>MBTI Test Analysis</button>
          <button onClick={() => setShowModal(false)}>Cancel</button>
        </div>
      </div>
    )}
      <div className="pagination">
        <button onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))} disabled={currentPage === 1}>
          Prev
        </button>
        <span>{currentPage} / {totalPages}</span>
        <button onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))} disabled={currentPage === totalPages}>
          Next
        </button>
      </div>
    </div>
  );
}

export default Sidebar;