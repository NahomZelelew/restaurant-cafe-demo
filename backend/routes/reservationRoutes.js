import { Router } from 'express';
import {
  createReservation,
  getReservations,
  updateReservationStatus,
} from '../controllers/reservationController.js';
import { protectAdmin } from '../middleware/authMiddleware.js';

const router = Router();
router.post('/', createReservation);
router.get('/', protectAdmin, getReservations);
router.patch('/:id/status', protectAdmin, updateReservationStatus);

export default router;
