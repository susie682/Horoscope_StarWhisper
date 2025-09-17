    import React from 'react';
    import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';
    import '../../styles/ZhouyiStyle/Zhouyi.css';

    const data = [
      { subject: 'Wood', A: 25, fullMark: 40 },
      { subject: 'Fire', A: 20, fullMark: 40 },
      { subject: 'Earth', A: 35, fullMark: 40 },
      { subject: 'Metal', A: 5, fullMark: 40 },
      { subject: 'Water', A: 15, fullMark: 40 },
    ];

    const FiveElementsChart = () => {
      return (
        <div className="zhouyicard five-elements-chart mb-5">
          <h4 className="text-center mb-4 text-lg text-gold">Five Elements Distribution (%)</h4>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
              <PolarGrid stroke="rgba(255, 255, 255, 0.3)" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#FFFFFF', fontSize: 14 }} />
              <PolarRadiusAxis angle={50} domain={[0, 40]} tick={{ fill: '#FFFFFF', fontSize: 10 }} />
              <Radar name="Distribution" dataKey="A" stroke="#FFD700" fill="rgba(255, 217, 0, 0.75)" fillOpacity={0.6} />
              <Tooltip
                contentStyle={{ backgroundColor: 'rgba(40, 30, 60, 0.8)', border: '1px solid #', borderRadius: '4px' }}
                labelStyle={{ color: '#FFD700' }}
                itemStyle={{ color: '#FFFFFF' }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      );
    };

    export default FiveElementsChart;