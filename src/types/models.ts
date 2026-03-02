import { Types } from 'mongoose';
import { BandLabel, DomainScoreResult } from './scoring';

export interface IDomainScore {
  score?: number;
  band?: BandLabel;
}

export interface IPersonalLeadership {
  steadiness?: number;
  awareness?: number;
  recovery?: number;
}

export interface IPeopleLeadership {
  conflictConfidence?: number;
  difficultConversations?: number;
  trustBuilding?: number;
}

export interface IPerformanceLeadership {
  decisionClarity?: number;
  prioritization?: number;
  followThrough?: number;
}

export interface IUserProfile {
  primaryReason?: string;
  leadershipScope?: string;
  currentStruggles?: string[];
  archetype?: string;
  tonePreference?: string;
  personalLeadership?: IPersonalLeadership;
  peopleLeadership?: IPeopleLeadership;
  performanceLeadership?: IPerformanceLeadership;
  domainScores?: {
    personal?: DomainScoreResult | null;
    people?: DomainScoreResult | null;
    performance?: DomainScoreResult | null;
  };
  guidanceMode?: string;
}

export interface IUser {
  email: string;
  username: string;
  password: string;
  phoneNumber?: string;
  onboardingComplete: boolean;
  profile?: IUserProfile;
  createdAt?: Date;
  updatedAt?: Date;
  comparePassword(candidate: string): Promise<boolean>;
}

export interface IMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
}

export interface IConversation {
  userId: Types.ObjectId;
  title: string;
  messages: IMessage[];
  createdAt?: Date;
  updatedAt?: Date;
}
