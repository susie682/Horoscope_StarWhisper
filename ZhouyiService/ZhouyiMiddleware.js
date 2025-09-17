// authMiddleware.js
import jwt from 'jsonwebtoken';

/**
 * 验证 JWT 并把解码后的 payload 挂载到 req.user
 */
export function authenticateToken(req, res, next) {
  const authHeader = req.headers.authorization;          // 从请求头里取 Authorization
  if (!authHeader) {
    return res.status(401).json({ message: 'Missing Authorization header' });
  }

  const parts = authHeader.split(' ');
  if (parts.length !== 2 || parts[0] !== 'Bearer') {
    return res.status(401).json({ message: 'Invalid Authorization format' });
  }

  const token = parts[1];
  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid or expired token' });
    }
    // decoded 就是你签发时放进去的 payload，对应前端 data.token 里的内容
    // 假设签发时是 { email, firstName, ... }
    req.user = decoded;  
    next();
  });
}
