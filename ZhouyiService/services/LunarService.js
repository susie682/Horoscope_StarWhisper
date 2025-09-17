// services/LunarService.js

import { Lunar } from 'lunar-javascript'
import { getLunarTime, calculateWuxing } from './calculate.js'
import { findOne, create, updateOne } from '../database.js'
import { getLuckyAttributes, mostReletedElementsofIndustries,getBestPartnerElements } from './calculate.js'
import { get } from 'mongoose'

/**
 * 根据 profile 或单条联系人对象，计算并写入完整周易信息到 Zhouyi_Info 集合
 * @param {Object} profile - 路由传入的用户 profile，包括 email 和 contacts 数组，或单条联系人
 * @returns {Promise<Array>} 计算并保存后的周易信息数组
 */
export async function syncZhouyiInfo(profile) {
  // 支持接收单条 profile 对象
  const { email, nickName, relationship, dateOfBirth, timeOfBirth, gender, 
    currentResidence } = profile
  if (!email) throw new Error('Profile must include email')

  // 初始化结果数组
  const results = []

  // 公历与农历计算
  const solarDate = new Date(dateOfBirth)
  console.log('公历日期：', solarDate)
  const lunarObj  = Lunar.fromDate(solarDate)

  // 农历日期
  const year       = lunarObj.getYear()
  const month      = String(lunarObj.getMonth()).padStart(2, '0')
  const day        = String(lunarObj.getDay()).padStart(2, '0')
  const lunarDate  = `${year}-${month}-${day}`

  // 农历时辰
  const hour       = parseInt(timeOfBirth.split(':')[0], 10)
  const lunarTime  = await getLunarTime(hour)

  // 节气
  const prevJQ     = lunarObj.getPrevJieQi()
  const prevJQName = prevJQ ? prevJQ.getName() : ''
  const nextJQ     = lunarObj.getNextJieQi()
  const nextJQName = nextJQ ? nextJQ.getName() : ''

  // 天干地支
  const tgYear     = lunarObj.getYearGanExact()
  const dzYear     = lunarObj.getYearZhiExact()
  const tgMonth    = lunarObj.getMonthGanExact()
  const dzMonth    = lunarObj.getMonthZhiExact()
  const tgDay      = lunarObj.getDayGanExact()
  const dzDay      = lunarObj.getDayZhiExact()
  const tgTime     = lunarObj.getTimeGan()
  const dzTime     = lunarObj.getTimeZhi()
  const gzYear     = `${tgYear}${dzYear}`
  const gzMonth    = `${tgMonth}${dzMonth}`
  const gzDay      = `${tgDay}${dzDay}`
  const gzTime     = `${tgTime}${dzTime}`

  // 五行分布
  const WuxingData = await calculateWuxing(gzYear, gzMonth, gzDay, gzTime)


  // 生肖
  const zodiac     = lunarObj.getYearShengXiao()

  // 纳音
  const naYinYear  = lunarObj.getYearNaYin()
  const naYinMonth = lunarObj.getMonthNaYin()
  const naYinDay   = lunarObj.getDayNaYin()
  const naYinTime  = lunarObj.getTimeNaYin()

  // 十神
  const shishenYear = lunarObj.getBaZiShiShenYearZhi()
  const shishenMonth = lunarObj.getBaZiShiShenMonthZhi() 
  const shishenDay = lunarObj.getBaZiShiShenDayZhi()
  const shishenTime = lunarObj.getBaZiShiShenTimeZhi()
  console.log('十神：', shishenYear, shishenMonth, shishenDay, shishenTime)

  // 幸运数字颜色方位
  const lucky = await getLuckyAttributes(WuxingData);

  // 适合行业
  const industries_elements=await mostReletedElementsofIndustries(WuxingData, shishenYear, shishenMonth, shishenDay, shishenTime)

  //契合伴侣
  const PartnerElements=await getBestPartnerElements(gender, tgDay, gzDay,WuxingData,
    shishenYear,
    shishenMonth,
    shishenDay,
    shishenTime)
  console.log('契合伴侣：', PartnerElements)

  // 构建记录
  const record = {
    email,
    nickname:   nickName,
    gender,
    relation:   relationship,
    solar:      solarDate.toISOString().split('T')[0],
    solarTime:  timeOfBirth,
    lunar:      lunarDate,
    lunarTime:  lunarTime,
    currentResidence,
    prevJQName,
    nextJQName,
    tgYear,    dzYear,
    tgMonth,    dzMonth,
    tgDay,    dzDay,
    tgTime,    dzTime,
    gzYear,    gzMonth,    gzDay,    gzTime,
    WuxingData,    zodiac,
    naYinYear,    naYinMonth,    naYinDay,    naYinTime,
    lucky,    industries_elements,    PartnerElements,
    }

  // 检查并保存
  const existing = await findOne(
    { email: record.email, nickname: record.nickname },
    'Zhouyi_Info'
  )
  if (existing) {
    console.log('Record already exists, updating...')
    await updateOne({ email: record.email, nickname: record.nickname }, record)
  } else {
    console.log('Creating new record...')
    await create(record)
  }

  results.push(record)
  return results
}
