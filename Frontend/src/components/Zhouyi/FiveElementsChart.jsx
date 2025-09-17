import React from 'react';
    import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';
    import '../../styles/ZhouyiStyle/Zhouyi.css';
    import { useZhouyiInfo } from './userZhouyiInfo'
    import { HelpCircle } from 'lucide-react'

    const iconMap = {
      Wood:  'public/Zhouyi/fiveelements/Wood.png',
      Fire:  'public/Zhouyi/fiveelements/Fire.png',
      Earth: 'public/Zhouyi/fiveelements/Earth.png',
      Metal: 'public/Zhouyi/fiveelements/Metal.png',
      Water: 'public/Zhouyi/fiveelements/Water.png'
    }
    const tickOffset = {
      Wood:  { iconX: -25, iconY: -18,  textX: 12, width: 18 },
      Fire:  { iconX: -10, iconY: -15,  textX: 10, width: 16 },
      Earth: { iconX: -20, iconY: -15,  textX: 8 , width: 28 },
      Metal: { iconX: -45, iconY: -18,  textX: 11, width: 26 },
      Water: { iconX: -40, iconY: -18,  textX: 9 , width: 16 },
    }

    // 自定义极轴的 tick：图标 + 文本
    const renderTick = ({ x, y, payload, textAnchor }) => {
      const el = payload.value  // "Wood" / "Fire" / ...
    
      // 拿到对应的偏移值，找不到就用一个默认值
      const { iconX, iconY, textX,width } = tickOffset[el] || { iconX: -20, iconY: -17, textX: 10 }
    
      return (
        <g transform={`translate(${x},${y})`}>
          <image
            href={iconMap[el]}
            x={iconX}
            y={iconY}
            width={width}
            height={24}
          />
          <text
            x={textX}
            y={0}
            textAnchor={textAnchor}
            fill="#FFFFFF"
            fontSize={12}
          >
            {el}
          </text>
        </g>
      )
    }

export default function FiveElementsChart() {
  const { entries, loading, error } = useZhouyiInfo()

  if (loading) return <div className="zhouyicard five-elements-chart mb-5">Loading…</div>
  if (error)   return <div className="zhouyicard five-elements-chart mb-5 text-red-500">{error}</div>
  if (!entries.length) return <div className="zhouyicard five-elements-chart mb-5">No data</div>

  const { WuxingData } = entries[0]
  const chartData = WuxingData.map(item => ({
    subject: item.element,
    A:       parseFloat(item.ratio)
  }))
  const maxValue = Math.ceil(Math.max(...chartData.map(d => d.A)) / 10) * 10

  return (
    <div className="zhouyicard five-elements-chart mb-5">
      <h4 className="text-center text-lg text-gold mt-1 mb-4">
        Five Elements Distribution (%)
        <span className="tooltip">
              <HelpCircle size={16} />
            <span className="tooltip-text ">
            The Five Elements are five types of energy that flow and transform each other in cycles, shaping your personality, health and fortune.
            </span>
        </span>
      </h4>
      <ResponsiveContainer width="100%" height={300}>
        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
          <PolarGrid stroke="rgba(255, 255, 255, 0.3)" />
          <PolarAngleAxis
            dataKey="subject"
            tick={renderTick}    // ← 在这里指定自定义渲染
            axisLine={false}
            tickLine={false}
          />
          <PolarRadiusAxis
            angle={50}
            domain={[0, maxValue]}
            tick={{ fill: '#FFFFFF', fontSize: 10 }}
          />
          <Radar
            name="Distribution"
            dataKey="A"
            stroke="#FFD700"
            fill="rgba(255, 217, 0, 0.75)"
            fillOpacity={0.6}
          />
           <Tooltip
          formatter={val => `${val}%`}
          contentStyle={{ backgroundColor: 'rgba(40, 30, 60, 0.8)', border: '1px solid #', borderRadius: '4px' }}
          labelStyle={{ color: '#FFD700' }}
          itemStyle={{ color: '#FFFFFF' }}
        />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  )
}