// ✅ src/controllers/horoscopeController.js
import mongoose from 'mongoose';
import UserInfo from '../models/userInfo.js';
import Horoscope from '../models/horoscope.js'; // ✅ 用 Horoscope 模型
import { getZodiacFromDate, getDateKey, parseBirthDate } from '../utils/helpers.js';
import { generateHoroscopeData } from '../services/horoscopeGenerator.js';

const getHoroscope = async (req, res) => {
  const rawUserId = req.params.userId;
  const email = decodeURIComponent(rawUserId);
  const { type } = req.params;
  console.log("Horoscope request received with:", { email, type });

  try {
    const validTypes = ['daily', 'weekly', 'monthly', 'yearly'];
    if (!validTypes.includes(type)) {
      return res.status(400).json({ error: 'Invalid horoscope type' });
    }

    const dateKey = getDateKey(new Date(), type);
    console.log("Generated date key:", dateKey);

    // ✅ 第一步：查用户
    const user = await UserInfo.findOne({ email });
    if (!user) return res.status(404).json({ error: 'User not found' });
    if (!user.dateOfBirth) return res.status(404).json({ error: 'Date of birth not found for user' });

    // ✅ 第二步：查缓存（用 Horoscope 模型）.
    const existing = await Horoscope.findOne({ userId: user._id, type, dateKey });
    if (existing) {
      console.log("Found cached horoscope from", existing.createdAt);
      // Explicitly construct the response object to ensure 'zodiacSign' is present
      // and to control which fields are returned from the cached 'existing' document.
      const responseData = {
        source: 'cache',
        userId: existing.userId,
        zodiacSign: existing.zodiac, // Map 'zodiac' from DB to 'zodiacSign' in response
        type: existing.type,
        dateKey: existing.dateKey,
        mood: existing.mood,
        luckyNumber: existing.luckyNumber,
        luckyColor: existing.luckyColor,
        luckyFood: existing.luckyFood,
        doThings: existing.doThings,
        dontThings: existing.dontThings,
        scores: existing.scores,
        wisdomSentence: existing.wisdomSentence,
        overall: existing.overall,
        createdAt: existing.createdAt, // Include timestamp
        cachedAt: existing.createdAt // Alias for clarity in response
      };
      return res.status(200).json(responseData);
    }

    // ✅ 第三步：生成新 Horoscope
    const birthday = parseBirthDate(user.dateOfBirth);
    const zodiac = getZodiacFromDate(birthday);
    const generated = await generateHoroscopeData({ zodiac, birthday, type });

    const newHoroscope = await Horoscope.create({
      userId: user._id,
      zodiac,
      type,
      dateKey,
      ...generated
    });

    console.log("Saved new horoscope to database.");
    return res.status(201).json({
      source: 'generated',
      zodiacSign: zodiac,
      ...newHoroscope._doc,
      luckyNumber: newHoroscope.luckyNumber,
      luckyFood: newHoroscope.luckyFood,
      doThings: newHoroscope.doThings,
      dontThings: newHoroscope.dontThings
    });

  } catch (error) {
    console.error('Error generating horoscope:', error);
    return res.status(500).json({ error: 'Internal server error', message: error.message });
  }
};

const getHoroscopeDetails = async (req, res) => {
  console.log("✅ getHoroscopeDetails route hit");

  const type = 'daily'; // 固定为 daily 类型
  const { email } = req.query;

  if (!email) {
    return res.status(400).json({ error: 'Missing email parameter' });
  }

  try {
    const dateKey = getDateKey(new Date(), type);

    // ✅ 查找用户
    const user = await UserInfo.findOne({ email });
    if (!user || !user.dateOfBirth) {
      return res.status(404).json({ error: 'User not found or missing dateOfBirth' });
    }

    // ✅ 查缓存（用 Horoscope 模型）
    const existing = await Horoscope.findOne({ userId: user._id, type, dateKey });
    if (existing) {
      return res.status(200).json({
        scores: existing.scores,
        luckyColor: existing.luckyColor,
        luckyNumber: existing.luckyNumber,
        luckyFood: existing.luckyFood,
        doThings: existing.doThings,
        dontThings: existing.dontThings,
        wisdomSentences: existing.wisdomSentence,
        overall: existing.overall,
        zodiacSign: existing.zodiac
      });
    }

    // ✅ 生成新的 Horoscope
    const birthday = parseBirthDate(user.dateOfBirth);
    const zodiac = getZodiacFromDate(birthday);
    const generated = await generateHoroscopeData({ zodiac, birthday, type });

    const newHoroscope = await Horoscope.create({
      userId: user._id,
      zodiac,
      type,
      dateKey,
      ...generated
    });

    return res.status(201).json({
      scores: newHoroscope.scores,
      luckyColor: newHoroscope.luckyColor,
      luckyNumber: newHoroscope.luckyNumber,
      luckyFood: newHoroscope.luckyFood,
      doThings: newHoroscope.doThings,
      dontThings: newHoroscope.dontThings,
      wisdomSentences: newHoroscope.wisdomSentence,
      overall: newHoroscope.overall,
      zodiacSign: zodiac
    });

  } catch (error) {
    console.error('❌ Error in getHoroscopeDetails:', error);
    return res.status(500).json({ error: 'Internal server error', message: error.message });
  }
};

export { getHoroscope, getHoroscopeDetails };
