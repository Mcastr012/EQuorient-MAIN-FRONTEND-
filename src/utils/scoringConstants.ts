import { ScoreBand } from '../types';

interface BandMap {
  TRUE_NORTH: ScoreBand;
  FUNCTIONAL: ScoreBand;
  MAGNETIC_INTERFERENCE: ScoreBand;
}

export const DOMAIN_WEIGHTS = {
  personal: {
    steadiness: 0.4,
    awareness: 0.3,
    recovery: 0.3,
  },
  people: {
    conflictConfidence: 0.4,
    difficultConversations: 0.35,
    trustBuilding: 0.25,
  },
  performance: {
    decisionClarity: 0.4,
    prioritization: 0.35,
    followThrough: 0.25,
  },
} as const;

export const BANDS: BandMap = {
  TRUE_NORTH: { min: 116, max: 150, label: 'True North' },
  FUNCTIONAL: { min: 96, max: 115, label: 'Functional' },
  MAGNETIC_INTERFERENCE: { min: 50, max: 95, label: 'Magnetic Interference' },
};

export const PRIMARY_REASONS: string[] = [
  'Pressure or overload',
  'Needing clarity',
  'Conflict or tension',
  'Fatigue or burnout signs',
  'Self-awareness work',
  'Leadership growth & development',
  'Something else',
];

export const LEADERSHIP_SCOPES: string[] = ['0-2', '3-10', '11-40', '40-150', '150+'];

export const CURRENT_STRUGGLES: string[] = [
  'Staying steady under pressure',
  "Holding others' emotions",
  'Making clear decisions',
  'Managing the workload',
  'Navigating politics or culture',
  'Leading change',
  'Being seen or heard',
  'Setting boundaries',
  'Motivating people',
];

export const ARCHETYPES: string[] = [
  "I'm the one who fixes",
  "I'm the one who pushes",
  "I'm the one who protects",
  "I'm the one who thinks",
  "I'm the one who brings harmony",
  "I'm the one who charts direction",
];

export const TONE_PREFERENCES: string[] = [
  'Direct & efficient',
  'Warm & encouraging',
  'Calm & grounding',
  'Analytical & strategic',
  'Collaborative & conversational',
];

export const GUIDANCE_MODES: string[] = [
  'Help me stay steady under pressure',
  'Help me make clearer decisions',
  'Help me lead my people better',
  'Help me move work forward',
  'Help me grow as a leader',
];
