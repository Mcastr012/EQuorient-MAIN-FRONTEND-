import { z } from 'zod';
import { Request, Response } from 'express';
import User from '../models/User';
import { calculateDomainScores, isOnboardingComplete } from '../services/blueprintService';
import { NotFoundError } from '../utils/AppError';

// Validation schemas
const createUserSchema = z.object({
  email: z.string().email('Invalid email format'),
  username: z.string().min(1, 'Username is required'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  phoneNumber: z.string().regex(/^\+[1-9]\d{7,14}$/, 'Phone number must be in E.164 format (e.g. +12025551234)').optional(),
});

const updateProfileSchema = z.object({
  primaryReason: z.string().optional(),
  leadershipScope: z.string().optional(),
  currentStruggles: z.array(z.string()).max(2).optional(),
  archetype: z.string().optional(),
  tonePreference: z.string().optional(),
  personalLeadership: z
    .object({
      steadiness: z.number().min(1).max(3),
      awareness: z.number().min(1).max(3),
      recovery: z.number().min(1).max(3),
    })
    .optional(),
  peopleLeadership: z
    .object({
      conflictConfidence: z.number().min(1).max(3),
      difficultConversations: z.number().min(1).max(3),
      trustBuilding: z.number().min(1).max(3),
    })
    .optional(),
  performanceLeadership: z
    .object({
      decisionClarity: z.number().min(1).max(3),
      prioritization: z.number().min(1).max(3),
      followThrough: z.number().min(1).max(3),
    })
    .optional(),
  guidanceMode: z.string().optional(),
});

type CreateUserBody = z.infer<typeof createUserSchema>;
type UpdateProfileBody = z.infer<typeof updateProfileSchema>;

/**
 * @desc    Create a new user
 * @route   POST /api/users
 */
export const createUser = async (req: Request, res: Response): Promise<void> => {
  const validated: CreateUserBody = createUserSchema.parse(req.body);

  const user = await User.create(validated);

  res.status(201).json({
    data: {
      _id: user._id,
      email: user.email,
      username: user.username,
      onboardingComplete: user.onboardingComplete,
      createdAt: user.createdAt,
    },
  });
};

/**
 * @desc    Get user by ID
 * @route   GET /api/users/:userId
 */
export const getUser = async (req: Request, res: Response): Promise<void> => {
  const user = await User.findById(req.params['userId']).select('-password');

  if (!user) {
    throw new NotFoundError('User', 'USER_NOT_FOUND');
  }

  res.json({ data: user });
};

/**
 * @desc    Update user profile (bulk onboarding submission)
 * @route   PUT /api/users/:userId/profile
 */
export const updateProfile = async (req: Request, res: Response): Promise<void> => {
  const validated: UpdateProfileBody = updateProfileSchema.parse(req.body);

  const user = await User.findById(req.params['userId']);

  if (!user) {
    throw new NotFoundError('User', 'USER_NOT_FOUND');
  }

  // Merge existing profile with new data (use toObject() on the parent to avoid subdoc typing issues)
  const existingProfile = user.toObject().profile ?? {};
  user.profile = {
    ...existingProfile,
    ...validated,
  };

  // Calculate domain scores if we have the assessment data
  const domainScores = calculateDomainScores(user.profile);
  user.profile.domainScores = domainScores;

  // Mark onboarding complete if all scores calculated
  if (isOnboardingComplete(domainScores)) {
    user.onboardingComplete = true;
  }

  await user.save();

  res.json({
    data: {
      _id: user._id,
      onboardingComplete: user.onboardingComplete,
      profile: user.profile,
    },
  });
};
