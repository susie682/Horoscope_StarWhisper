import axios from 'axios';

axios.post('http://localhost:3001/generate-zhouyi-analysis', {
  wuxing: '木',
  shishen: ['偏财', '食神']
})
.then(res => console.log('🧧 分析结果:', res.data.result))
.catch(err => console.error('❌ 请求失败:', err.response?.data || err.message));