import React, { useState, useEffect } from 'react';
import '../../styles/ZhouyiStyle/BaziAnalysisCard.css';
import '../../styles/ZhouyiStyle/Zhouyi.css';
import { useZhouyiInfo } from './userZhouyiInfo';

const BaziAnalysisCard = () => {
      // —— 顶层 Hooks ——  
      const [activeTab, setActiveTab] = useState('Personality');
      const [suitableText, setSuitableText] = useState(null);
      const [loadingSuitable, setLoadingSuitable] = useState(false);
      const [errorSuitable, setErrorSuitable] = useState(null);

      // 深度分析相关 Hooks
      const [analysisRaw, setAnalysisRaw] = useState('');
      const [personality, setPersonality] = useState('');
      const [fate, setFate] = useState('');
      const [wealth, setWealth] = useState('');
      const [love, setLove] = useState('');
      const [loadingDeep, setLoadingDeep] = useState(false);
      const [errorDeep, setErrorDeep] = useState(null);

      const { entries } = useZhouyiInfo();

   // —— 构造 industries 推荐的 prompt ——  
   const promptIndustries = entries.length > 0
   ? (() => {
       const e = entries[0];
       const gender = String(e.gender).replace(/['"]/g, '');
       const elements = (e.industries_elements.mostRelatedElements || [])
         .map(el => String(el).replace(/['"]/g, ''))
         .join(', ');
       const tenGods = (e.industries_elements.mostRelatedTenGods || [])
         .map(god => String(god).replace(/['"]/g, ''))
         .join(', ');
       return `
你是一位精通周易五行与十神体系的国学智者，擅长根据五行属性与十神关系分析个人的职业倾向。  
请根据以下输入信息进行分析，并仅以英文格式输出一句话推荐，格式严格为：  
Suitable for xxx, xxx, xxx and other jobs that require yyyy  
不要输出任何多余文字。  

性别：${gender}  
五行最旺：${elements}  
十神组合：${tenGods}
       `.trim();
     })()
   : '';

 // —— 构造深度四块分析的 prompt ——  
 const promptDeep = entries.length > 0
    ? (() => {
        const e = entries[0];
        // 性别动态取
        const gender = String(e.gender).replace(/['"]/g, '');
        // 四柱八字由 gzyear, gzmonth, gzday, gzhour 拼接
        const pillars = [e.gzyear, e.gzmonth, e.gzday, e.gzhour]
          .map(item => String(item).replace(/['"]/g, ''))
          .join(' ');

        return `
你是一位精通周易五行与十神体系的国学智者，擅长根据八字分析个人性格，命运，财运，爱情。  
请根据以下输入信息进行分析，并以每个模块都不少于500字的英文格式输出，主语为 You，格式严格为：  
Personality:, Fate:, Wealth:, Love:  
不要输出任何多余文字。  

性别：${gender}  
四柱八字：${pillars}
        `.trim();
      })()
    : '';
// —— 第一次 useEffect：请求 industries 推荐 ——  
useEffect(() => {
  if (!entries.length) return;
  setLoadingSuitable(true);
  setErrorSuitable(null);

  fetch('http://localhost:3001/chat_simple', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message: promptIndustries }),
  })
    .then(res => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then(({ reply }) => {
      setSuitableText(reply);
      setLoadingSuitable(false);
    })
    .catch(err => {
      console.error('推荐请求失败:', err);
      setErrorSuitable(err.message);
      setLoadingSuitable(false);
    });
}, [entries, promptIndustries]);

// —— 第二次 useEffect：请求深度四块分析 ——  
useEffect(() => {
  if (!entries.length) return;
  setLoadingDeep(true);
  setErrorDeep(null);

  fetch('http://localhost:3001/chat_simple', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message: promptDeep }),
  })
    .then(res => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then(({ reply }) => {
      setAnalysisRaw(reply);
      setLoadingDeep(false);
    })
    .catch(err => {
      console.error('深度分析请求失败:', err);
      setErrorDeep(err.message);
      setLoadingDeep(false);
    });
}, [entries, promptDeep]);
// —— 第三次 useEffect：拆分四块并上传 ——  
useEffect(() => {
  if (!analysisRaw) return;

  const sections = analysisRaw
    .split(/\n{2,}/)
    .reduce((acc, block) => {
      const [label, ...rest] = block.split(':');
      acc[label.trim()] = rest.join(':').trim();
      return acc;
    }, {});

  setPersonality(sections.Personality || '');
  setFate(sections.Fate || '');
  setWealth(sections.Wealth || '');
  setLove(sections.Love || '');

  // 上传到后端保存
  fetch('http://localhost:3001/save_analysis', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      personality: sections.Personality || '',
      fate:        sections.Fate        || '',
      wealth:     sections.Wealth     || '',
      love:       sections.Love       || '',
    }),
  }).catch(err => console.error('保存失败:', err));
}, [analysisRaw]);

  // —— 渲染前的加载状态判断 ——  
  if (!entries.length) {
    return (
      <div className="zhouyicard bazi-analysis-card">
        Loading user data...
      </div>
    );
  }

  // 解构必要字段
  const { lucky, industries_elements, PartnerElements } = entries[0];

  // // 渲染函数
  // const renderContent = () => {
  //   switch (activeTab) {
  //     case 'Personality':
  //       return "You will be a little kinder and smarter, and you may have a greater interest in learning yourself...";
  //     case 'Fate':
  //       return "Fate analysis content goes here...";
  //     case 'Wealth':
  //       return "Wealth analysis content goes here...";
  //     case 'Love':
  //       return "Love analysis content goes here...";
  //     default:
  //       return "";
  //   }
  // };

  // 颜色映射
  const COLOR_MAP = {
    Cyan:     '#14C9C9',
    Green:    '#00B42A',
    Red:      '#A1151E',
    Purple:   '#551DB0',
    Yellow:   '#FADC19',
    Brown:    '#4D2D00',
    White:    '#FFFFFF',
    Gold:     '#F9CC45',
    Black:    '#000000',
    DarkBlue: '#001A4D'
  };

  return (
    <div className="zhouyicard bazi-analysis-card">
      <h4 className="bazi-analysis-title m-0">Bazi Analysis</h4>

      {/* Lucky Info Section */}
      <div className="lucky-info-container">
        <div className="lucky-item-Bazi">
          <span className="lucky-label">Lucky Color</span>
          <div className="flex items-center justify-center color-center gap-2">
            {lucky.colors.map(col => {
              const bg = COLOR_MAP[col] || col;
              return (
                <div
                  key={col}
                  className="lucky-color-dot"
                  style={{ backgroundColor: bg }}
                />
              );
            })}
          </div>
        </div>
        <div className="lucky-item-Bazi">
          <span className="lucky-label">Lucky Direction</span>
          <div className="lucky-direction">
            {lucky.directions.map(dir => (
              <span key={dir} className="lucky-direction-text">
                {dir}
              </span>
            ))}
          </div>
        </div>
        <div className="lucky-item-Bazi">
          <span className="lucky-label">Lucky Number</span>
          <div className="flex items-center justify-center gap-2 mt-2">
            {lucky.numbers.map(num => (
              <div key={num} className="lucky-number-box">
                {num}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Suitable Industries Section */}
      <div className="suitable-industries-container">
        <h5 className="suitable-industries-title">Suitable industries:</h5>
        {loadingSuitable && <p>加载中……</p>}
        {errorSuitable && <p className="error">错误：{errorSuitable}</p>}
        {!loadingSuitable && !errorSuitable && suitableText && (
          <p className="suitable-industries-text">{suitableText}</p>
        )}
      </div>

      {/* Partner Elements Section */}
      <div className="partner-elements-container">
        <h5 className="partner-elements-title">Partner Elements:</h5>
        <p className="partner-elements-text">
          Suitable for people with the most {PartnerElements.join('、')} elements.
        </p>
      </div>

      {/* Tabs Section */}
      <div className="tabs-container-analysis">
        {['Personality', 'Fate', 'Wealth', 'Love'].map(tab => (
          <button
            key={tab}
            className={`tab-button-analysis ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="tab-content-analysis">
        {activeTab === 'Personality' && (
          <div className="analysis-section">
            {loadingDeep ? <p>Loading…</p> : errorDeep ? <p className="error">Error: {errorDeep}</p> : <p className="analysis-section-text">{personality}</p>}
          </div>
        )}
        {activeTab === 'Fate' && (
          <div className="analysis-section">
            <p className="analysis-section-text">{fate}</p>
          </div>
        )}
        {activeTab === 'Wealth' && (
          <div className="analysis-section">
            <p className="analysis-section-text">{wealth}</p>
          </div>
        )}
        {activeTab === 'Love' && (
          <div className="analysis-section">
            <p className="analysis-section-text">{love}</p>
          </div>
        )}
      </div>

    </div>
  );
};

export default BaziAnalysisCard;
