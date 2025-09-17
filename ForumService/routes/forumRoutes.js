const express = require('express');
const router = express.Router();
const Thread = require('../models/Thread');
const jwt = require('jsonwebtoken');
require('dotenv').config();

// 从JWT令牌中提取用户信息的辅助函数
const getUserFromToken = (req) => {
  try {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.substring(7);
      console.log('hlu Token:', token);
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      
      return {
        userId: decoded.userId,
        name: decoded.nickName || decoded.firstName || decoded.email || 'User'
      };
    }
  } catch (error) {
    console.log('Token verification failed:', error.message);
  }
  
  return null;
};

// GET all threads
router.get('/threads', async (req, res) => {
  try {
    const threads = await Thread.find().sort({ createdAt: -1 });
    res.json(threads);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch threads' });
  }
});

// POST new thread
router.post('/threads', async (req, res) => {
  console.log('Received POST /threads with body:', req.body);

  const { title, body } = req.body;

  // Validate input
  if (!title || !body || typeof title !== 'string' || typeof body !== 'string') {
    return res.status(400).json({ error: 'Title and body are required and must be strings' });
  }

  try {
    // 获取用户信息
    const user = getUserFromToken(req);
    
    // 创建新主题，包含作者信息
    const newThread = new Thread({ 
      title, 
      body,
      author: user ? user.name : 'Anonymous',
      userId: user ? user.userId : null
    });
    
    await newThread.save();
    res.status(201).json(newThread);
  } catch (err) {
    console.error('Failed to create thread:', err);
    res.status(500).json({ error: 'Server error while creating thread' });
  }
});

// POST comment to a thread
router.post('/threads/:id/comments', async (req, res) => {
  const { content } = req.body;

  if (!content || typeof content !== 'string') {
    return res.status(400).json({ error: 'Comment content is required and must be a string' });
  }

  try {
    const thread = await Thread.findById(req.params.id);
    if (!thread) return res.status(404).json({ error: 'Thread not found' });

    // 获取用户信息
    const user = getUserFromToken(req);
    
    // 创建新评论，包含作者信息
    thread.comments.push({ 
      content,
      author: user ? user.name : 'Anonymous',
      userId: user ? user.userId : null
    });
    
    await thread.save();

    res.status(201).json(thread);
  } catch (err) {
    console.error('Failed to add comment:', err);
    res.status(500).json({ error: 'Server error while adding comment' });
  }
});

module.exports = router;











