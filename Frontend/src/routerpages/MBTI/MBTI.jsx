// src/pages/MBTI/MBTI.jsx

import React from 'react';
import { Routes, Route } from 'react-router-dom';
import MindscapeTest from '../../components/MBTI/MindscapeTest';
import MbtiTestPage from '../../components/MBTI/MbtiTestPage';
import ProtectedRoute from '../../components/ProtectedRoute';
// import ParticlesBackground from './components/ParticlesBackground'; // 如果需要星空背景的话

function MBTI() {
  return (
    <>
      {/* <ParticlesBackground /> */}
      <div className="App">
        <Routes>
          {/* 外层 App.jsx 已经有 <Route path="/test/*" element={<MBTI />} />, 
              这里只写相对路径 */}
          <Route element={<ProtectedRoute />}>
            <Route path="test/home" element={<MindscapeTest />} />
            <Route path="test/mbti"  element={<MbtiTestPage />} />
          </Route>
        </Routes>
      </div>
    </>
  );
}

export default MBTI;
