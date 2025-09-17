import React, { useRef } from "react";
import html2canvas from "html2canvas";
import styles from "../../styles/MBTIStyle/ResultView.module.css";
import mbtiInfo from "../../data/mbtiInfo";

const ResultView = ({ mbtiType, onRetry }) => {
  const info = mbtiInfo[mbtiType?.toUpperCase()];
  const posterRef = useRef();


  if (!info) return <p>没有找到该类型的说明。</p>;

  const handleDownload = async () => {
    const canvas = await html2canvas(posterRef.current);
    const url = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = url;
    a.download = `${mbtiType}_MBTI.png`;
    a.click();
  };

  return (
    <div className={styles.resultPage} ref={posterRef}>
      {/* —— 头像独立悬浮 —— */}
      <img src={info.image} alt={info.name} className={styles.avatar} />
  
      {/* —— 标题卡片 —— */}
      <header className={styles.header}>
        <h1 className={styles.typeTitle}>{info.title}</h1>
        <p className={styles.typeTagline}>{info.tagline}</p>
      </header>

      {/* —— 四宫格卡片 —— */}
      <section className={styles.cardGrid}>
  <div className={styles.card}>
    <h2>core of personality</h2>
    <p>{info.deepDesc}</p>
  </div>

  <div className={styles.card}>
    <h2>Growing Up Advice</h2>
    <ul>
      {info.tips.map((tip, i) => <li key={i}>{tip}</li>)}
    </ul>
  </div>

 
<div className={`${styles.card} ${styles.cardLong}`}>
  <h2>Ideal Relationship Match</h2>
  <ul>
    {info.friendMatches.map((f, i) => (
      <li key={i}>
        <strong>{f.type}</strong>：{f.reason}
      </li>
    ))}
  </ul>
</div>


  {/* 特别高亮的情绪饮品卡 */}
  <div className={`${styles.card} ${styles.cardEmotion}`}>
    <h2>What do you drink for you?</h2>
    <div className={styles.drink}>
      <span className={styles.drinkIcon}>{info.drink.icon}</span>
      <div className={styles.drinkText}>
        <p><strong>{info.drink.name}</strong></p>
        <p>{info.drink.desc}</p>
      </div>
    </div>
  </div>
</section>


      {/* —— 按钮组 —— */}
      <div className={styles.buttonGroup}>
        <button className={styles.retryButton} onClick={onRetry}>
        Test it again
        </button>
        <button className={styles.downloadButton} onClick={handleDownload}>
        Download Poster
        </button>
      </div>
    </div>
  );
};

export default ResultView;
