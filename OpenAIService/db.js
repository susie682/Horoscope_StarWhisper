// db.js
const mongoose = require('mongoose');

mongoose.connect(process.env.MONGODB_URI + 'Test?retryWrites=true&w=majority')
  .then(() => console.log('✅ Connected to MongoDB TEST database'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

  const chatMessageSchema = new mongoose.Schema({
    userId: String,
    chatId: String,             // ✅ 必须加上！
    role: String,               // 'user' | 'assistant'
    content: String,
    turn: Number,               // ✅ 用于排序上下文
    timestamp: {
      type: Date,
      default: Date.now,
    }
  });


  const chatSessionSchema = new mongoose.Schema({
    userId: { type: String, required: true },
    chatId: { type: String, required: true, unique: true },
    title: { type: String, default: 'New Chat' },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
    deleted: { type: Boolean, default: false }
  });
  
const ChatSession = mongoose.model('ChatSession', chatSessionSchema, 'chat_sessions');
  
const ChatMessage = mongoose.model('ChatMessage', chatMessageSchema, 'chat_history');
module.exports = { ChatMessage, ChatSession };