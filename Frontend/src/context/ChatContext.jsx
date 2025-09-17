import React, { createContext, useReducer, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

const ChatContext = createContext();

const initialState = {
  token: null,
  conversations: [],
  currentConversationId: null,
  messages: [],
};

function reducer(state, action) {
  switch (action.type) {
    case 'SET_TOKEN':
      return { ...state, token: action.payload };
    case 'SET_CONVERSATIONS':
      return { ...state, conversations: action.payload };
    case 'SET_CURRENT_CONVERSATION':
      return { ...state, currentConversationId: action.payload };
    case 'SET_MESSAGES':
      return { ...state, messages: action.payload };
    case 'ADD_MESSAGE':
      return { ...state, messages: [...state.messages, action.payload] };
    default:
      return state;
  }
}

export function ChatProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const selectConversation = async (chatId) => {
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
  };

  // 自动登录
  useEffect(() => {
    autoLogin();
    const savedToken = localStorage.getItem('chat-token');
    if (savedToken) {
      dispatch({ type: 'SET_TOKEN', payload: savedToken });
    } else {
      autoLogin();
    }
  }, []);
  async function reloadCurrentConversation() {
    if (!state.currentConversationId) return;
    try {
      const res = await fetch(`http://localhost:3001/history/${state.currentConversationId}`, {
        headers: {
          Authorization: `Bearer ${state.token}`,
        },
      });
      const data = await res.json();
      const messages = Array.isArray(data) ? data : (data.messages || []);
      dispatch({ type: 'SET_MESSAGES', payload: messages });
    } catch (error) {
      console.error('Failed to reload conversation', error);
    }
  }
  async function autoLogin() {
    const userId = uuidv4();
    try {
      const res = await fetch('http://localhost:3001/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId }),
      });
      const data = await res.json();
      localStorage.setItem('chat-token', data.token);
      dispatch({ type: 'SET_TOKEN', payload: data.token });
    } catch (error) {
      console.error('Login failed', error);
    }
  }

  return (
    <ChatContext.Provider value={{ state, dispatch, reloadCurrentConversation, selectConversation }}>
      {children}
    </ChatContext.Provider>
  );
}

export default ChatContext;