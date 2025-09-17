const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const forumRoutes = require('./routes/forumRoutes');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3008;

app.use(cors());
app.use(express.json());

// Connect to MongoDB with extended timeouts and retries
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  dbName: 'ForumService',
  serverSelectionTimeoutMS: 60000, // Increase timeout to 60 seconds
  connectTimeoutMS: 60000,
  socketTimeoutMS: 60000,
  // Add retry configuration
  retryWrites: true,
  retryReads: true
})
.then(() => {
  console.log('✅ Connected to MongoDB successfully');
})
.catch(err => {
  console.error('❌ MongoDB connection error:', err);
  // Exit process on connection failure
  process.exit(1);
});

// API routes
app.use('/api/forum', forumRoutes);

app.listen(PORT, () => {
  console.log(`ForumService running on port ${PORT}`);
});











