import express from 'express';
import {
  createSupportTicket,
  getAllSupportTickets,
  getSupportTicketById,
  updateSupportTicket,
  deleteSupportTicket,
  getDashboardStats
} from '../controllers/supportController.js';

const router = express.Router();

// Public routes (for frontend users)
router.post('/create', createSupportTicket);

// Admin routes (protected - you may want to add admin authentication middleware)
router.get('/tickets', getAllSupportTickets);
router.get('/tickets/:id', getSupportTicketById);
router.put('/tickets/:id', updateSupportTicket);
router.delete('/tickets/:id', deleteSupportTicket);
router.get('/dashboard/stats', getDashboardStats);

export default router;