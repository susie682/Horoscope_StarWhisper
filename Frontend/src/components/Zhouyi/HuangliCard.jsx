// src/components/AlmanacCardBody.jsx
import React, { useState, useEffect,useMemo } from 'react';
import { Solar } from 'lunar-javascript';
import '../../styles/ZhouyiStyle/HuangliCard.css';
import '../../styles/ZhouyiStyle/Zhouyi.css';

const EN_MONTHS = [
  'January','February','March','April','May','June',
  'July','August','September','October','November','December'
];
// 简体中文宜忌到英文的完整映射
const YI_JI_EN_MAP = {
    '纳采':      'Present Betrothal Gifts',
    '问名':      'Ask for Name (Compatibility)',
    '纳吉':      'Present Auspicious Offerings',
    '纳征':      'Accept Betrothal Gifts',
    '请期':      'Set Wedding Date',
    '亲迎':      'Welcome Bride',
    '裁衣':      'Tailor Clothes',
    '安床':      'Install Bed',
    '合帐':      'Set Up Bridal Canopy',
    '开容':      'Apply Cosmetics',
    '纳婿':      'Accept Son-in-Law',
    '冠笄':      'Coming-of-Age Ceremony',
    '入殓':      'Encoffining',
    '移柩':      'Transfer Coffin',
    '破土':      'Groundbreaking (Tomb)',
    '安葬':      'Burial',
    '修坟':      'Repair Tomb',
    '启攒':      'Exhumation',
    '祭祀':      'Ancestor Worship',
    '祈福':      'Pray for Blessings',
    '开光':      'Consecrate Statue',
    '移徙':      'Relocate Residence',
    '入宅':      'Housewarming / Move In',
    '破屋坏垣':  'Demolish Structures',
    '拆卸':      'Dismantle / Demolish',
    '修造':      'Renovate / Construct',
    '动土':      'Groundbreaking (Construction)',
    '起基':      'Lay Foundation',
    '架马':      'Erect Scaffolding',
    '盖屋':      'Build House',
    '安门':      'Install Doors',
    '垣墙':      'Build Walls & Fences',
    '平治道涂':  'Repair Roads & Paths',
    '伐木':      'Fell Wood',
    '开柱':      'Install Pillars',
    '定粱':      'Set Main Beam',
    '竖柱上梁':  'Erect Pillars & Hoist Beam',
    '作灶':      'Build Kitchen/Stove',
    '安磨':      'Install Millstone',
    '作厕':      'Construct Latrine',
    '造仓':      'Build Granary',
    '斋醮':      'Taoist Purification Ritual',
    '造庙':      'Build Temple',
    '修仓':      'Repair Granary',
    '补垣塞穴':  'Repair Walls & Fill Holes',
    '补垣墙':    'Repair Walls',
    '置产':      'Acquire Property',
    '买宅受田':  'Purchase House & Land',
    '造桥':      'Build Bridge',
    '开渠':      'Dig Canal',
    '穿井':      'Dig Well',
    '开池':      'Dig Pond',
    '作陂':      'Construct Embankment',
    '放水':      'Release Water/Irrigate',
    '筑堤':      'Build Levee',
    '分居':      'Separate Residence',
    '进人口':    'Move People In',
    '剃头':      'Shave Head',
    '整手足甲':  'Trim Nails',
    '沐浴':      'Bathe',
    '扫舍宇':    'Clean House',
    '求医疗病':  'Seek Medical Treatment',
    '疗目':      'Treat Eye Disease',
    '针刺':      'Acupuncture',
    '入学':      'Start School',
    '会亲友':    'Gather with Relatives & Friends',
    '进寿':      'Longevity Celebration',
    '上官赴任':  'Assume Official Office',
    '出行':      'Travel',
    '诉讼':      'Litigation',
    '栽种':      'Plant Crops',
    '开市':      'Open Market / Start Business',
    '立券':      'Sign Contracts',
    '交易':      'Trade',
    '求嗣':      'Seek Offspring',
    '纳财':      'Accept Wealth',
    '挂匾':      'Hang Plaque',
    '嫁娶':      'Marriage',
    '塞穴':      'Sealing holes',
    '掘井':      'Digging wells',
    '开仓':      'Opening the granary',
    '出火':     'Fire out',
    '解除':      'Lift restrictions',
    '扫舍':       'House cleaning',
    '馀事勿取':'Refrain from other activities',
    '诸事不宜':'Unsuitable for all undertakings',
  };
  // Solar term mapping Chinese→English
