import { z } from 'zod';
import { Request, Response } from 'express';
import OpenAI from 'openai';
import { HydratedDocument } from 'mongoose';
import Conversation from '../models/Conversation';
import User from '../models/User';
import { AppError, NotFoundError } from '../utils/AppError';
import { IUser } from '../types';

// Validation schema
const sendMessageSchema = z.object({
  conversationId: z.string().min(1, 'Conversation ID is required'),
  content: z.string().min(1, 'Message content is required'),
});

type SendMessageBody = z.infer<typeof sendMessageSchema>;

/**
 * Build system prompt based on user profile
 */
const buildSystemPrompt = (user: HydratedDocument<IUser>): string => {
  const profile = user.profile ?? {};

  let prompt = `You are EQuorient, an AI emotional intelligence coach for high-performing leaders.
You provide guidance on leadership, emotional regulation, and decision-making under pressure.

User: ${user.username}`;

  if (profile.tonePreference) {
    prompt += `\nCommunication style preference: ${profile.tonePreference}`;
  }

  if (profile.archetype) {
    prompt += `\nLeadership archetype: ${profile.archetype}`;
  }

  if (profile.domainScores) {
    const { personal, people, performance } = profile.domainScores;
    if (personal?.score != null && personal?.band) {
      prompt += `\nPersonal Leadership: ${personal.band} (${personal.score})`;
    }
    if (people?.score != null && people?.band) {
      prompt += `\nPeople Leadership: ${people.band} (${people.score})`;
    }
    if (performance?.score != null && performance?.band) {
      prompt += `\nPerformance Leadership: ${performance.band} (${performance.score})`;
    }
  }

  if (profile.guidanceMode) {
    prompt += `\nUser's focus area: ${profile.guidanceMode}`;
  }

  prompt += `\n\nProvide thoughtful, personalized coaching based on this context.
Be warm but direct. Focus on actionable insights.`;

  return prompt;
};

/**
 * Call OpenAI API
 */
const callOpenAI = async (
  messages: Array<{ role: 'user' | 'assistant' | 'system'; content: string }>
): Promise<string> => {
  if (!process.env['OPENAI_API_KEY']) {
    throw new AppError('OpenAI API key not configured', 500, 'OPENAI_NOT_CONFIGURED');
  }

  const openai = new OpenAI({ apiKey: process.env['OPENAI_API_KEY'] });

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages,
      temperature: 0.7,
    });
    return completion.choices[0]?.message?.content ?? '';
  } catch (err) {
    if (err instanceof OpenAI.APIError) {
      const status = err.status ?? 503;
      throw new AppError(
        `OpenAI error: ${err.message}`,
        status >= 500 ? 503 : status,
        'OPENAI_API_ERROR'
      );
    }
    throw err;
  }
};

/**
 * @desc    Send message and get AI response
 * @route   POST /api/v1/chat
 */
export const sendMessage = async (req: Request, res: Response): Promise<void> => {
  const { conversationId, content }: SendMessageBody = sendMessageSchema.parse(req.body);

  const conversation = await Conversation.findById(conversationId);

  if (!conversation) {
    throw new NotFoundError('Conversation', 'CONVERSATION_NOT_FOUND');
  }

  const user = await User.findById(conversation.userId);

  if (!user) {
    throw new NotFoundError('User', 'USER_NOT_FOUND');
  }

  // Add user message
  conversation.messages.push({
    role: 'user',
    content,
    timestamp: new Date(),
  });

  // Build messages for OpenAI
  const systemPrompt = buildSystemPrompt(user);
  const openAIMessages: Array<{ role: 'user' | 'assistant' | 'system'; content: string }> = [
    { role: 'system', content: systemPrompt },
    ...conversation.messages.map((m) => ({
      role: m.role as 'user' | 'assistant' | 'system',
      content: m.content,
    })),
  ];

  const assistantContent = await callOpenAI(openAIMessages);

  // Add assistant message
  conversation.messages.push({
    role: 'assistant',
    content: assistantContent,
    timestamp: new Date(),
  });

  await conversation.save();

  res.json({
    data: {
      userMessage: { role: 'user', content },
      assistantMessage: { role: 'assistant', content: assistantContent },
    },
  });
};
