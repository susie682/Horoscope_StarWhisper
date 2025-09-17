import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaStar, FaRegStar, FaUsers, FaPuzzlePiece, FaSmile } from 'react-icons/fa';
import styles from '../../styles/MBTIStyle/MindscapeTest.module.css';
import ParticlesBackground from './ParticlesBackground';

const MindscapeTest = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const testData = [
    { image: "/public/MBTI/DailyTest.png", type: "Daily Test", title: "Are you hopeful for a promotion this year?", popularity: 355 },
    { image: "/public/MBTI/daily test.jpeg", type: "Psychometric Test", title: "Test to see if you're depressed", },
    { image: "/public/MBTI/2.jpeg", type: "Psychometric Test", title: "Mental Health Tests",  popularity: 465 },
    { image: "/public/MBTI/3.jpeg", type: "Psychological Test", title: "Test Your Relationship Personality",  },
    { image: "/public/MBTI/4.jpeg", type: "Tarot Test", title: "Randomly select a tarot to determine this week's horoscope" },
    { image: "/public/MBTI/5.jpeg", type: "Tarot Test", title: "How the things you're anxious about will play out"}
  ];

  const filteredTests = activeFilter === 'All' ? testData : testData.filter(test => test.type === activeFilter);

  const features = [
    { icon: <FaUsers />, value: '100K+', label: 'Active Users' },
    { icon: <FaPuzzlePiece />, value: '50+', label: 'Fun Quizzes' },
    { icon: <FaSmile />, value: '99%', label: 'User Satisfaction' }
  ];

  return (
    <>
      <ParticlesBackground />

      <div className={styles.mindscapeTest}>
        {/* —— Hero Section —— */}
        <h1>Mindscape Test</h1>
        <p className="subtitle">Discover Your True Self</p>
        <div className={styles.hero}>
          <img src="/public/MBTI/mbti.jpg" alt="Type 16 Personality Test" />
          <div className={styles.heroContent}>
            <h2>Get Your Type 16 Personality</h2>
            <p>An Exciting Journey to Discover Type 16 Personality and Personal Growth</p>
            <Link to="/test/mbti" className={styles.heroButton}>Take the Test</Link>
          </div>
        </div>

        {/* —— Filter Tabs —— */}
        <div className={styles.filterTabs}>
          {['All', 'Daily Test', 'Psychometric Test', 'Tarot Test'].map(f => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={activeFilter === f ? styles.activeFilterBtn : styles.filterBtn}
            >
              {f}
            </button>
          ))}
        </div>

        {/* —— Test Cards —— */}
        <div className={styles.testGrid}>
          {filteredTests.map((test, i) => <TestCard key={i} {...test} />)}
        </div>

        {/* —— Feature Highlights —— */}
        <section className={styles.features}>
          {features.map((feat, idx) => (
            <div key={idx} className={styles.featureCard}>
              <div className={styles.featureIcon}>{feat.icon}</div>
              <h4 className={styles.featureValue}>{feat.value}</h4>
              <p className={styles.featureLabel}>{feat.label}</p>
            </div>
          ))}
        </section>

        {/* —— Testimonials —— */}
        <section className={styles.testimonials}>
          <h3>What People Are Saying</h3>
          <div className={styles.testimonialList}>
            <div className={styles.testimonialCard}>
              <p>“Mindscape really helped me understand myself better! I love the quizzes.”</p>
              <span>— Alex</span>
            </div>
            <div className={styles.testimonialCard}>
              <p>“The weekly horoscope quiz has become my Monday morning ritual.”</p>
              <span>— Jamie</span>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

const TestCard = ({ image, type, title, link, popularity = 0 }) => {
  const [favorited, setFavorited] = useState(false);
  const [count, setCount] = useState(popularity);

  const toggleFavorite = e => {
    e.preventDefault();
    e.stopPropagation();
    setFavorited(f => !f);
    setCount(c => (favorited ? c - 1 : c + 1));
  };

  return (
    <Link to={link} className={styles.testCard}>
      <img src={image} alt={title} />
      <div className={styles.cardContent}>
        <span className={styles.testType}>{type}</span>
        <h3 className={styles.cardTitle}>{title}</h3>
      </div>
      <button onClick={toggleFavorite} className={styles.favoriteBtn} aria-label={favorited ? 'Unfavorite' : 'Favorite'}>
        {favorited ? <FaStar /> : <FaRegStar />}<span className={styles.count}>{count}</span>
      </button>
    </Link>
  );
};

export default MindscapeTest;
