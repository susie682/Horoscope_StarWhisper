import React from 'react';
import styles from './MBTITestSection.module.css';
import { useNavigate } from 'react-router-dom';

const MBTITestSection = () => {
  const navigate = useNavigate();

  const handleLearnMore = () => {
    const token = localStorage.getItem('token');

    if (token) {
      // 用户已登录，直接跳转到 MBTI 页面
      navigate('/test/home');
    } else {
      // 用户未登录，先跳转到登录页，并携带跳转意图
      navigate('/login', { state: { from: '/test/home' } });
    }
  };

  return (
    <div className={styles.mbtiWrapper}>
      {/* 标题区 */}
      <div className={styles.headerBox}>
        <h2 className={styles.title}>Discover Your Personality</h2>
        <p className={styles.subtitle}>
          Take the MBTI test to gain insights into your personality and unlock your full potential.
        </p>
      </div>

      {/* ✅ 图片区 */}
      <div className={styles.imageBox}>
        <img
          src="/mbti.png" // 此图片在 public 文件夹中
          alt="MBTI Types Overview"
          className={styles.mbtiImage}
        />
        <button className={styles.learnMoreBtn} onClick={handleLearnMore}>Learn More</button>
      </div>
    </div>
  );
};

export default MBTITestSection;
