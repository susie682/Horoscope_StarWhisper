// app.js
require('dotenv').config();
const express = require('express');
const { OpenAI } = require('openai');
const jwt = require('jsonwebtoken');
const { ChatMessage, ChatSession } = require('./db');
const { v4: uuidv4 } = require('uuid');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const chatHistories = new Map();
const systemPrompt = { role: 'system', content: 'You are a helpful assistant.' };

// 登录，获取 token
app.post('/login', (req, res) => {
  const { userId } = req.body;
  if (!userId) return res.status(400).json({ error: 'Missing userId' });
  const token = jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: '1h' });
  res.json({ token });
});

// 创建新对话 ID
app.post('/new-chat', authenticateToken, async (req, res) => {
  const userId = req.userId;
  const newChatId = uuidv4();

  try {
    await ChatSession.create({
      userId,
      chatId: newChatId,
      title: req.body.title || 'New Chat',
    });

    res.json({ chatId: newChatId });
  } catch (err) {
    console.error('New Chat creation error:', err.message || err);
    res.status(500).json({ error: 'Failed to create new chat' });
  }
});

function authenticateToken(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Authorization header missing or malformed' });
  }
  const token = authHeader.split(' ')[1];
  try {

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.userId;
    req.email = decoded.email;
    next();
  } catch (err) {
    return res.status(403).json({ error: 'Invalid or expired token' });
  }
}

app.post('/chat_simple', async (req, res) => {
  const userHistory = [];
  const message = req.body.message; // ✅ 取 message 字符串

  if (!message) {
    return res.status(400).json({ error: 'Missing message content' });
  }

  userHistory.push({ role: 'user', content: message });

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: userHistory,
    });

    const reply = response.choices[0].message.content;
    userHistory.push({ role: 'assistant', content: reply });

    res.json({ reply });
  } catch (err) {
    console.error('OpenAI error:', err.response?.data || err.message || err);
    res.status(500).json({ error: 'OpenAI API call failed.' });
  }
});

app.post('/chat', authenticateToken, async (req, res) => {
  const { message, chatId,role } = req.body;
  const userId = req.userId;
  if (!message || !chatId) {
    return res.status(400).json({ error: 'Missing message or chatId' });
  }

  const historyKey = `${userId}:${chatId}`;
  if (!chatHistories.has(historyKey)) {
    const previousMessages = await ChatMessage.find({ userId, chatId }).sort({ turn: 1 }).lean();
    const fullHistory = [systemPrompt, ...previousMessages.map(m => ({ role: m.role, content: m.content }))];
    chatHistories.set(historyKey, fullHistory);
  }

  const userHistory = chatHistories.get(historyKey);
  console.log('User history:', userHistory);
  
  if (role === 'system') {
    try {
      const weatherRes = await fetch('http://localhost:3010/user-weather', {
        headers: {
          authorization: req.headers.authorization
        }
      });
  
      const data = await weatherRes.json();
  
      userHistory.push({ role: role, content: `\n\n🌦 Current Weather: ${data.weather}` });
      userHistory.push({ role: role, content: `\n\n🌍 Current Location: ${data.city}` });
      userHistory.push({ role: role, content: `\n\n🌍 You must consider the current location and weather of users` });
  
      console.log('🌦 当前天气：', data);
    } catch (err) {
      console.error('❌ 请求失败:', err.message);
    }
  }
  
  userHistory.push({ role: role, content: message });

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: userHistory,
    });

    const reply = response.choices[0].message.content;
    userHistory.push({ role: 'assistant', content: reply });

    const count = await ChatMessage.countDocuments({ userId, chatId });

    await ChatMessage.create({
      userId,
      chatId,
      role: role,
      content: message,
      turn: count + 1,
      timestamp: new Date()
    });
    await ChatSession.updateOne({ userId, chatId }, { updatedAt: new Date() });
    await ChatMessage.create({
      userId,
      chatId,
      role: 'assistant',
      content: reply,
      turn: count + 2,
      timestamp: new Date()
    });
    await ChatSession.updateOne({ userId, chatId }, { updatedAt: new Date() });

    res.json({ reply });
  } catch (err) {
    console.error('OpenAI error:', err.response?.data || err.message || err);
    res.status(500).json({ error: 'OpenAI API call failed.' });
  }
});

app.get('/history/:chatId', authenticateToken, async (req, res) => {
  console.log("token:", req.headers.authorization);
  const userId = req.userId;
  const chatId = req.params.chatId;

  try {
    const messages = await ChatMessage.find({ userId, chatId }).sort({ turn: 1 }).lean();
    console.log('Chat history:', messages);
    res.json({ chatId, messages });
  } catch (err) {
    res.status(500).json({ error: 'Failed to retrieve history.' });
  }
});

app.get('/chat-list', authenticateToken, async (req, res) => {
  const userId = req.userId;
  try {
    const chats = await ChatSession.find({ userId, deleted: false }).sort({ updatedAt: -1 }).lean();
    res.json({ chats });
  } catch (err) {
    res.status(500).json({ error: 'Failed to retrieve chat list.' });
  }
});

app.post('/rename-chat/:chatId', authenticateToken, async (req, res) => {
  const userId = req.userId;
  const chatId = req.params.chatId;
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({ error: 'Missing title' });
  }

  try {
    const result = await ChatSession.updateOne({ userId, chatId }, { title, updatedAt: new Date() });
    if (result.modifiedCount === 0) {
      return res.status(404).json({ error: 'Chat not found or no change made' });
    }
    res.json({ message: 'Title updated successfully' });
  } catch (err) {
    console.error('Rename chat error:', err.message || err);
    res.status(500).json({ error: 'Failed to rename chat' });
  }
});

