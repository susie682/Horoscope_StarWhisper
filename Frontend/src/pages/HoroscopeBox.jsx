import React, { useEffect, useState, useRef } from 'react';
import '../styles/HoroscopeStyle/HoroscopeBox.css';
import { useAuth } from "../context/AuthContext.jsx";
import { motion } from 'framer-motion'; // Import framer-motion for smoother animations

const HoroscopeBox = ({ userId, type = 'daily' }) => {
  const [horoscope, setHoroscope] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { token, user } = useAuth(); // Get token and user from AuthContext
  const boxRef = useRef(null);
  
  // Use provided userId or get from auth context or localStorage as fallback
  const email = userId || (user ? user.email : localStorage.getItem('email'));

  // Effect for creating starry background particles
  useEffect(() => {
    if (boxRef.current && !loading) {
      const box = boxRef.current;
      const width = box.offsetWidth;
      const height = box.offsetHeight;
      
      // Create between 12-20 random stars
      const starCount = Math.floor(Math.random() * 8) + 12;
      
      for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        
        // Random position
        const x = Math.random() * width;
        const y = Math.random() * height;
        
        // Random size between 1-3px
        const size = Math.random() * 2 + 1;
        
        // Random animation duration between 3-7s
        const duration = Math.random() * 4 + 3;
        const delay = Math.random() * 2;
        
        star.style.cssText = `
          position: absolute;
          width: ${size}px;
          height: ${size}px;
          background: white;
          opacity: ${Math.random() * 0.5 + 0.3};
          left: ${x}px;
          top: ${y}px;
          border-radius: 50%;
          box-shadow: 0 0 ${size * 2}px ${size}px rgba(255, 255, 255, 0.3);
          animation: twinkle ${duration}s ease-in-out ${delay}s infinite;
          z-index: 0;
        `;
        
        box.appendChild(star);
      }
      
      // Cleanup
      return () => {
        const stars = box.querySelectorAll('.star');
        stars.forEach(star => star.remove());
      };
    }
  }, [loading, horoscope]);

  useEffect(() => {
    const fetchHoroscope = async () => {
      if (!email) {
        setError("No user email available for horoscope.");
        setLoading(false);
        return;
      }
      
      // Use token from context or localStorage as fallback
      const authToken = token || localStorage.getItem('token');
      
      try {
        setLoading(true); // Ensure loading is true before fetch
        // Configure request with authentication header if token exists
        const headers = {};
        if (authToken) {
          headers['Authorization'] = `Bearer ${authToken}`;
        }
        
        const response = await fetch(`/api/horoscope/details?email=${encodeURIComponent(email)}`, {
          headers
        });
        
        if (!response.ok) {
          const text = await response.text();
          throw new Error("Server returned an error: " + text);
        }
        const data = await response.json();
        // ✅ 设置默认值，防止字段未定义导致渲染出错
        setHoroscope({
          mood: data.mood || [],
          luckyNumber: data.luckyNumber || '',
          luckyColor: data.luckyColor || '',
          luckyFood: data.luckyFood || '',
          doThings: data.doThings || [],
          dontThings: data.dontThings || [],
          scores: data.scores || { love: 0, wealth: 0, career: 0, health: 0 },
          overall: data.overall || [],
          zodiacSign: data.zodiacSign || 'Zodiac'
        });
      } catch (err) {
        setError(err.message);
        console.error("Error fetching horoscope:", err);
      } finally {
        setLoading(false);
      }
    };

    if (email) {
      fetchHoroscope();
    } else {
      setError("No user email available for horoscope.");
      setLoading(false);
    }
  }, [email, token, user]);

  // Animation variants for Framer motion
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.6,
        ease: [0.6, 0.05, 0.01, 0.99]
      }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  // Display states
  if (loading) {
    return (
      <div className="horoscope-box loading">
        {/* Loading animation gets added via CSS ::before and ::after */}
      </div>
    );
  }
  
  if (!email) {
    return (
      <motion.div 
        className="horoscope-box error"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <h2>Login Required</h2>
        <p>Please log in to view your personalized horoscope forecast</p>
      </motion.div>
    );
  }
  
  if (error) {
    return (
      <motion.div 
        className="horoscope-box error"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <h2>Error Reading the Stars</h2>
        <p>{error}</p>
      </motion.div>
    );
  }
  
  if (!horoscope || typeof horoscope !== 'object') {
    return (
      <motion.div 
        className="horoscope-box error"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <h2>Cosmic Interference</h2>
        <p>Unable to interpret your horoscope data at this time</p>
      </motion.div>
    );
  }

  const { mood, luckyNumber, luckyColor, luckyFood, doThings, dontThings, scores, overall, zodiacSign } = horoscope;

  // Calculate the overall score - ensure all values exist first
  const overallScore = Math.round(
    ((scores.love || 0) + (scores.wealth || 0) + (scores.career || 0) + (scores.health || 0)) / 4
  );

  return (
    <motion.div 
      className="horoscope-box"
      ref={boxRef}
      initial="hidden"
      animate="visible"
      variants={fadeInUp}
    >
      {/* Global twinkle animation for stars */}
      <style>
        {`
          @keyframes twinkle {
            0%, 100% { opacity: 0.3; transform: scale(1); }
            50% { opacity: 0.8; transform: scale(1.2); }
          }
        `}
      </style>
      
      <div className="horoscope-header">
        <h2>{type.toUpperCase()} HOROSCOPE • {zodiacSign.toUpperCase()}</h2>
        <div className="horoscope-score">{overallScore}</div>
      </div>

      <motion.p 
        className="mood"
        variants={fadeInUp}
      >
        {Array.isArray(mood) ? mood.join(' ') : 'A celestial message awaits in the stars today'}
      </motion.p>

      <motion.div 
        className="lucky-section"
        variants={fadeInUp}
      >
        <div className="lucky-item">
          <p className="label">Lucky Color</p>
          <p style={{ color: luckyColor.toLowerCase() }}>{luckyColor}</p>
        </div>
        <div className="lucky-item">
          <p className="label">Lucky Number</p>
          <p>{luckyNumber}</p>
        </div>
        <div className="lucky-item">
          <p className="label">Lucky Food</p>
          <p>{luckyFood}</p>
        </div>
      </motion.div>

      <motion.div 
        className="advice-grid"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <motion.div className="advice-card" variants={fadeInUp}>
          <p className="advice-label">✅ Recommendations</p>
          <ul>
            {doThings.map((item, i) => (
              <motion.li 
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 + 0.3 }}
              >
                {item}
              </motion.li>
            ))}
          </ul>
        </motion.div>
        <motion.div className="advice-card" variants={fadeInUp}>
          <p className="advice-label">❌ Avoid</p>
          <ul>
            {dontThings.map((item, i) => (
              <motion.li 
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 + 0.3 }}
              >
                {item}
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </motion.div>

      <motion.div 
        className="scores"
        variants={fadeInUp}
      >
        {['love', 'wealth', 'career', 'health'].map((key, index) => (
          <motion.div 
            key={key} 
            className="score-bar"
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ delay: index * 0.1 + 0.5, duration: 0.8 }}
          >
            <span>{key}</span>
            <div className="bar-bg">
              <div 
                className="bar-fill" 
                style={{ width: `${scores[key]}%` }}
              ></div>
            </div>
            <span>{scores[key]}%</span>
          </motion.div>
        ))}
      </motion.div>

      <motion.div 
        className="overall-section"
        variants={fadeInUp}
      >
        <p className="overall-label">🌟 Overall</p>
        <p className="overall-text">{Array.isArray(overall) ? overall.join(' ') : 'Your cosmic energy flows with the universe today. Trust your intuition and embrace the opportunities that come your way.'}</p>
      </motion.div>
    </motion.div>
  );
};

export default HoroscopeBox;













