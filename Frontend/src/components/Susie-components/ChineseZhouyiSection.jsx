// src/components/ChineseZhouyiSection.jsx
import React from 'react';
import styles from './ChineseZhouyiSection.module.css';
import FiveElementsChart from './FiveElementsChart.jsx';
import { useNavigate } from 'react-router-dom';

const ChineseZhouyiSection = () => {
  const navigate = useNavigate();

  const handleMore = () => {
    const token = localStorage.getItem('token');

    if (token) {
      // 用户已登录，直接跳转到 MBTI 页面
      navigate('/Zhouyi');
    } else {
      // 用户未登录，先跳转到登录页，并携带跳转意图
      navigate('/login', { state: { from: '/Zhouyi' } });
    }
  };
  
  return (
    <section className={styles.zhouyiSection}>
      <div className={styles.container}>
        {/* 左侧文字介绍 */}
        <div className={styles.textSection}>
          <h2>Chinese Zhouyi</h2>
          <p>
            The Zhouyi, also known as the I Ching or Book of Changes, is one of the oldest classic Chinese texts.
            It is a foundational work of Chinese philosophy and cosmology, offering deep insights into the dynamics
            of change and balance in the universe. Central to Zhouyi is the concept of Yin and Yang and the
            interrelation of the Five Elements: Wood, Fire, Earth, Metal, and Water.
          </p>
          <div className={styles.moreButton} onClick={handleMore}>
            More
          </div>
        </div>

        {/* 右侧五行图表 */}
        <div className={styles.chartSection}>
          <FiveElementsChart />
        </div>

        
      </div>
    </section>
  );
};

export default ChineseZhouyiSection;
