(function (global, factory) {
    typeof exports === 'object' && typeof module !== 'undefined' ? factory(exports) :
    typeof define === 'function' && define.amd ? define(['exports'], factory) :
    (global = typeof globalThis !== 'undefined' ? globalThis : global || self, factory(global.DSSAroman = {}));
})(this, (function (exports) { 'use strict';

    function linearNormalization(matrix) {
        const rows = matrix.length;
        const cols = matrix[0].length;
        const normalizedMatrix = [];
        for (let i = 0; i < rows; i++) {
            normalizedMatrix[i] = [];
            for (let j = 0; j < cols; j++) {
                const column = matrix.map((row) => row[j]);
                const minVal = Math.min(...column);
                const maxVal = Math.max(...column);
                if (maxVal === minVal) {
                    normalizedMatrix[i][j] = 0;
                }
                else {
                    normalizedMatrix[i][j] = (matrix[i][j] - minVal) / (maxVal - minVal);
                }
            }
        }
        return normalizedMatrix;
    }

    function vectorNormalization(matrix) {
        const rows = matrix.length;
        const cols = matrix[0].length;
        const normalizedMatrix = [];
        for (let j = 0; j < cols; j++) {
            let sumSquared = 0;
            for (let i = 0; i < rows; i++) {
                sumSquared += Math.pow(matrix[i][j], 2);
            }
            const sqrtSum = Math.sqrt(sumSquared);
            for (let i = 0; i < rows; i++) {
                if (!normalizedMatrix[i]) {
                    normalizedMatrix[i] = [];
                }
                normalizedMatrix[i][j] = sqrtSum === 0 ? 0 : matrix[i][j] / sqrtSum;
            }
        }
        return normalizedMatrix;
    }

    function aggregatedNormalization(linearMatrix, vectorMatrix, beta) {
        const rows = linearMatrix.length;
        const cols = linearMatrix[0].length;
        const aggregatedMatrix = [];
        for (let i = 0; i < rows; i++) {
            aggregatedMatrix[i] = [];
            for (let j = 0; j < cols; j++) {
                aggregatedMatrix[i][j] =
                    (beta * linearMatrix[i][j] + (1 - beta) * vectorMatrix[i][j]) / 2;
            }
        }
        return aggregatedMatrix;
    }

    function multiplyByWeights(matrix, weights) {
        const rows = matrix.length;
        const cols = matrix[0].length;
        const weightedMatrix = [];
        for (let i = 0; i < rows; i++) {
            weightedMatrix[i] = [];
            for (let j = 0; j < cols; j++) {
                weightedMatrix[i][j] = weights[j] * matrix[i][j];
            }
        }
        return weightedMatrix;
    }

    function calculateCostBenefit(weightedMatrix, criteriaTypes) {
        const rows = weightedMatrix.length;
        const cols = weightedMatrix[0].length;
        const results = [];
        for (let i = 0; i < rows; i++) {
            let costSum = 0;
            let benefitSum = 0;
            for (let j = 0; j < cols; j++) {
                if (criteriaTypes[j] === "cost") {
                    costSum += weightedMatrix[i][j];
                }
                else {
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

    function calculateRanking(costBenefitResults, lambda) {
        const rankings = [];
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

    /**
     * AROMAN (Alternative Ranking Order Method Accounting for two-step Normalization) implementation
     * Full function-based approach for ranking alternatives
     */
    /**
     * Validasi input parameters
     */
    function validateInputs(matrix, weights, criteriaTypes, beta, lambda) {
        if (!matrix || matrix.length === 0) {
            throw new Error("Matrix tidak boleh kosong");
        }
        if (!weights || weights.length === 0) {
            throw new Error("Weights tidak boleh kosong");
        }
        if (!criteriaTypes || criteriaTypes.length === 0) {
            throw new Error("Criteria types tidak boleh kosong");
        }
        const m = matrix.length;
        const n = matrix[0]?.length || 0;
        if (n !== weights.length) {
            throw new Error(`Jumlah kolom matrix (${n}) harus sama dengan jumlah weights (${weights.length})`);
        }
        if (n !== criteriaTypes.length) {
            throw new Error(`Jumlah kolom matrix (${n}) harus sama dengan jumlah criteria types (${criteriaTypes.length})`);
        }
        for (let i = 0; i < m; i++) {
            if (!matrix[i] || matrix[i].length !== n) {
                throw new Error(`Baris ${i + 1} harus memiliki ${n} kolom`);
            }
        }
        if (beta < 0 || beta > 1) {
            throw new Error("Beta harus antara 0 dan 1");
        }
        if (lambda < 0 || lambda > 1) {
            throw new Error("Lambda harus antara 0 dan 1");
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
    function calculateRankAroman(matrix, weights, criteriaTypes, beta = 0.5, lambda = 0.5) {
        validateInputs(matrix, weights, criteriaTypes, beta, lambda);
        // ARO-01: Linear Normalization
        const linearMatrix = linearNormalization(matrix);
        // ARO-02: Vector Normalization
        const vectorMatrix = vectorNormalization(matrix);
        // ARO-03: Aggregated Normalization
        const aggregatedMatrix = aggregatedNormalization(linearMatrix, vectorMatrix, beta);
        // ARO-04: Weight Multiplication
        const weightedMatrix = multiplyByWeights(aggregatedMatrix, weights);
        // ARO-05: Cost-Benefit Calculation
        const costBenefitResults = calculateCostBenefit(weightedMatrix, criteriaTypes);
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
    function calculateAroman(matrix, weights, criteriaTypes, beta = 0.5, lambda = 0.5) {
        validateInputs(matrix, weights, criteriaTypes, beta, lambda);
        // Semua tahap perhitungan
        const linearMatrix = linearNormalization(matrix);
        const vectorMatrix = vectorNormalization(matrix);
        const aggregatedMatrix = aggregatedNormalization(linearMatrix, vectorMatrix, beta);
        const weightedMatrix = multiplyByWeights(aggregatedMatrix, weights);
        const costBenefitResults = calculateCostBenefit(weightedMatrix, criteriaTypes);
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
    function rank(input) {
        const { matrix, weights, criteriaTypes, options = {} } = input;
        const { beta = 0.5, lambda = 0.5 } = options;
        return calculateRankAroman(matrix, weights, criteriaTypes, beta, lambda);
    }
    function calculate(input) {
        const { matrix, weights, criteriaTypes, options = {} } = input;
        const { beta = 0.5, lambda = 0.5 } = options;
        return calculateAroman(matrix, weights, criteriaTypes, beta, lambda);
    }

    exports.calculate = calculate;
    exports.calculateAroman = calculateAroman;
    exports.calculateRankAroman = calculateRankAroman;
    exports.rank = rank;

}));
