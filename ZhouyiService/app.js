// app.js
import express from 'express';
import cors from 'cors';
import UserInfoRoute from './routes/UserInfoRouter.js';
// … 如果还有其他路由也在这里挂载 …

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/profile', UserInfoRoute);


export default app;