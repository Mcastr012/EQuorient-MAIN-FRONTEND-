import { Router } from 'express';
import {
  listConversationsByUser,
  createConversation,
  getConversation,
  deleteConversation,
} from '../controllers/conversationController';

const router = Router();

// GET /api/v1/conversations/user/:userId - List conversations by user
router.get('/user/:userId', listConversationsByUser);

// POST /api/v1/conversations - Create conversation (userId in body)
router.post('/', createConversation);

// GET /api/v1/conversations/:conversationId - Get conversation with messages
router.get('/:conversationId', getConversation);

// DELETE /api/v1/conversations/:conversationId - Delete conversation
router.delete('/:conversationId', deleteConversation);

export default router;
