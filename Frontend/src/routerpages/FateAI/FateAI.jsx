import React from 'react';
import ReactDOM from 'react-dom/client';
import { Routes, Route } from "react-router-dom";
import ChatPage from '../../pages/FateAI/ChatPage';
import '../../styles/FateAI/App.css';
import ProtectedRoute from "../../components/ProtectedRoute";
import { AuthProvider } from "../../context/AuthContext";
import { ChatProvider } from '../../context/ChatContext';
function FateAI() {
  return (
    // <div style={{ height: '100%', overflow: 'hidden' }}>
    //   <ChatPage />
    // </div>
    <React.StrictMode>
    <ChatProvider>
    <AuthProvider>
    {/* <ParticleBackground /> */}
      <div style={{ position: "relative", zIndex: 1 }}>
        <Routes>
          <Route element={<ProtectedRoute />}>
            <Route path="/FateAI" element={<ChatPage />} />
            </Route>
        </Routes>
      </div>
      </AuthProvider>
      </ChatProvider>
      </React.StrictMode>
  );
}

export default FateAI;