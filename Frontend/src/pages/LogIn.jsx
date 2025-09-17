// src/pages/Login.jsx
import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom'; //  添加 useLocation

import { useAuth } from '../context/AuthContext.jsx'; // 引入 AuthContext
import styles from '../styles/SusieStyles/Login.module.css'; // 引入 CSS 模块

const Login = () => {
  console.log('Login component rendered');
  const { login } = useAuth(); // 正确使用 context
  const [form, setForm] = useState({ email: '', password: '' });
  const navigate = useNavigate();
  const location = useLocation(); // 获取 location 对象
  const from = location.state?.from || '/home'; // 登录后的目标页面，默认是 /home


  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });


      //首先检查是否为 JSON 响应
      const contentType = res.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
          throw new Error('Invalid response format');
      }
      const data = await res.json();
      if (res.ok) {
        
        //将从后端获取的 JWT token 存入浏览器的本地存储 localStorage 中
        //localStorage.setItem('token', data.token);
        //将当前用户的名字存入本地，用于前端页面展示
        //localStorage.setItem('firstName', data.firstName);]
        
        
        //调用 AuthContext 提供的 login() 函数，将用户信息和 token 存入 React 全局状态，这样：
        //登录状态可供多个组件共享（如 Header.jsx 中判断是否显示头像）
        //页面刷新后，AuthProvider 中的 useEffect() 也能从 localStorage 恢复状态（做登录状态持久化）
        login({ firstName: data.firstName, email: form.email, token: data.token},data.token); 
        
        console.log("登录成功，开始查 profile");

        // 新增这一步：检测是否已有 Horoscope Profile
        const profileRes = await fetch(`/api/user_profile/${form.email}`, {
            headers: {
            Authorization: `Bearer ${data.token}`
            }
        });

        console.log("Profile check status:", profileRes.status);

        if (profileRes.status === 404) {
            navigate('/create-horoscope-profile', { state: { email: form.email } }); //  跳转去填写
        } else {
            // 已有 profile，跳转到原始意图页面
            navigate(from);
        }
        
      } else {
        alert(data.message);
      }
    } catch (err) {
      console.error('登录失败:', err);
    }
  };

  return (
    <div className={styles.loginWrapper}>
      <div className={styles.loginContent}>
        <div className={styles.loginBox}>
          <h2>Welcome Back</h2>
          <form onSubmit={handleSubmit}>
            <input
              className={styles.input}
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="email"
              required
              autoComplete="off" /* 禁止自动补全 */
            />
            <input
              className={styles.input}
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              placeholder="password"
              required
              autoComplete="off" /* 禁止自动补全 */
            />
            <button type="submit" className={styles.button}>LogIn</button>
          </form>
        </div>
      </div>
      
    </div>
  );
};

export default Login;
