interface AromanOptions {
    beta?: number;
    lambda?: number;
}
interface AromanResult {
    linearMatrix: number[][];
    vectorMatrix: number[][];
    aggregatedMatrix: number[][];
    weightedMatrix: number[][];
    costBenefitResults: CostBenefitResult[];
    ranking: RankingResult[];
}
interface CostBenefitResult {
    cost: number;
    benefit: number;
}
interface RankingResult {
    alternative: number;
    Li: number;
    Pi: number;
    Ri: number;
    rank: number;
}
type CriteriaType = "benefit" | "cost";
interface AromanInput {
    matrix: number[][];
    weights: number[];
    criteriaTypes: CriteriaType[];
    options?: AromanOptions;
}

/**
 * AROMAN (Alternative Ranking Order Method Accounting for two-step Normalization) implementation
 * Full function-based approach for ranking alternatives
 */

/**
 * Function untuk menghitung ranking alternatif menggunakan metode AROMAN
 * @param matrix - Matrix keputusan (m x n) dimana m = alternatif, n = kriteria
 * @param weights - Array bobot kriteria [0-1]
 * @param criteriaTypes - Array tipe kriteria ("benefit" atau "cost")
 * @param beta - Weighting factor untuk aggregated normalization (0-1), default: 0.5
 * @param lambda - Coefficient untuk ranking calculation (0-1), default: 0.5
 * @returns Array ranking hasil
 */
declare function calculateRankAroman(matrix: number[][], weights: number[], criteriaTypes: CriteriaType[], beta?: number, lambda?: number): RankingResult[];
/**
 * Function untuk menghitung hasil lengkap AROMAN
 * @param matrix - Matrix keputusan
 * @param weights - Array bobot kriteria
 * @param criteriaTypes - Array tipe kriteria
 * @param beta - Weighting factor (default: 0.5)
 * @param lambda - Coefficient (default: 0.5)
 * @returns Hasil lengkap semua tahap perhitungan
 */
declare function calculateAroman(matrix: number[][], weights: number[], criteriaTypes: CriteriaType[], beta?: number, lambda?: number): AromanResult;
declare function rank(input: AromanInput): RankingResult[];
declare function calculate(input: AromanInput): AromanResult;

export { calculate, calculateAroman, calculateRankAroman, rank };
export type { AromanInput, AromanOptions, AromanResult, CostBenefitResult, CriteriaType, RankingResult };
