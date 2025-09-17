// ✅ src/models/horoscope.js
import mongoose from 'mongoose';

const horoscopeSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true
  },
  zodiac: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['daily', 'weekly', 'monthly', 'yearly'],
    required: true
  },
  dateKey: {
    type: String,
    required: true
  },
  mood: [String],
  luckyNumber: String,
  luckyColor: String,
  luckyFood: String,
  doThings: [String],
  dontThings: [String],
  scores: {
    love: Number,
    wealth: Number,
    career: Number,
    health: Number
  },
  wisdomSentence: {
    love: String,
    wealth: String,
    career: String,
    health: String
  },
  overall: [String],
  createdAt: {
    type: Date,
    default: Date.now
  }
}, { collection: 'horoscopes' });

// ✅ 防止重复注册（尤其在热更新或测试环境中）
let Horoscope;
try {
  const db = mongoose.connection.useDb('HoroscopeService');
  Horoscope = db.models.Horoscope || db.model('Horoscope', horoscopeSchema);
} catch (error) {
  console.error('❌ Failed to register Horoscope model:', error);
}

export default Horoscope;
