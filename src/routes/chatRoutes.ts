import { Router } from 'express';
import { sendMessage } from '../controllers/chatController';

const router = Router();

// POST /api/v1/chat - Send message and get AI response
router.post('/', sendMessage);

export default router;
