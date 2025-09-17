import React from 'react';
import '../../styles/ZhouyiStyle/SolarTermsCard.css';
import '../../styles/ZhouyiStyle/Zhouyi.css';
import { useZhouyiInfo } from './userZhouyiInfo'

    // 1. 二十四节气中→英映射
    const solarTermTrans = {
      '立春':   'Beginning of Spring',
      '雨水':   'Rain Water',
      '惊蛰':   'Awakening of Insects',
      '春分':   'Spring Equinox',
      '清明':   'Pure Brightness',
      '谷雨':   'Grain Rain',
      '立夏':   'Beginning of Summer',
      '小满':   'Grain Full',
      '芒种':   'Grain in Ear',
      '夏至':   'Summer Solstice',
      '小暑':   'Slight Heat',
      '大暑':   'Great Heat',
      '立秋':   'Beginning of Autumn',
      '处暑':   'End of Heat',
      '白露':   'White Dew',
      '秋分':   'Autumn Equinox',
      '寒露':   'Cold Dew',
      '霜降':   'Frost Descent',
      '立冬':   'Beginning of Winter',
      '小雪':   'Light Snow',
      '大雪':   'Great Snow',
      '冬至':   'Winter Solstice',
      '小寒':   'Slight Cold',
      '大寒':   'Great Cold'
    }
    
    function translateSolarTerm(term) {
      return solarTermMap[term] || term
    }
    
    const SolarTermsCard = () => {
      const { entries} = useZhouyiInfo()

      if (!entries.length) return <div className="zhouyicard solar-terms-card">Loading...</div>
      const { prevJQName, nextJQName } = entries[0]

      const prevJQEng = solarTermTrans[prevJQName] || prevJQName
      const nextJQEng = solarTermTrans[nextJQName] || nextJQName

      console.log('prevJQName', prevJQEng)
      console.log('nextJQName', nextJQEng)

      return (
        <div className="zhouyicard solar-terms-card overflow-hidden mb-5">
          <h3 className="solar-terms-title text-gold text-center m-0">24 solar terms</h3>
          <div className="flex">
            <div className="term-section left-rounded-corner backgroundImage" style={{ backgroundImage: `url('public/Zhouyi/solarterms/${prevJQEng}.png')` }}>
              <div className="term-overlay grid">
                <p className="text-xs opacity-75 text-left m-0" >Before birth:</p>
                <p className="font-bold text-lg m-0">{prevJQEng}</p>
              </div>
            </div>
            <div className="term-section beginning-autumn" style={{ backgroundImage: `url('public/Zhouyi/solarterms/${nextJQEng}.png')` }}>
               <div className="term-overlay grid">
                <p className="text-xs opacity-75 text-left m-0">After Birth:</p>
                <p className="font-bold text-lg m-0">{nextJQEng}</p>
              </div>
            </div>
          </div>
        </div>
      );
    };

    export default SolarTermsCard;