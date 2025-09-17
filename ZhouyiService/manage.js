// manage.js
import 'dotenv/config';
import { connect } from 'mongoose';
import app from './app.js';    // 从新文件引入

const PORT = process.env.PORT;
const MONGO_URI = `${process.env.MONGODB_URI}${process.env.DB_NAME}`;

console.log('▶️Connecting to MongoDB with URI:', MONGO_URI);
connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => {
    console.log('✅ MongoDB connected');
    app.listen(PORT, () =>
      console.log(`🚀 Server running on http://localhost:${PORT}`)
    );
  })
  .catch(err => {
    console.error('❌ MongoDB connection error:', err);
    process.exit(1);
  });