import React from 'react';
import styles from './FateAISection.module.css';
import { useNavigate } from 'react-router-dom';

const FateAISection = () => {
  const navigate = useNavigate();

  const handleMore = () => {
    const token = localStorage.getItem('token');

    if (token) {
      // 用户已登录，直接跳转到 MBTI 页面
      navigate('/FateAI');
    } else {
      // 用户未登录，先跳转到登录页，并携带跳转意图
      navigate('/login', { state: { from: '/FateAI' } });
    }
  };

  return (
    <section className={styles.fateAISection}>
      {/* Title and Subtitle */}
      <div className={styles.header}> 
        <h2 className={styles.title}>FateAI</h2>
        <p className={styles.subtitle}>Let us help you plan your life and make decisions</p>
      </div>

      {/* Cards Container */}
      <div className={styles.cardContainer}>
        {/* Life Planning */}
        <div className={`${styles.card} ${styles.cardLarge}`}>
          <div className={styles.textBlock}>
            <span className={styles.label}>Astrological, Birthdate, MBTI</span>
            <h3 className={styles.cardTitle}>Explore Life Planning</h3>
            <p className={styles.cardDesc}>Get accurate forecasts and analytics</p>
            <button className={styles.cardButton} onClick={handleMore}>More ➝</button>
          </div>
          <img src="/life-planning.png" alt="Life Planning" className={styles.rightImage} />
        </div>

        {/* Decision Making */}
        <div className={`${styles.card} ${styles.cardSmall}`}>
          <div className={styles.textBlock}>
            <span className={styles.label}>Tarot, Bagua, Book of Answers</span>
            <h3 className={styles.cardTitle}>Decision Making</h3>
            <p className={styles.cardDesc}>Let us provide you with the answers</p>
            <button className={styles.cardButton} onClick={handleMore}>Start ➝</button>
          </div>
          <img src="/decision-making.png" alt="Decision Making" className={styles.bottomImage} />
        </div>

        {/* Relationship Analysis */}
        <div className={`${styles.card} ${styles.cardSmall}`}>
          <div className={styles.textBlock}>
            <span className={styles.label}>Astrological, Bazi compatibility, Dream interpretation</span>
            <h3 className={styles.cardTitle}>Relationship Analysing</h3>
            <p className={styles.cardDesc}>Provide guidance for any relationship you have</p>
            <button className={styles.cardButton} onClick={handleMore}>Ask ➝</button>
          </div>
          <img src="/relationship-analysis.png" alt="Relationship Analysis" className={styles.bottomImage} />
        </div>
      </div>
    </section>
  );
};

export default FateAISection;
