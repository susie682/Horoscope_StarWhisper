import React, { useState, useEffect } from 'react'
import { UserCircle, ArrowUpDown } from 'lucide-react'
import '../../styles/ZhouyiStyle/Zhouyi.css';
import { useZhouyiInfo } from './userZhouyiInfo'

// 生肖中→英映射
const zodiacTrans = {
  鼠: 'Rat',  牛: 'Ox',  虎: 'Tiger',  兔: 'Rabbit',
  龙: 'Dragon',  蛇: 'Snake',  马: 'Horse',  羊: 'Goat',
  猴: 'Monkey',  鸡: 'Rooster',  狗: 'Dog',  猪: 'Pig',
}

const UserInfoCard = () => {
  console.log('🔔 UserInfoCard 渲染了')
  const { entries, loading, error } = useZhouyiInfo()
  console.log(entries)


  if (loading) return <div className="zhouyicard user-info-card p-4">Loading…</div>
  if (error)   return <div className="zhouyicard user-info-card p-4 text-red-500">{error}</div>
  if (!entries.length)  return <div className="zhouyicard user-info-card p-4 text-gray-500">No user data</div>

  const {  nickname,relation, solar, solarTime, lunar,lunarTime,zodiac } = entries[0]
    // 翻译中文生肖到英文
    const zodiacEng = zodiacTrans[zodiac] || zodiac

  return (
    <div className="zhouyicard user-info-card p-4 flex items-start mb-5">
    {/* 左侧文字区域，flex-1 会占满剩余空间 */}
    <div className="flex-1 pr-4">
      <div className="flex items-center mb-4">
        <div className="flex items-center gap-2">
          <UserCircle size={32} className="text-gold" />
          <span className="font-bold text-lg text-gold">
            {nickname} ({relation})
          </span>
        </div>
        <span className="tooltip">
            <ArrowUpDown
                      size={20}
                      className="text-gold cursor-pointer ml-2"
                    />
            <span className="tooltip-text-profile ">
              Click to change the Profile
            </span>
        </span>
        
      </div>
  
      <div className="space-y-1 text-sm opacity-75">
        <p>Solar: {solar} {solarTime}</p>
        <p>Lunar: {lunar} {lunarTime}</p>
        <p className="font-medium">Zodiac: {zodiacEng}</p>
      </div>
    </div>
  
    {/* 右侧图片区域 */}
    <div className="flex-none flex items-center justify-center">
      <img
        src={`/Zhouyi/zodiac/${zodiacEng}.png`}
        alt={zodiacEng}
        style={{ width: '130px', height: '130px' }}
      />
    </div>
  </div>
  )
}

export default UserInfoCard