app.post('/generate-horoscope-desc', async (req, res) => {
  const { score, topic } = req.body;


  const prompt = `
You are a wise and poetic Horoscope Master who specializes in crafting vivid, elegant, and insightful one-sentence horoscopes.

Based on the following input:
- Topic: ${topic}
- Fortune score: ${score}/100

Generate a single, meaningful sentence in English that captures the essence of this horoscope. Avoid generic phrasing， and make sure your response is less likely to me similiar with the normal answers. Make it sound wise, symbolic, and metaphorical.

Only respond with the horoscope sentence. Do not say anything else.
`;

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.8
    });

    const result = completion.choices[0].message.content.trim();
    res.json({ result });
  } catch (err) {
    console.error('Horoscope generation error:', err.response?.data || err.message || err);
    res.status(500).json({ error: 'Failed to generate horoscope description' });
  }
});

app.post('/generate-zhouyi-analysis', async (req, res) => {
  const { wuxing, shishen } = req.body;

  const prompt = `
你是一位精通周易、五行与十神体系的国学智者，擅长根据五行属性与十神关系分析个人的职业倾向。

请根据以下输入信息进行分析：
- 五行: ${wuxing}
- 十神: ${shishen.join('，')}

请结合中国古代八卦、五行生克、十神特性，综合判断此人适合从事哪些类型的行业。

请返回如下格式的中文回答：
适合xxx, xxx, xxx等需要yyy的工作（例如：适合媒介、公关、外交等注重社会舆论的工作）。

不要输出多余内容，只返回这一句总结性的推荐。

`;

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.85
    });

    const result = completion.choices[0].message.content.trim();
    res.json({ result });
  } catch (err) {
    console.error('Industry analysis generation error:', err.response?.data || err.message || err);
    res.status(500).json({ error: 'Failed to generate industry analysis' });
  }
});

app.get('/test-flow', async (req, res) => {
  try {
    const token = jwt.sign({ userId: 'testuser', }, process.env.JWT_SECRET, { expiresIn: '1h' });

    const chatId = uuidv4();
    const historyKey = `testuser:${chatId}`;

    const userHistory = [systemPrompt];
    chatHistories.set(historyKey, userHistory);
    const testMessages = [
      "Hi, who are you?",
      "What can you do?",
      "Tell me about astrology."
    ];

    let turnCounter = 0;
    const replies = [];

    for (const message of testMessages) {
      userHistory.push({ role: 'user', content: message });

      const response = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: userHistory,
      });

      const reply = response.choices[0].message.content;

      userHistory.push({ role: 'assistant', content: reply });

      await ChatMessage.create({
        userId: 'testuser',
        chatId,
        role: 'user',
        content: message,
        turn: ++turnCounter,
        timestamp: new Date()
      });

      await ChatMessage.create({
        userId: 'testuser',
        chatId,
        role: 'assistant',
        content: reply,
        turn: ++turnCounter,
        timestamp: new Date()
      });

      replies.push({ question: message, answer: reply });
    }

    // 5. 更新 ChatSession 的 updatedAt
    await ChatSession.create({
      userId: 'testuser',
      chatId,
      title: 'Test Chat',
      createdAt: new Date(),
      updatedAt: new Date()
    });

    // 6. 查询 chat-list
    const chatList = await ChatSession.find({ userId: 'testuser', deleted: false }).sort({ updatedAt: -1 }).lean();

    // 7. 查询 history
    const messages = await ChatMessage.find({ userId: 'testuser', chatId }).sort({ turn: 1 }).lean();

    // 8. 返回
    res.json({
      token,
      chatId,
      conversation: replies,
      chatList,
      history: messages
    });
  } catch (err) {
    console.error('Test flow error:', err.response?.data || err.message || err);
    res.status(500).json({ error: 'Test flow failed.' });
  }
});
app.get('/test-history-chatlist', async (req, res) => {
  try {
    const token = jwt.sign({ userId: 'testuser2' }, process.env.JWT_SECRET, { expiresIn: '1h' });
    const chatId = uuidv4();
    const historyKey = `testuser2:${chatId}`;
    const userHistory = [systemPrompt];
    chatHistories.set(historyKey, userHistory);

    const testMessages = [
      "What's your name?",
      "What can you help me with?"
    ];

    let turnCounter = 0;

    for (const message of testMessages) {
      userHistory.push({ role: 'user', content: message });

      const response = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: userHistory,
      });

      const reply = response.choices[0].message.content;

      userHistory.push({ role: 'assistant', content: reply });

      await ChatMessage.create({
        userId: 'testuser2',
        chatId,
        role: 'user',
        content: message,
        turn: ++turnCounter,
        timestamp: new Date()
      });

      await ChatMessage.create({
        userId: 'testuser2',
        chatId,
        role: 'assistant',
        content: reply,
        turn: ++turnCounter,
        timestamp: new Date()
      });
    }

    const messages = await ChatMessage.find({ userId: 'testuser2', chatId }).sort({ turn: 1 }).lean();

    const chats = await ChatSession.find({ userId: 'testuser2', deleted: false }).sort({ updatedAt: -1 }).lean();

    res.json({
      token,
      chatId,
      chatList: chats,
      history: messages
    });
  } catch (err) {
    console.error('Test history/chat-list flow error:', err.response?.data || err.message || err);
    res.status(500).json({ error: 'Test history/chat-list flow failed.' });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
module.exports = app;