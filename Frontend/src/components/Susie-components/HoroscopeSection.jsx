// ✅ src/components/HoroscopeSection.jsx
import React, { useEffect, useState } from 'react';
import styles from './HoroscopeSection.module.css';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const HoroscopeSection = () => {
  const navigate = useNavigate();
  const [data, setData] = useState({
    zodiac: 'LEO',
    score: 92.5,
    summary: 'A balanced day with positive trends in love, career, and finances; health requires mindful attention.',
    categories: {
      career: { score: 80, desc: 'Career prospects are promising with opportunities for growth and support.' },
      wealth: { score: 99, desc: 'Financial outlook is positive; exercise prudent spending habits.' },
      health: { score: 95, desc: 'Health is stable; remain attentive to respiratory concerns and maintain wellness.' },
      love: { score: 75, desc: 'Love prospects are favorable; seize opportunities to deepen connections.' }
    }
  });

  useEffect(() => {
    const token = localStorage.getItem('token');
    const email = localStorage.getItem('email');
    if (!token || !email) {
      console.warn("⛔ Token or email missing. Skipping horoscope fetch.");
      return;
    }

    console.log("📩 Email:", email);
    console.log("🔐 Token:", token);

    axios
      .get(`/api/horoscope/details?email=${encodeURIComponent(email)}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then((res) => {
        const {
          scores = {},
          overall = [],
          luckyColor,
          wisdomSentences = {},
          zodiacSign = ''
        } = res.data;

        setData({
          zodiac: zodiacSign || 'ZODIAC',
          score: Math.round(
            (scores.love + scores.career + scores.wealth + scores.health) / 4
          ),
          summary: overall.join(' ') || '',
          categories: {
            career: { score: scores.career || 0, desc: wisdomSentences.career || '' },
            wealth: { score: scores.wealth || 0, desc: wisdomSentences.wealth || '' },
            health: { score: scores.health || 0, desc: wisdomSentences.health || '' },
            love: { score: scores.love || 0, desc: wisdomSentences.love || '' }
          }
        });
      })
      .catch((err) => {
        console.error("❌ Failed to fetch horoscope details:", err);
      });
  }, []);

  const handleMore = () => {
    const token = localStorage.getItem('token');
    if (token) {
      navigate('/horoscope');
    } else {
      navigate('/login', { state: { from: '/horoscope' } });
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.leftColumn}>
        <div className={styles.title}>Western Horoscope</div>
        <div className={styles.leoRow}>
          <div className={styles.leoTitle}>{data.zodiac}</div>
          <div className={styles.leoScore}>{data.score}</div>
          <div className={styles.leoSummary}>{data.summary}</div>
        </div>

        <div className={styles.cardsGrid}>
          {Object.entries(data.categories).map(([key, value]) => (
            <div className={styles.card} key={key}>
              <div className={styles.cardTitle}>{key.toUpperCase()}</div>
              <div className={styles.cardScore}>{value.score}/100</div>
              <div className={styles.cardDesc}>{value.desc}</div>
            </div>
          ))}
        </div>

        <div className={styles.moreButton} onClick={handleMore}>More</div>
      </div>

      <div className={styles.imageContainer}>
        <img src={`/${data.zodiac}.png`.toLowerCase()} alt={`${data.zodiac} Horoscope`} />
      </div>
    </div>
  );
};

export default HoroscopeSection;
