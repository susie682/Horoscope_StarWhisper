import express from 'express';
import { getHoroscope, getHoroscopeDetails } from '../controllers/horoscopeController.js';
import verifyToken from '../middlewares/authMiddleware.js';

const router = express.Router();

// ✅ Simplified protected daily details route - moving this to the top for priority matching
router.get('/details', verifyToken, getHoroscopeDetails);

// Public route - no authentication required
router.get('/public/:type/:userId', getHoroscope);

// Protected route - requires authentication
router.get('/:type/:userId', verifyToken, getHoroscope);

export default router;
