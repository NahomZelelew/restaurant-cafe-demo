import { Router } from 'express';
import { getTableQr } from '../controllers/qrController.js';
import { protectAdmin } from '../middleware/authMiddleware.js';

const router = Router();
router.get('/:tableNumber', protectAdmin, getTableQr);

export default router;
