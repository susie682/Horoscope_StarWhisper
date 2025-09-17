import dotenv from 'dotenv';
import express from 'express';
import axios from 'axios';
import jwt from 'jsonwebtoken';
import cors from 'cors';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3010;

app.use(cors());

// 获取用户地址 → 经纬度 → 天气（从 token 解析 email）
app.get('/user-weather', async (req, res) => {
  
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Missing or malformed authorization header' });
  }

  const token = authHeader.split(' ')[1];

  let email;
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log('Decoded token:', decoded);
    email = decoded.email;
  } catch (err) {
    return res.status(403).json({ error: 'Invalid or expired token' });
  }

  try {
    // Step 1: 请求用户服务获取地址（带 token）
    const profileRes = await axios.get(`http://localhost:3004/api/profile/${email}`, {
      headers: {
        authorization: authHeader
      }
    });
    console.log('Profile response:', profileRes.data);

    const address = profileRes.data?.currentResidence || profileRes.data[0]?.currentResidence;
    if (!address) return res.status(400).json({ error: 'No address found in user profile' });

    // Step 2: 地址转经纬度（Nominatim）
    const geoRes = await axios.get('https://nominatim.openstreetmap.org/search', {
      params: {
        q: address,
        format: 'json',
        limit: 1
      },
      headers: {
        'User-Agent': 'weather-proxy-service/1.0'
      }
    });

    const geo = geoRes.data[0];
    if (!geo) return res.status(404).json({ error: 'Address geocoding failed' });

    const lat = geo.lat;
    const lon = geo.lon;

    // Step 3: 经纬度转天气
    const weatherRes = await axios.get('https://api.openweathermap.org/data/2.5/weather', {
      params: {
        lat,
        lon,
        appid: process.env.OPENWEATHER_API_KEY,
        units: 'metric'
      }
    });

    const description = weatherRes.data.weather[0].description;
    const city = geo.display_name.split(',')[0]; // 修复未定义变量

    res.json({ city, weather: description });
  } catch (err) {
    console.error('weather error:', err.response?.data || err.message);
    res.status(500).json({ error: 'Failed to retrieve weather for user' });
  }
});

app.listen(PORT, () => {
  console.log(`🌤 Weather proxy server running at http://localhost:${PORT}`);
});