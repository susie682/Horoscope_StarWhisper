import { BrowserRouter, Routes, Route } from "react-router-dom";
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Susie from './routerpages/Susie/Susie.jsx'
import Header from "./header/Header.jsx";
import { AuthProvider } from "./context/AuthContext";
import ChineseHoroscope from './routerpages/ChineseHoreoscope/ChineseHoroscope.jsx'
import MBTI from "./routerpages/MBTI/MBTI.jsx";
import FateAI from "./routerpages/FateAI/FateAI.jsx";
import HoroscopePage from './routerpages/Horoscope/Horoscope.jsx';
import ForumPage from './routerpages/Forum/Forum.jsx';
import ProtectedRoute from "./components/ProtectedRoute.jsx";


createRoot(document.getElementById('root')).render(
  <AuthProvider>
    <StrictMode>
        <BrowserRouter>
          <Header />
          <Susie />
          <ChineseHoroscope />
          <MBTI />
          <FateAI />
          <HoroscopePage />
          <ForumPage />
      </BrowserRouter>
    </StrictMode>
    </AuthProvider>,
)
