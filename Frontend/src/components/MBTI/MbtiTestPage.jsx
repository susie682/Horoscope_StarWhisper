import React, { useState, useEffect } from "react";
import "../../styles/MBTIStyle/MbtiTestPage.css";
import ResultView from "./ResultView";

const MbtiTestPage = () => {
  const [questions, setQuestions] = useState([]);
  const [qi, setQi] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [mbtiResult, setMbtiResult] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Archetype 数据
  const archetypes = [
    { icon: "💡", title: "The Visionary",  desc: "Innovative thinkers who see possibilities everywhere" },
    { icon: "📖", title: "The Sage",      desc: "Wisdom seekers who value knowledge and truth" },
    { icon: "🎨", title: "The Creator",   desc: "Artistic souls who bring beauty into the world" },
    { icon: "🛡️", title: "The Guardian", desc: "Protective spirits who maintain harmony" },
  ];

  useEffect(() => {
    fetch("http://localhost:3003/questions")
      .then(res => res.json())
      .then(data => {
        setQuestions(data.questions || []);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, []);

  if (loading)  return <div className="loading">Loading questions...</div>;
  if (error || !questions.length) return <div className="error">Failed to load questions.</div>;

  const total = questions.length;
  const q = questions[qi];
  const progress = ((qi + 1) / total) * 100;

  const handleAnswer = scoreObj => {
    const a = [...answers];
    a[qi] = scoreObj;
    setAnswers(a);

    if (qi < total - 1) {
      setQi(qi + 1);
    } else {
      // 简化版 MBTI 计算
      const s = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
      a.forEach(ans =>
        ans && Object.entries(ans).forEach(([k, v]) => s[k] += v)
      );
      const type =
        (s.E >= s.I ? "E" : "I") +
        (s.S >= s.N ? "S" : "N") +
        (s.T >= s.F ? "T" : "F") +
        (s.J >= s.P ? "J" : "P");
      setMbtiResult(type.length === 4 ? type : "INFP");
      setShowResult(true);
    }
  };

  const retry = () => {
    setQi(0);
    setAnswers([]);
    setShowResult(false);
    setMbtiResult("");
    setError(false);
  };

  if (showResult) {
    return (
      <>
        <ResultView mbtiType={mbtiResult} onRetry={retry} />
        <div className="card result-reflect">
          <p>Thank you for completing the test 🌟</p>
          <p>We hope this helped you understand yourself better today.</p>
        </div>
      </>
    );
  }

  return (
    <main className="mbti-test-page">

      {/* ——— 新增：页面头部 Banner ——— */}
      <section className="page-header">
        <img
          src="/MBTI/archetype.jpg"
          alt="Discover Your Inner Archetype"
          className="page-header__img"
        />
        <h1 className="page-header__title">
          Discover Your Inner Archetype
        </h1>
        <p className="page-header__subtitle">
          Every choice uncovers a hidden part of you, guiding you
          through a mystical journey of self-discovery...
        </p>
      </section>

      {/* ——— 顶部两栏卡片 ——— */}
      <section className="hero-cards">
        <div className="card hero-card">
          <h2>MBTI Personality Test</h2>
          <p className="subtitle">Discover your true personality type</p>
          <div className="hero-image">
            <img src="/MBTI/mbti-image.png" alt="MBTI Illustration" />
          </div>
        </div>
        <div className="card hero-card">
          <span className="official-tag">Official Test</span>
          <h2>Myers–Briggs Type Indicator</h2>
          <p className="subtitle">
            The MBTI assessment identifies your psychological preferences in how you perceive the world and make decisions.
          </p>
          <div className="stats-grid">
            <div className="stat-card">
              <h3>16</h3>
              <span>Personality Types</span>
            </div>
            <div className="stat-card">
              <h3>{total}</h3>
              <span>Questions</span>
            </div>
            <div className="stat-card">
              <h3>~10</h3>
              <span>Minutes</span>
            </div>
            <div className="stat-card">
              <h3>100%</h3>
              <span>Detailed Report</span>
            </div>
          </div>
        </div>
      </section>

      {/* ——— 鼓励框 ——— */}
      <div className="card encouragement-card">
        <h3>You're doing great!</h3>
        <p>Only {total - qi - 1} questions to go. Your personality insight is unfolding...</p>
      </div>

      {/* ——— 问题卡片 ——— */}
      <div className="card question-card">
        <div className="progress-bar">
          <div className="progress" style={{ width: `${progress}%` }} />
        </div>
        <h3>Question {qi + 1} of {total}</h3>
        <p className="question-text">{q.question}</p>
        <ul className="options-list">
          {q.options.map((opt, i) => (
            <li key={i}>
              <button onClick={() => handleAnswer(opt.score)}>
                <span className="radio" /> {opt.text}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* ——— Archetype 四宫格 ——— */}
      <section className="archetype-section">
        <h2>Discover Your Archetype</h2>
        <div className="archetype-grid">
          {archetypes.map((a, i) => (
            <div key={i} className="archetype-card">
              <div className="icon">{a.icon}</div>
              <h3>{a.title}</h3>
              <p>{a.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ——— Benefits 两栏 ——— */}
      <section className="benefits-section">
        <div className="card">
          <h3>Why Take This Test?</h3>
          <ul>
            <li>Gain deep insights into your personality traits</li>
            <li>Understand your natural strengths and potential areas for growth</li>
            <li>Improve your relationships and communication style</li>
            <li>Make better career and life decisions aligned with your type</li>
          </ul>
        </div>
        <div className="card">
          <h3>What You'll Receive</h3>
          <ul>
            <li>Detailed personality type description</li>
            <li>Comprehensive analysis of your cognitive functions</li>
            <li>Personalized growth recommendations</li>
            <li>Career compatibility insights</li>
          </ul>
        </div>
      </section>

      {/* ——— 底部小图标 ——— */}
      <div className="security-icons">
        <div className="icon-item">🔒 256-bit Encryption</div>
        <div className="icon-item">🛡️ Privacy Protected</div>
        <div className="icon-item">📜 Certified Results</div>
      </div>
    </main>
  );
};

export default MbtiTestPage;
