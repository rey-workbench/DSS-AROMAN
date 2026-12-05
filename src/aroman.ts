/**
 * AROMAN (Alternative Ranking Order Method Accounting for two-step Normalization) implementation
 * Full function-based approach for ranking alternatives
 */

import {
  AromanInput,
  AromanResult,
  CriteriaType,
  RankingResult,
} from "./types";

import { linearNormalization } from "./calculation/aro01-linearNormalization";
import { vectorNormalization } from "./calculation/aro02-vectorNormalization";
import { aggregatedNormalization } from "./calculation/aro03-aggregatedNormalization";
import { multiplyByWeights } from "./calculation/aro04-weightMultiplication";
import { calculateCostBenefit } from "./calculation/aro05-costBenefitCalculation";
import { calculateRanking } from "./calculation/aro06-rankingCalculation";

/**
 * Validasi input parameters
 */
function validateInputs(
  matrix: number[][],
  weights: number[],
  criteriaTypes: CriteriaType[],
  beta: number,
  lambda: number
): void {
  if (!matrix || matrix.length === 0) {
    throw new Error("Matrix cannot be empty");
  }

  if (!weights || weights.length === 0) {
    throw new Error("Weights cannot be empty");
  }

  if (!criteriaTypes || criteriaTypes.length === 0) {
    throw new Error("Criteria types cannot be empty");
  }

  const m = matrix.length;
  const n = matrix[0]?.length || 0;

  if (n !== weights.length) {
    throw new Error(
      `Matrix column count (${n}) must match weights length (${weights.length})`
    );
  }

  if (n !== criteriaTypes.length) {
    throw new Error(
      `Matrix column count (${n}) must match criteria types length (${criteriaTypes.length})`
    );
  }

  for (let i = 0; i < m; i++) {
    if (!matrix[i] || matrix[i].length !== n) {
      throw new Error(`Row ${i + 1} must have ${n} columns`);
    }
  }

  if (beta < 0 || beta > 1) {
    throw new Error("Beta must be between 0 and 1");
  }

  if (lambda < 0 || lambda > 1) {
    throw new Error("Lambda must be between 0 and 1");
  }
}

/**
 * Function untuk menghitung ranking alternatif menggunakan metode AROMAN
 * @param matrix - Matrix keputusan (m x n) dimana m = alternatif, n = kriteria
 * @param weights - Array bobot kriteria [0-1]
 * @param criteriaTypes - Array tipe kriteria ("benefit" atau "cost")
 * @param beta - Weighting factor untuk aggregated normalization (0-1), default: 0.5
 * @param lambda - Coefficient untuk ranking calculation (0-1), default: 0.5
 * @returns Array ranking hasil
 */
export function calculateRankAroman(
  matrix: number[][],
  weights: number[],
  criteriaTypes: CriteriaType[],
  beta: number = 0.5,
  lambda: number = 0.5
): RankingResult[] {
  validateInputs(matrix, weights, criteriaTypes, beta, lambda);

  // ARO-01: Linear Normalization
  const linearMatrix = linearNormalization(matrix);

  // ARO-02: Vector Normalization
  const vectorMatrix = vectorNormalization(matrix);

  // ARO-03: Aggregated Normalization
  const aggregatedMatrix = aggregatedNormalization(
    linearMatrix,
    vectorMatrix,
    beta
  );

  // ARO-04: Weight Multiplication
  const weightedMatrix = multiplyByWeights(aggregatedMatrix, weights);

  // ARO-05: Cost-Benefit Calculation
  const costBenefitResults = calculateCostBenefit(
    weightedMatrix,
    criteriaTypes
  );

  // ARO-06: Ranking Calculation
  const ranking = calculateRanking(costBenefitResults, lambda);

  return ranking;
}

/**
 * Function untuk menghitung hasil lengkap AROMAN
 * @param matrix - Matrix keputusan
 * @param weights - Array bobot kriteria
 * @param criteriaTypes - Array tipe kriteria
 * @param beta - Weighting factor (default: 0.5)
 * @param lambda - Coefficient (default: 0.5)
 * @returns Hasil lengkap semua tahap perhitungan
 */
export function calculateAroman(
  matrix: number[][],
  weights: number[],
  criteriaTypes: CriteriaType[],
  beta: number = 0.5,
  lambda: number = 0.5
): AromanResult {
  validateInputs(matrix, weights, criteriaTypes, beta, lambda);

  // Semua tahap perhitungan
  const linearMatrix = linearNormalization(matrix);
  const vectorMatrix = vectorNormalization(matrix);
    const aggregatedMatrix = aggregatedNormalization(
      linearMatrix,
      vectorMatrix,
    beta
    );
  const weightedMatrix = multiplyByWeights(aggregatedMatrix, weights);
    const costBenefitResults = calculateCostBenefit(
      weightedMatrix,
    criteriaTypes
    );
  const ranking = calculateRanking(costBenefitResults, lambda);

    return {
    linearMatrix,
    vectorMatrix,
    aggregatedMatrix,
    weightedMatrix,
    costBenefitResults,
    ranking,
  };
}

// Compatibility functions untuk object input
export function rank(input: AromanInput): RankingResult[] {
  const { matrix, weights, criteriaTypes, options = {} } = input;
  const { beta = 0.5, lambda = 0.5 } = options;

  return calculateRankAroman(matrix, weights, criteriaTypes, beta, lambda);
}

export function calculate(input: AromanInput): AromanResult {
  const { matrix, weights, criteriaTypes, options = {} } = input;
  const { beta = 0.5, lambda = 0.5 } = options;

  return calculateAroman(matrix, weights, criteriaTypes, beta, lambda);
}
