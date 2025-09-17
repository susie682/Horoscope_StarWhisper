// AuthContext.js
import React, { createContext, useContext, useState, useEffect } from 'react';

// 创建 AuthContext，用于存储用户认证信息，如用户信息和登录状态，返回token给后端
const AuthContext = createContext();

// 提供 AuthContext 的组件，用于包裹应用程序的根组件，这样所有子组件都可以访问 AuthContext
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("user");
    return stored ? JSON.parse(stored) : null;
  });
  const [token, setToken] = useState(localStorage.getItem("token") || null); // 存储 token

  // 检查本地存储中的 token，初始化用户状态
  useEffect(() => {
    const token = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');
    setToken(token);
    if (token && storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setToken(token);
  }, []);

  // 登录函数
  const login = async (userData, token) => {
    const fullUser = { ...userData, token }; // 把 token 合并进 user

    // 可选：检查是否含有 nickName，如果没有可以设置为空字符串或其他默认值
    if (!fullUser.nickName) {
      fullUser.nickName = ''; // 或者 fullUser.nickName = fullUser.firstName;
    }
    console.log("登录成功，用户信息：", fullUser);
    console.log("登录成功，token：", token);
    localStorage.setItem('token', token);// 将 token 存储到本地
    localStorage.setItem('email', userData.email);        // 新增
    localStorage.setItem('firstName', userData.firstName); // 可选

    try {
      // 尝试获取完整 profile（含 nickName）
      const res = await fetch(`/api/user_profile/${userData.email}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      if (res.ok) {
        const profile = await res.json();
        fullUser.nickName = profile.nickName || ''; // ⚠️ 更新 nickName
      }
    } catch (err) {
      console.error("⚠️ 获取用户 profile 失败：", err);
    }

    localStorage.setItem('user', JSON.stringify(fullUser));// 将用户信息存储到本地
    setUser(fullUser);// 更新用户状态
    setToken(token);// 更新 token 状态
  };

  // 登出函数
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setToken(null);
    console.log("退出后查看token：", token);
    console.log("登出成功");
  };

  return (
    console.log("AuthProvider 组件被渲染了！"),
    console.log("AuthProvider 里的 token:", token),
    <AuthContext.Provider value={{ user, token, login, logout, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};

// 自定义 Hook，方便在组件中使用 AuthContext
export const useAuth = () => useContext(AuthContext);