const SOLAR_TERM_EN_MAP = {
    '立春':'Start of Spring','雨水':'Rain Water','惊蛰':'Awakening of Insects','春分':'Spring Equinox','清明':'Pure Brightness','谷雨':'Grain Rain',
    '立夏':'Start of Summer','小满':'Lesser Fullness','芒种':'Grain in Ear','夏至':'Summer Solstice','小暑':'Lesser Heat','大暑':'Greater Heat',
    '立秋':'Start of Autumn','处暑':'Limit of Heat','白露':'White Dew','秋分':'Autumn Equinox','寒露':'Cold Dew','霜降':'Frost Descent',
    '立冬':'Start of Winter','小雪':'Lesser Snow','大雪':'Greater Snow','冬至':'Winter Solstice','小寒':'Lesser Cold','大寒':'Greater Cold'
  };
  
  // Festival mapping Chinese→English (common ones)
  const FESTIVAL_EN_MAP = {
    '春节':'Spring Festival','元宵节':'Lantern Festival','清明节':'Tomb-Sweeping Day','端午节':'Dragon Boat Festival','中秋节':'Mid-Autumn Festival','重阳节':'Double Ninth Festival',
    '情人节':'Valentine\'s Day','圣诞节':'Christmas','母亲节':'Mother\'s Day','父亲节':'Father\'s Day','劳动节':'Labor Day','国庆节':'National Day'
  };

  // 10 条文化小贴士
  const CULTURE_TIPS = [
    'In ancient times, people believed the solar terms guided agricultural activities. Farmers would watch each term closely—such as Spring Equinox or Grain Rain—to decide when to plow, sow, and harvest, ensuring crops thrived under the right seasonal conditions.',
    '“立夏” marks the beginning of summer in the Chinese lunar calendar. On this day, communities celebrate with rituals like weighing children (to bless health and growth) and eating eggs or seasonal vegetables, symbolizing the fresh energy and abundance of the new season.',
    'Dragon Boat Festival commemorates the poet Qu Yuan with boat races and sticky rice dumplings. Villagers decorate their boats with colorful dragon heads and tails, paddle in synchronized teams, and hang medicinal herbs on doors to ward off evil spirits and promote peace.',
    'Qingming Festival is also called Tomb-Sweeping Day. Families travel to ancestral gravesites to clean tombstones, offer food and tea, burn incense, and plant willow branches, combining reverence for the past with the springtime renewal of life.',
    'Double Ninth Festival is a day to respect the elderly and climb mountains. People carry chrysanthemum wine and dogwood branches to ward off disease, gather for high-altitude outings, and hold “respect-for-seniors” banquets, celebrating longevity and family solidarity.',
    'The Mid-Autumn Festival celebrates the full moon and family reunions. Loved ones share mooncakes filled with sweet bean paste or salted yolk, light paper lanterns, and recite poems under the bright moon, expressing gratitude and wishing for harmony.',
    'Before modern calendars, farmers relied entirely on solar terms to plan sowing and harvesting. Each term—like Grain Buds or Autumn Equinox—signaled precise shifts in temperature and rainfall, guiding generations in crop rotation and water management.',
    'Tai Sui (太岁) is an annual star god—people avoid major undertakings if they clash with it. Worship ceremonies, offerings, and special prayers are held at temples to placate Tai Sui, seeking protection from misfortune throughout the year.',
    'Traditional weddings often choose an auspicious date from the Huangli’s “宜” list. Couples consult the almanac for favorable days to hold ceremonies, exchange vows, and greet guests, believing these timings bring lifelong happiness and stability.',
    'Chinese people often hang couplets and lanterns during Lunar New Year for good luck. Red scrolls inscribed with poetic blessings frame doorways, while glowing lanterns light up streets—symbolizing prosperity, warding off evil, and illuminating the year ahead.'
  ];
  

