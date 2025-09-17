// src/pages/LogOut.jsx
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx'; // ✅ 引入 AuthContext

const LogOut = () => {
  const navigate = useNavigate();
  const { logout } = useAuth(); // ✅ 获取 logout 方法

  useEffect(() => {
    console.log('🔒 Logging out...');
    logout(); // ✅ 执行登出逻辑：清除 localStorage + 重置状态
    console.log('🔒 Logged out successfully');
    navigate('/login'); // ✅ 跳转到登录页
  }, [logout, navigate]);

  return null; // 不显示任何内容
};

export default LogOut;
