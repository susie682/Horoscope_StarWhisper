import express from 'express';
import dotenv from 'dotenv';
import authRoutes from './routes/Auth.js';
import profileRoutes from './routes/ProfileRoutes.js';

dotenv.config();

const app = express();
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/user_profile', profileRoutes);

export default app;