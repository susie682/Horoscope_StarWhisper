// src/pages/Home.jsx
import React from 'react';
import Header from '../header/Header.jsx';
import styles from '../styles/SusieStyles/Home.module.css';
import Carousel from '../components/Susie-components/Carousel.jsx'; // 轮播图组件
import HoroscopeSection from '../components/Susie-components/HoroscopeSection.jsx';
import FateAISection from '../components/Susie-components/FateAISection.jsx';
import MBTITestSection from '../components/Susie-components/MBTITestSection.jsx';
import ChineseZhouyiSection from '../components/Susie-components/ChineseZhouyiSection.jsx';


const Home = () => {
  return (
    <>
      <div className={styles.homeWrapper}>
      {/* 第1部分：轮播图 */}
      <section className={styles.carouselSection}>
        <Carousel />
      </section>

      {/* 第2部分：Horoscope 分析 */}
      <HoroscopeSection />

      {/* 第3部分：周易五行分析 */}
      <ChineseZhouyiSection />

      {/* 第4部分：FateAI */}
      <FateAISection />
 

      {/* 第5部分：MBTI 测试 */}
      <MBTITestSection />
      
    </div>
    </>
  );
};

export default Home;
