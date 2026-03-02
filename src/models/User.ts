import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import { IUser } from '../types';

const domainScoreSchema = new mongoose.Schema(
  {
    score: { type: Number },
    band: { type: String, enum: ['True North', 'Functional', 'Magnetic Interference'] },
  },
  { _id: false }
);

const profileSchema = new mongoose.Schema(
  {
    // Onboarding responses
    primaryReason: { type: String },
    leadershipScope: { type: String },
    currentStruggles: [{ type: String }],
    archetype: { type: String },
    tonePreference: { type: String },

    // Personal Leadership domain (1-3 scale)
    personalLeadership: {
      steadiness: { type: Number, min: 1, max: 3 },
      awareness: { type: Number, min: 1, max: 3 },
      recovery: { type: Number, min: 1, max: 3 },
    },

    // People Leadership domain (1-3 scale)
    peopleLeadership: {
      conflictConfidence: { type: Number, min: 1, max: 3 },
      difficultConversations: { type: Number, min: 1, max: 3 },
      trustBuilding: { type: Number, min: 1, max: 3 },
    },

    // Performance Leadership domain (1-3 scale)
    performanceLeadership: {
      decisionClarity: { type: Number, min: 1, max: 3 },
      prioritization: { type: Number, min: 1, max: 3 },
      followThrough: { type: Number, min: 1, max: 3 },
    },

    // Calculated scores
    domainScores: {
      personal: domainScoreSchema,
      people: domainScoreSchema,
      performance: domainScoreSchema,
    },

    guidanceMode: { type: String },
  },
  { _id: false }
);

const userSchema = new mongoose.Schema<IUser>(
  {
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    username: {
      type: String,
      required: [true, 'Username is required'],
      trim: true,
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      select: false,
    },
    phoneNumber: {
      type: String,
      trim: true,
    },
    onboardingComplete: {
      type: Boolean,
      default: false,
    },
    profile: profileSchema,
  },
  {
    timestamps: true,
  }
);

// NOTE: existing users with plain-text passwords will not be hashed until they re-save.
// This hook only fires on save(), not findOneAndUpdate().
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods['comparePassword'] = async function (
  candidate: string
): Promise<boolean> {
  return bcrypt.compare(candidate, this.password as string);
};

export default mongoose.model<IUser>('User', userSchema);
