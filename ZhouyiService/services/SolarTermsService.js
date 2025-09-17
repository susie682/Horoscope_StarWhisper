import { Lunar } from 'lunar-javascript'

// 中文节气到英文名称的映射
const SOLAR_TERMS_EN = {
  '立春': 'Start of Spring',  '雨水': 'Rain Water',  '惊蛰': 'Awakening of Insects',  '春分': 'Vernal Equinox', 
  '清明': 'Clear and Bright',  '谷雨': 'Grain Rain',
  '立夏': 'Start of Summer',  '小满': 'Grain Full',  '芒种': 'Grain in Ear',  '夏至': 'Summer Solstice',
  '小暑': 'Minor Heat',  '大暑': 'Major Heat',
  '立秋': 'Start of Autumn',  '处暑': 'Limit of Heat',  '白露': 'White Dew',  '秋分': 'Autumnal Equinox',
  '寒露': 'Cold Dew',  '霜降': 'Frost Descent',
  '立冬': 'Start of Winter',  '小雪': 'Minor Snow',  '大雪': 'Major Snow',  '冬至': 'Winter Solstice',
  '小寒': 'Minor Cold',  '大寒': 'Major Cold',
}

/**
 * 获取当前日期的前一个和下一个节气信息
 * @returns {Array<Object>} 返回包含两个对象的数组，分别是上一节气和下一节气
 *  每个对象字段：
 *    name            - 中文名称
 *    englishName     - 英文名称
 *    imagePath       - 对应图片在 public/zhouyi/solarterms 下的路径
 *    solarTime       - 公历时间，格式 YYYY-MM-DD HH:mm:ss
 */
export function getAdjacentSolarTerms() {
  const today = new Date()
  const lunarBirth = Lunar.fromDate(today)

  const prev = lunarToday.getPrevJieQi()
  const next = lunarToday.getNextJieQi()

  return [prev, next].map(qi => {
    const cnName = qi.getName()
    const enName = SOLAR_TERMS_EN[cnName] || cnName
    const solarTime = qi.getSolar().toYmdHms()
    const imagePath = `/zhouyi/solarterms/${cnName}.png`

    return {
      name: cnName,
      englishName: enName,
      imagePath,
      solarTime,
    }
  })
}
