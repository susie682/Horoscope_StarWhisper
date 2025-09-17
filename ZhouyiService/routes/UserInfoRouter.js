// routes/profileRoute.js
import express from 'express';
import { authenticateToken } from '../ZhouyiMiddleware.js';
import { findOne as findProfile, findMany as findZhouyiEntries } from '../database.js';
import { syncZhouyiInfo } from '../services/LunarService.js';

const router = express.Router();

router.get('/:email', authenticateToken, async (req, res) => {
  // // ① 禁止缓存
  // res.set({
  //   'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
  //   Pragma: 'no-cache',
  //   Expires: '0',
  // });

  const tokenEmail = req.user.email;
  const paramEmail = req.params.email;
  if (tokenEmail !== paramEmail) {
    return res.status(403).json({ message: 'Unauthorized: email mismatch' });
  }

  try {
    // 1. 拿 Profile
    const profile = await findProfile({ email: tokenEmail }, 'UserInfo-Test');
    if (!profile) {
      return res.status(404).json({ message: 'Profile not found' });
    }

    // 2. 拿对应用户的周易条目
    let zhouyiList = await findZhouyiEntries(
      { email: tokenEmail },
      'Zhouyi_Info'
    );

    // 3. 如无则计算并写库
    if (!Array.isArray(zhouyiList) || zhouyiList.length === 0) {
      await syncZhouyiInfo(profile);
      zhouyiList = await findZhouyiEntries(
        { email: tokenEmail },
        'Zhouyi_Info'
      );
    }

    // 4. **始终**返回最新数据
    return res.json(zhouyiList);
  } catch (err) {
    console.error('Error in profileRoute:', err);
    return res.status(500).json({ message: 'Server error' });
  }
});

export default router;
