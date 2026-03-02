export type BandLabel = 'True North' | 'Functional' | 'Magnetic Interference';

export interface ScoreBand {
  min: number;
  max: number;
  label: BandLabel;
}

export interface DomainScoreResult {
  score: number;
  band: BandLabel;
}

export interface DomainScores {
  personal: DomainScoreResult | null;
  people: DomainScoreResult | null;
  performance: DomainScoreResult | null;
}
