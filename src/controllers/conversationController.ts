import { z } from 'zod';
import { Request, Response } from 'express';
import Conversation from '../models/Conversation';
import User from '../models/User';
import { NotFoundError } from '../utils/AppError';

// Validation schemas
const createConversationSchema = z.object({
  userId: z.string().min(1, 'User ID is required'),
  title: z.string().optional(),
});

type CreateConversationBody = z.infer<typeof createConversationSchema>;

/**
 * @desc    List conversations by user
 * @route   GET /api/v1/conversations/user/:userId
 */
export const listConversationsByUser = async (req: Request, res: Response): Promise<void> => {
  const conversations = await Conversation.find({ userId: req.params['userId'] })
    .select('_id title createdAt updatedAt')
    .sort({ updatedAt: -1 });

  res.json({ data: conversations });
};

/**
 * @desc    Create new conversation
 * @route   POST /api/v1/conversations
 */
export const createConversation = async (req: Request, res: Response): Promise<void> => {
  const { userId, title }: CreateConversationBody = createConversationSchema.parse(req.body);

  const user = await User.findById(userId);
  if (!user) {
    throw new NotFoundError('User', 'USER_NOT_FOUND');
  }

  const conversation = await Conversation.create({
    userId,
    title: title ?? 'New Conversation',
    messages: [],
  });

  res.status(201).json({ data: conversation });
};

/**
 * @desc    Get conversation with messages
 * @route   GET /api/v1/conversations/:conversationId
 */
export const getConversation = async (req: Request, res: Response): Promise<void> => {
  const conversation = await Conversation.findById(req.params['conversationId']);

  if (!conversation) {
    throw new NotFoundError('Conversation', 'CONVERSATION_NOT_FOUND');
  }

  res.json({ data: conversation });
};

/**
 * @desc    Delete conversation
 * @route   DELETE /api/v1/conversations/:conversationId
 */
export const deleteConversation = async (req: Request, res: Response): Promise<void> => {
  const conversation = await Conversation.findByIdAndDelete(req.params['conversationId']);

  if (!conversation) {
    throw new NotFoundError('Conversation', 'CONVERSATION_NOT_FOUND');
  }

  res.status(204).send();
};
