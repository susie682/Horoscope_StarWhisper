// src/components/Carousel.jsx
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Carousel.module.css';

const Carousel = () => {
  const navigate = useNavigate();

  const slides = [
    {
      image: '/carousel-one.jpg',
      caption: 'Harnessing Mars In Aries: How Each Zodiac Sign Can Leverage This Energetic Transit',
      buttonLabel: 'Find out more',
      link: '/carousel-one'
    },
    {
      image: '/carousel-two.jpg',
      caption: 'Astrological Insights: Finding Balance Amidst Celestial Currents',
      buttonLabel: 'Read Article',
      link: '/carousel-two'
    }
  ];

  const [current, setCurrent] = useState(0);

  // 自动轮播逻辑
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000); // 每4秒切换

    return () => clearInterval(interval); // 清除定时器
  }, [slides.length]);

  const nextSlide = () => setCurrent((current + 1) % slides.length);
  const prevSlide = () => setCurrent((current - 1 + slides.length) % slides.length);

  return (
    <div className={styles.carouselWrapper}>
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`${styles.slide} ${index === current ? styles.active : ''}`}
          style={{ backgroundImage: `url(${slide.image})` }}
        >
          {index === current && (
            <div className={styles.captionBox}>
              <h2>{slide.caption}</h2>
              <button onClick={() => navigate(slide.link)}>{slide.buttonLabel}</button>
            </div>
          )}
        </div>
      ))}
      <div className={styles.controls}>
        <button onClick={prevSlide}>&lt;</button>
        <button onClick={nextSlide}>&gt;</button>
      </div>
    </div>
  );
};

export default Carousel;
