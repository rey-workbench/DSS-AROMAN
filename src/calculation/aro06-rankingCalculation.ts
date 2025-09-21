import { CostBenefitResult, RankingResult } from "../types";

export function calculateRanking(
  costBenefitResults: CostBenefitResult[],
  lambda: number
): RankingResult[] {
  const rankings: RankingResult[] = [];

  for (let i = 0; i < costBenefitResults.length; i++) {
    const Li = costBenefitResults[i].cost;
    const Pi = costBenefitResults[i].benefit;
    const Ri = Math.pow(Li, lambda) + Math.pow(Pi, 1 - lambda);

    rankings[i] = {
      alternative: i + 1,
      Li: Li,
      Pi: Pi,
      Ri: Ri,
      rank: 0,
    };
  }

  rankings.sort((a, b) => b.Ri - a.Ri);

  for (let i = 0; i < rankings.length; i++) {
    rankings[i].rank = i + 1;
  }

  return rankings;
}
