import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styles from './Header.module.css';
import { useAuth } from '../context/AuthContext.jsx'; // 引入 AuthContext
import { useLocation } from 'react-router-dom';

const Header = () => {
  const { user, logout } = useAuth(); // 使用 AuthContext 中的用户信息和登出函数
  const navigate = useNavigate(); // 用于导航
  const [dropdownOpen, setDropdownOpen] = useState(false); // 控制下拉开关
  const [weatherInfo, setWeatherInfo] = useState({ city: '', weather: '' });
  const location = useLocation(); // 获取当前路径

  useEffect(() => {
    setDropdownOpen(false); // 每次路由变更就收起下拉菜单
  }, [location.pathname]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    console.log('天气Token:', token); // 打印 token 以便调试
    if (!user || !token) {
      setWeatherInfo({ city: '', weather: '' }); // 登出后清空天气
      return;
    }

    fetch('http://localhost:3010/user-weather', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        console.log('Weather data:', data);
        setWeatherInfo({
          city: data.city || 'City',
          weather: data.weather || 'Weather',
        });
      })
      .catch((err) => {
        console.error('Failed to fetch weather:', err);
      });
  }, [user]);

  const handleLogout = () => {
    console.log('Logging out...');
    setWeatherInfo({ city: '', weather: '' }); //  立即清除天气信息
    navigate('/logout'); // 返回登录页 // 清除 localStorage 和上下文状态
    
  };

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  return (
    //  修改：增加 headerWrapper 外层容器
    <div className={styles.headerWrapper}>
      <header className={styles.header}>
        {/* 左侧：Logo图片和文字并列 */}
        <div className={styles.logoSection}>
          <img src="/logo_whisper.png" alt="StarWhisper logo" className={styles.logoImg} />
          <Link to="/" className={styles.logoText}>StarWhisper</Link>
          {/* 显示用户城市和天气 */}
          <div className={styles.weatherSection}>
            <span className={styles.city}>{weatherInfo.city}</span>
            <span className={styles.weather}>{weatherInfo.weather}</span>
          </div>
        </div>

        

        {/* 中右侧内容：nav + profile 登录按钮组合 */}
        <div className={styles.rightSection}>
          <nav className={styles.nav}>
            <ul>
              <li><Link to="/home">Home</Link></li>
              <li className={styles.dropdown}>
                <span>
                  Horoscope Analysis <span className={styles.arrow}>▾</span>
                </span>
                <div className={styles.dropdownContent}>
                  <Link to="/horoscope">Western Horoscope</Link>
                  <Link to="/Zhouyi">Chinese Horoscope</Link>
                </div>
              </li>
              <li><Link to="/FateAI">FateAI</Link></li>
              <li><Link to="/test/home">MBTI Test</Link></li>
              <li><Link to="/forum">Forum</Link></li>
            </ul>
          </nav>

          {/* 根据用户登录状态显示不同的内容 */}
          {user ? (
            <div className={styles.profileContainer}>
              <div className={styles.avatarWrapper} onClick={toggleDropdown}>
                <img src="/avatar.jpg" alt="User Avatar" className={styles.avatar} />
                <span className={styles.userName}>
                  {user?.nickName ? user.nickName : user?.firstName}
                </span>
              </div>

              {dropdownOpen && (
                <div className={styles.dropdownMenu}>
                  <Link to="/edit-profile">Edit Profile</Link>
                  <button onClick={handleLogout} className={styles.logoutBtn}>Log Out</button>
                </div>
              )}
            </div>
          ) : (
            <div className={styles.authButtons}>
              <Link to="/login" className={styles.loginBtn}>Log In</Link>
              <Link to="/signup" className={styles.signupBtn}>Sign Up</Link>
            </div>
          )}
          

        </div>

        
      </header>
    </div>
  );
};

export default Header;