export default function AlmanacCardBody() {
  const [info, setInfo] = useState({
    solarMonth: '',
    solarDay: '',
    solarYear: '',
    lunarYear: '',
    lunarMonth: '',
    lunarDay: '',
    solarTerm: '',
    auspicious: ['Marriage', 'Moving House', 'Signing Contracts'],
    inauspicious: ['Laying Foundations', 'Funerals'],
    luckyColor: 'Gold',
    luckyNumber: 8,
    clashes: 'Rat',
  });
    // 随机选一个文化小贴士，只在初次渲染时计算
    const randomTip = useMemo(() => {
        const idx = Math.floor(Math.random() * CULTURE_TIPS.length);
        return CULTURE_TIPS[idx];
      }, []);

  useEffect(() => {
    const now = new Date();
    const solar = Solar.fromDate(now);
    // 英文月
    const solarMonth = EN_MONTHS[now.getMonth()].toUpperCase();
    const solarDay   = now.getDate().toString();
    const solarYear  = now.getFullYear().toString();
    // 农历对象
    const lunar = solar.getLunar();
    const lunarYear  = lunar.getYearInGanZhi();      // e.g. 甲辰年
    const lunarMonth = lunar.getMonthInChinese();    // e.g. 四月
    const lunarDay   = lunar.getDayInChinese();      // e.g. 廿二
     // 节日
     const festChinese = solar.getFestivals() || [];
     const festivals = festChinese.map(f => FESTIVAL_EN_MAP[f] || f);

     // 当前节气
     const termCh = lunar.getJieQi() || '';
    const termToday = Boolean(termCh);
    const solarTerm = termToday ? (SOLAR_TERM_EN_MAP[termCh] || termCh) : '';
 
     // 下一个节气
     const next = lunar.getNextJieQi();
     const nextTermName = next.getName();
     const nextTermEng = SOLAR_TERM_EN_MAP[nextTermName] || nextTermName;
     console.log('nextTermEng', nextTermEng)
     const nextTermDateYMD = next.getSolar().toYmdHms();
     const nextDateObj = new Date(nextTermDateYMD.replace(' ', 'T'));
    const diffDays = Math.ceil((nextDateObj - now) / (1000 * 60 * 60 * 24));
    

     // 当日宜忌
     const yi = lunar.getDayYi() || [];
     const ji = lunar.getDayJi() || [];
     const auspicious = yi.map(ch => YI_JI_EN_MAP[ch] || ch);
    const inauspicious = ji.map(ch => YI_JI_EN_MAP[ch] || ch);
 
     setInfo({
        solarMonth, solarDay, solarYear,
        lunarYear, lunarMonth, lunarDay,
        festivals, solarTerm, termToday, nextTermEng, diffDays,
        auspicious, inauspicious,
        clashes: 'Rat'
     });
   }, []);
 
  return (
    <div className="zhouyicard">
      {/* 标题 */}
      <div className="acb-title">Digital Chinese Almanac</div>

      {/* 日期区块：左公历，右农历 */}
      <div className="acb-dateGrid">
        <div className="acb-solarBlock acb-section-left">
          <div className="acb-solarMonth">{info.solarMonth}</div>
          <div className="acb-solarDay">{info.solarDay}</div>
          <div className="acb-solarYear">{info.solarYear}</div>
        </div>
        <div className="acb-lunarBlock">
          <div className="acb-lunarMonth">{info.lunarMonth}月</div>
          <div className="acb-lunarDay">{info.lunarDay}</div>
          <div className="acb-lunarYear">{info.lunarYear}年</div>
        </div>
      </div>

      {/* 宜忌并排 */}
      <div className="acb-flexSection">
        <section className="acb-section acb-section-left max-width">
          <h2>宜 (Auspicious)</h2>
          <p>{info.auspicious.join(', ')}</p>
        </section>
        <section className="acb-section max-width">
          <h2>忌 (Inauspicious)</h2>
          <p>{info.inauspicious.join(', ')}</p>
        </section>
      </div>

      {/* Festivals */}
      {Array.isArray(info.festivals) && info.festivals.length > 0 && (
        <div className="acb-section">
            <h2>Festivals: </h2>
          <p>Today is {info.festivals.map(f=><span key={f}>{f}</span>)}!</p>
        </div>
      )}


      {/* Solar term */}
      <div className="acb-section acb-tip">
        <h2>24 Solat Term:</h2>
        {info.termToday
          ? <p>{info.solarTerm} is today!</p>
          : <p>Next Solar Term: {info.nextTermEng} in {info.diffDays} days</p>
        }
      </div>

     

      {/* 文化小贴士 */}
      <section className="acb-section acb-tip">
        <h2>Chinese Culture Tip</h2>
        <p>{randomTip}</p>
      </section>
    </div>
  );
}
