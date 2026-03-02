import { DOMAIN_WEIGHTS, BANDS } from '../utils/scoringConstants';
import { BandLabel, DomainScores, DomainScoreResult } from '../types';
import { IUserProfile, IPersonalLeadership, IPeopleLeadership, IPerformanceLeadership } from '../types';

const normalizeScore = (raw: number): number => {
  return 50 + (raw - 1) * 50;
};

const getBand = (score: number): BandLabel => {
  if (score >= BANDS.TRUE_NORTH.min) {
    return BANDS.TRUE_NORTH.label;
  }
  if (score >= BANDS.FUNCTIONAL.min) {
    return BANDS.FUNCTIONAL.label;
  }
  return BANDS.MAGNETIC_INTERFERENCE.label;
};

const calculateDomainScore = (
  answers: Record<string, number | undefined>,
  weights: Record<string, number>
): number | null => {
  let weightedSum = 0;

  for (const [key, weight] of Object.entries(weights)) {
    const rawValue = answers[key];
    if (rawValue == null) return null;

    const normalized = normalizeScore(rawValue);
    weightedSum += normalized * weight;
  }

  return Math.round(weightedSum);
};

export const calculateDomainScores = (profile: IUserProfile): DomainScores => {
  const result: DomainScores = {
    personal: null,
    people: null,
    performance: null,
  };

  if (profile.personalLeadership) {
    const answers = profile.personalLeadership as Record<string, number | undefined>;
    const score = calculateDomainScore(answers, DOMAIN_WEIGHTS.personal);
    if (score !== null) {
      result.personal = { score, band: getBand(score) } as DomainScoreResult;
    }
  }

  if (profile.peopleLeadership) {
    const answers = profile.peopleLeadership as Record<string, number | undefined>;
    const score = calculateDomainScore(answers, DOMAIN_WEIGHTS.people);
    if (score !== null) {
      result.people = { score, band: getBand(score) } as DomainScoreResult;
    }
  }

  if (profile.performanceLeadership) {
    const answers = profile.performanceLeadership as Record<string, number | undefined>;
    const score = calculateDomainScore(answers, DOMAIN_WEIGHTS.performance);
    if (score !== null) {
      result.performance = { score, band: getBand(score) } as DomainScoreResult;
    }
  }

  return result;
};

export const isOnboardingComplete = (domainScores: DomainScores): boolean => {
  return (
    domainScores.personal !== null &&
    domainScores.people !== null &&
    domainScores.performance !== null
  );
};

export { normalizeScore, getBand, calculateDomainScore };
