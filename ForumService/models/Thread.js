// ForumService/models/Thread.js
const mongoose = require('mongoose');

const CommentSchema = new mongoose.Schema({
  author: { type: String, default: 'Anonymous' },
  userId: { type: String, default: null },  // 添加用户ID字段
  content: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const ThreadSchema = new mongoose.Schema({
  title: { type: String, required: true },
  body: { type: String, required: true },
  author: { type: String, default: 'Anonymous' },  // 添加作者字段
  userId: { type: String, default: null },  // 添加用户ID字段
  createdAt: { type: Date, default: Date.now },
  comments: [CommentSchema]
}, {
  collection: 'threads' 
});

module.exports = mongoose.model('Thread', ThreadSchema);










