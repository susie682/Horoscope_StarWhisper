// middlewares/authMiddleware.js
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config(); // 加载 .env 配置文件

const secret = process.env.JWT_SECRET;//密钥

// JWT 验证中间件
const verifyToken = (req, res, next) => {
    const token = req.headers['authorization'];
  
    if (!token) {
      return res.status(401).json({ message: 'Token is missing.' });
    }
  
    try {
      // 去掉 Bearer 前缀（如果有）
      const actualToken = token.startsWith('Bearer ') ? token.split(' ')[1] : token;
      const decoded = jwt.verify(actualToken, secret); // 验证 token
  
      // ✅ 保存解析后的用户信息到 req.user，后面可以直接用了
      req.user = {
        userId: decoded.userId,      // 这里 userId 是你 sign 的时候设的 user._id
        email: decoded.email  // 这里是你的 email
        
      };
      next(); // 继续下一步
    } catch (err) {
      return res.status(403).json({ message: 'Invalid or expired token.' });
    }
  };
  
  export default verifyToken;