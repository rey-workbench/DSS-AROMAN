import { CostBenefitResult, CriteriaType } from "../types";

export function calculateCostBenefit(
  weightedMatrix: number[][],
  criteriaTypes: CriteriaType[]
): CostBenefitResult[] {
  const rows = weightedMatrix.length;
  const cols = weightedMatrix[0].length;
  const results: CostBenefitResult[] = [];

  for (let i = 0; i < rows; i++) {
    let costSum = 0;
    let benefitSum = 0;

    for (let j = 0; j < cols; j++) {
      if (criteriaTypes[j] === "cost") {
        costSum += weightedMatrix[i][j];
      } else {
        benefitSum += weightedMatrix[i][j];
      }
    }

    results[i] = {
      cost: costSum,
      benefit: benefitSum,
    };
  }
  return results;
}
