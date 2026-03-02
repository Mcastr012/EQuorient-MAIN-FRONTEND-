import { Router } from 'express';
import userRoutes from './userRoutes';
import conversationRoutes from './conversationRoutes';
import chatRoutes from './chatRoutes';
import authRoutes from './authRoutes';
import { authenticate } from '../middleware/authenticate';

const router = Router();

// Public auth routes
router.use('/auth', authRoutes);

// Protected routes
router.use('/users', authenticate, userRoutes);
router.use('/conversations', authenticate, conversationRoutes);
router.use('/chat', authenticate, chatRoutes);

export default router;
