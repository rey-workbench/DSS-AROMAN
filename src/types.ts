export interface AromanOptions {
  beta?: number; // Weighting factor untuk aggregated normalization (0-1), default: 0.5
  lambda?: number; // Coefficient of criterion variety untuk ranking (0-1), default: 0.5
}

export interface AromanResult {
  linearMatrix: number[][];
  vectorMatrix: number[][];
  aggregatedMatrix: number[][];
  weightedMatrix: number[][];
  costBenefitResults: CostBenefitResult[];
  ranking: RankingResult[];
}

export interface CostBenefitResult {
  cost: number;
  benefit: number;
}

export interface RankingResult {
  alternative: number;
  Li: number;
  Pi: number;
  Ri: number;
  rank: number;
}

export type CriteriaType = "benefit" | "cost";

export interface AromanInput {
  matrix: number[][];
  weights: number[];
  criteriaTypes: CriteriaType[];
  options?: AromanOptions;
}
