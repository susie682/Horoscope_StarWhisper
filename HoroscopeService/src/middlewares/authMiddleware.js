// src/middlewares/authMiddleware.js
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const secret = process.env.JWT_SECRET;

// ✅ JWT 验证中间件
const verifyToken = (req, res, next) => {
  const token = req.headers['authorization'];

  if (!token) {
    return res.status(401).json({ error: 'Authentication required' });
  }

  try {
    // 去掉 Bearer 前缀
    const actualToken = token.startsWith('Bearer ') ? token.split(' ')[1] : token;
    const decoded = jwt.verify(actualToken, secret);

    // 将用户信息传递给后续处理逻辑
    req.user = {
      userId: decoded.userId,
      email: decoded.email
    };

    // Check if the token's email matches the email in the request parameters
    const requestPathEmail = req.params.userId ? decodeURIComponent(req.params.userId) : null;
    const requestQueryEmail = req.query.email ? decodeURIComponent(req.query.email) : null;

    // For routes like /:type/:userId, the email from the path (req.params.userId) must match the token's email.
    if (req.params.userId && requestPathEmail && decoded.email !== requestPathEmail) {
      // This specific check is for routes where userId in path is an email
      // and must match the token's email.
      // It should not apply to /details where email is a query param for lookup,
      // and auth is primarily by token's userId.
      // The route structure implies /:type/:userId where userId is an email.
      return res.status(403).json({ error: 'Forbidden: Token email does not match user ID in path' });
    }
    
    // For the /details route, primary auth is by token's existence and validity.
    // The email in query is for data lookup, not primary auth against token email here.
    // If /details needed to ensure token email matches query email, that'd be an additional check:
    // if (req.path.endsWith('/details') && requestQueryEmail && decoded.email !== requestQueryEmail) {
    //   return res.status(403).json({ error: 'Forbidden: Token email does not match query email for details' });
    // }

    next();
  } catch (error) {
    console.error('❌ Token verification failed:', error);
    return res.status(403).json({ error: 'Invalid or expired token' });
  }
};

export default verifyToken;
