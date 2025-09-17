import { Lunar, Solar } from 'lunar-javascript'
export async function getLunarTime(hour) {
    if (hour === 23 || hour === 0) return '	Rat Hour'
    if (hour >= 1 && hour <= 2) return 'Ox Hour'
    if (hour >= 3 && hour <= 4) return 'Tiger Hour'
    if (hour >= 5 && hour <= 6) return 'Rabbit Hour'
    if (hour >= 7 && hour <= 8) return 'Dragon Hour'
    if (hour >= 9 && hour <= 10) return 'Snake Hour'
    if (hour >= 11 && hour <= 12) return 'Horse Hour'
    if (hour >= 13 && hour <= 14) return 'Sheep Hour'
    if (hour >= 15 && hour <= 16) return 'Monkey Hour'
    if (hour >= 17 && hour <= 18) return 'Rooster Hour'
    if (hour >= 19 && hour <= 20) return 'Dog Hour'
    if (hour >= 21 && hour <= 22) return 'Pig Hour'
    return ''
  }

  // 计算五行分布
  export async function calculateWuxing(gzYear, gzMonth, gzDay, gzTime) {
    // 干支 → 五行 映射
    const elementMap = {
      '甲':'Wood','乙':'Wood',
      '丙':'Fire','丁':'Fire',
      '戊':'Earth','己':'Earth',
      '庚':'Metal','辛':'Metal',
      '壬':'Water','癸':'Water',
      '子':'Water','丑':'Earth','寅':'Wood','卯':'Wood',
      '辰':'Earth','巳':'Fire','午':'Fire','未':'Earth',
      '申':'Metal','酉':'Metal','戌':'Earth','亥':'Water'
    };
  
    // 初始化计数
    const counts = { Wood:0, Fire:0, Earth:0, Metal:0, Water:0 };
    const allGz = gzYear + gzMonth + gzDay + gzTime;
  
    // 统计出现次数
    for (const ch of allGz) {
      const elem = elementMap[ch];
      if (elem) counts[elem] += 1;
    }
  
    // 计算百分比
    const total = Object.values(counts).reduce((s, v) => s + v, 0);
    if (total === 0) {
      throw new Error('四柱字符串中未找到有效干支字符');
    }
    const ratios = {};
    for (const [el, cnt] of Object.entries(counts)) {
      ratios[el] = ((cnt / total) * 100).toFixed(1) + '%';
    }
  
    // 构建统一返回的数据数组
    const data = Object.keys(counts).map(element => ({
      element,
      count: counts[element],
      ratio: ratios[element]
    }));
  
    return data;
  }


  // 计算幸运色幸运数字幸运方位

  // 五行→幸运属性映射
const luckyMap = {
  Wood:  { colors:['Green','Cyan'],       directions:['East','Southeast'],    numbers:[3,4] },
  Fire:  { colors:['Red','Purple'],       directions:['South'],               numbers:[9] },
  Earth: { colors:['Yellow','Brown'],     directions:['Center','Northeast','Southwest'], numbers:[2,5,8] },
  Metal: { colors:['White','Gold'],       directions:['West','Northwest'],    numbers:[7] },
  Water: { colors:['Black','DarkBlue'],   directions:['North'],               numbers:[1,6] }
};
/** 找出喜用神（五行中比例最小） */
export async function getLuckyAttributes(wuxingData) {
  let min = Infinity, fav = null;
  for (const { element, ratio } of wuxingData) {
    const val = parseFloat(ratio);
    if (val < min) { min = val; fav = element; }
  }
  const { colors, directions, numbers } = luckyMap[fav];
  return { element: fav, colors, directions, numbers };
}




/**计算适合行业**/

export async function mostReletedElementsofIndustries(
  wuxingData,
  shishenYear,
  shishenMonth,
  shishenDay,
  shishenTime
) {
  // 1. Determine the maximum ratio among the Five-Elements
  let maxRatio = -Infinity;
  for (const {ratio}of wuxingData) {
    const val = parseFloat(ratio);
    if (val > maxRatio) {
      maxRatio = val;
    }
  }

  // 2. Collect all elements whose ratio equals maxRatio
  const mostRelatedElements = wuxingData
    .filter(item => parseFloat(item.ratio) === maxRatio)
    .map(item => item.element);

  // 3. Aggregate Ten-God frequencies across the four pillars
  const allGods = [
    ...shishenYear,
    ...shishenMonth,
    ...shishenDay,
    ...shishenTime
  ];
  const freq = {};
  for (const god of allGods) {
    if (!freq[god]) {
      freq[god] = 0;
    }
    freq[god] += 1;
  }

  // 4. Determine the maximum frequency count
  const counts = Object.values(freq);
  const maxCount = counts.length > 0 ? Math.max(...counts) : 0;

  // 5. Collect all Ten-Gods whose count equals maxCount
  const mostRelatedTenGods = Object.entries(freq)
    .filter(([god, count]) => count === maxCount)
    .map(([god]) => god);

  return {
    mostRelatedElements,
    mostRelatedTenGods
  };
}


