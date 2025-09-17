// openaiService.js

import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import mongoose from 'mongoose';
import { Configuration, OpenAIApi } from 'openai'; // Use direct named imports

const app = express();
app.use(express.json());

const port = process.env.PORT || 3001;

// Connect to MongoDB using the connection string and explicitly specify the database name
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  dbName: 'NewAuthService'
})
.then(() => console.log("Connected to NewAuthService database successfully"))
.catch(err => {
  console.error("Failed to connect to MongoDB:", err);
  process.exit(1);
});

// Define a Mongoose schema and model for storing conversation history
const conversationSchema = new mongoose.Schema({
  messages: [
    {
      role: String,
      content: String
    }
  ],
  createdAt: { type: Date, default: Date.now }
});
const Conversation = mongoose.model('Conversation', conversationSchema);

// Set up OpenAI API configuration using your API key
const configuration = new Configuration({
  apiKey: process.env.OPENAI_API_KEY,
});
const openaiApi = new OpenAIApi(configuration);

// POST /chat endpoint to handle conversation requests and store history
app.post('/chat', async (req, res) => {
  try {
    // Pre-set conversation history to simulate continuous dialogue

    const conversationHistory = [
      { role: 'system', content: 'You are a helpful assistant.' }
    ];

    // Append new user message if provided in the request body
    if (req.body.role === 'system') {
      conversationHistory.push({ role: 'system', content: req.body.message });
    }
    else {
      conversationHistory.push({ role: 'user', content: req.body.message });
    }

    // Call the OpenAI Chat Completion API to get a reply
    const completion = await openaiApi.createChatCompletion({
      model: 'gpt-3.5-turbo',
      messages: conversationHistory,
      temperature: 0.7,
    });
    const reply = completion.data.choices[0].message.content;
    conversationHistory.push({ role: 'assistant', content: reply });

    // Save the entire conversation history to MongoDB
    const conversationDoc = new Conversation({ messages: conversationHistory });
    await conversationDoc.save();
    console.log("Conversation saved:", conversationDoc);

    // Send the reply back to the client
    res.json({ reply });
  } catch (error) {
    console.error("Error during conversation:", error);
    res.status(500).json({ error: "Failed to process conversation" });
  }
});

app.listen(port, () => {
  console.log(`OpenAI service with MongoDB is running on port ${port}`);
});