/** 计算契合配偶 **/
export async function getBestPartnerElements(
  gender,
  dayStem,
  dayZhi,
  wuxingData,
  shishenYear,
  shishenMonth,
  shishenDay,
  shishenTime
) {
  // 1. 天干→五行映射，用于配偶星计算
  const stemElementMap = {
    '甲':'Wood','乙':'Wood',
    '丙':'Fire','丁':'Fire',
    '戊':'Earth','己':'Earth',
    '庚':'Metal','辛':'Metal',
    '壬':'Water','癸':'Water'
  };

  // 2. 地支→五行映射，用于配偶宫加分
  const branchElementMap = {
    '子':'Water','丑':'Earth','寅':'Wood','卯':'Wood',
    '辰':'Earth','巳':'Fire','午':'Fire','未':'Earth',
    '申':'Metal','酉':'Metal','戌':'Earth','亥':'Water'
  };

  // 3. 五行生克映射，用于推算配偶星五行
  const controlMap = {
    Wood:  'Earth',   // Wood 克 Earth
    Earth: 'Water',   // Earth 克 Water
    Water: 'Fire',    // Water 克 Fire
    Fire:  'Metal',   // Fire 克 Metal
    Metal: 'Wood'     // Metal 克 Wood
  };

  // 4. 各因素权重
  const wSpouseStar   = 0.5;  // 配偶星权重
  const wSpousePalace = 0.3;  // 配偶宫权重
  const wFavorable    = 0.2;  // 喜用神（最小比例五行）权重

  // 5. 初始化五行情分
  const elements = ['Wood','Fire','Earth','Metal','Water'];
  const scores = {};
  elements.forEach(el => scores[el] = 0);

  // 6. 聚合四柱十神计数
  const shishenMap = {
    '比肩':'BiJian','劫财':'JieCai','食神':'ShiShen','伤官':'ShangGuan',
    '正财':'ZhengCai','偏财':'PianCai','正官':'ZhengGuan','七杀':'QiSha',
    '正印':'ZhengYin','偏印':'PianYin'
  };
  const agg = {};
  [shishenYear, shishenMonth, shishenDay, shishenTime].forEach(arr => {
    arr.forEach(name => {
      const key = shishenMap[name];
      if (key) agg[key] = (agg[key] || 0) + 1;
    });
  });

  // 7. 配偶星对应元素加分（男命正财/偏财，女命正官/七杀）
  let starType = null;
  if (gender === 'male') {
    if ((agg.ZhengCai || 0) > 0) starType = 'ZhengCai';
    else if ((agg.PianCai || 0) > 0) starType = 'PianCai';
  } else {
    if ((agg.ZhengGuan || 0) > 0) starType = 'ZhengGuan';
    else if ((agg.QiSha   || 0) > 0) starType = 'QiSha';
  }
  if (starType) {
    const dsElem = stemElementMap[dayStem];      // 日干对应五行
    const starElem = controlMap[dsElem];        // 配偶星所在五行
    if (starElem) scores[starElem] += wSpouseStar;
  }

  // 8. 配偶宫地支对应元素加分
  const palaceElem = branchElementMap[dayZhi];
  if (palaceElem) scores[palaceElem] += wSpousePalace;

  // 9. 计算喜用神：找出 wuxingData 中最小 ratio 的五行，可能并列
  let minRatio = Infinity;
  wuxingData.forEach(({ ratio }) => {
    const val = parseFloat(ratio);
    if (val < minRatio) minRatio = val;
  });
  const favoriteElements = wuxingData
    .filter(({ ratio }) => parseFloat(ratio) === minRatio)
    .map(({ element }) => element);

  // 10. 喜用神元素加分
  favoriteElements.forEach(el => {
    if (scores.hasOwnProperty(el)) {
      scores[el] += wFavorable;
    }
  });

  // 11. 找出最高分并返回所有并列的五行
  const maxScore = Math.max(...Object.values(scores));
  return elements.filter(el => scores[el] === maxScore);
}
