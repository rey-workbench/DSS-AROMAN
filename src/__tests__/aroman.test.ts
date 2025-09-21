// TypeScript Jest tests untuk dss-aroman core functions
import {
  calculate,
  calculateAroman,
  calculateRankAroman,
  rank,
} from "../aroman";
import {
  AromanInput,
  AromanResult,
  CriteriaType,
  RankingResult,
} from "../types";

describe("AROMAN Core Functions", () => {
  const testMatrix: number[][] = [
    [8, 7, 6, 9],
    [6, 8, 7, 5],
    [9, 6, 8, 7],
    [7, 9, 5, 8],
  ];

  const testWeights: number[] = [0.3, 0.25, 0.25, 0.2];
  const testCriteriaTypes: CriteriaType[] = [
    "benefit",
    "benefit",
    "cost",
    "benefit",
  ];

  describe("calculateRankAroman core function", () => {
    test("should calculate ranking with default parameters", () => {
      const result: RankingResult[] = calculateRankAroman(
        testMatrix,
        testWeights,
        testCriteriaTypes
      );

      expect(result).toBeDefined();
      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBe(4);

      // Verify structure
      result.forEach((item: RankingResult) => {
        expect(typeof item.alternative).toBe("number");
        expect(typeof item.Li).toBe("number");
        expect(typeof item.Pi).toBe("number");
        expect(typeof item.Ri).toBe("number");
        expect(typeof item.rank).toBe("number");
        expect(item.rank).toBeGreaterThan(0);
        expect(item.rank).toBeLessThanOrEqual(4);
      });

      // Verify sorting (highest Ri should be rank 1)
      expect(result[0].rank).toBe(1);
      expect(result[result.length - 1].rank).toBe(4);

      for (let i = 0; i < result.length - 1; i++) {
        expect(result[i].Ri).toBeGreaterThanOrEqual(result[i + 1].Ri);
      }
    });

    test("should calculate ranking with custom beta and lambda", () => {
      const result: RankingResult[] = calculateRankAroman(
        testMatrix,
        testWeights,
        testCriteriaTypes,
        0.7,
        0.3
      );

      expect(result).toBeDefined();
      expect(result.length).toBe(4);

      // Different parameters might yield different results
      const defaultResult = calculateRankAroman(
        testMatrix,
        testWeights,
        testCriteriaTypes
      );
      expect(result).not.toEqual(defaultResult);
    });

    test("should handle edge case: identical matrix values", () => {
      const identicalMatrix = [
        [5, 5, 5, 5],
        [5, 5, 5, 5],
        [5, 5, 5, 5],
      ];

      const result = calculateRankAroman(
        identicalMatrix,
        testWeights,
        testCriteriaTypes
      );
      expect(result).toBeDefined();
      expect(result.length).toBe(3);

      // All alternatives should have same or similar scores
      const scores = result.map((r) => r.Ri);
      const uniqueScores = [...new Set(scores)];
      expect(uniqueScores.length).toBeLessThanOrEqual(2); // Allow for floating point differences
    });

    test("should handle mixed criteria types correctly", () => {
      const mixedCriteria: CriteriaType[] = [
        "benefit",
        "cost",
        "benefit",
        "cost",
      ];
      const result = calculateRankAroman(
        testMatrix,
        testWeights,
        mixedCriteria
      );

      expect(result).toBeDefined();
      expect(result.length).toBe(4);

      // Verify Li (cost) and Pi (benefit) are calculated
      result.forEach((item) => {
        expect(item.Li).toBeGreaterThanOrEqual(0);
        expect(item.Pi).toBeGreaterThanOrEqual(0);
      });
    });
  });

  describe("calculateAroman full calculation", () => {
    test("should return complete calculation steps", () => {
      const result: AromanResult = calculateAroman(
        testMatrix,
        testWeights,
        testCriteriaTypes
      );

      expect(result).toBeDefined();
      expect(result.linearMatrix).toBeDefined();
      expect(result.vectorMatrix).toBeDefined();
      expect(result.aggregatedMatrix).toBeDefined();
      expect(result.weightedMatrix).toBeDefined();
      expect(result.costBenefitResults).toBeDefined();
      expect(result.ranking).toBeDefined();

      // Check dimensions
      expect(result.linearMatrix.length).toBe(4);
      expect(result.linearMatrix[0].length).toBe(4);
      expect(result.vectorMatrix.length).toBe(4);
      expect(result.vectorMatrix[0].length).toBe(4);

      // Linear normalization should be between 0 and 1
      result.linearMatrix.forEach((row) => {
        row.forEach((value) => {
          expect(value).toBeGreaterThanOrEqual(0);
          expect(value).toBeLessThanOrEqual(1);
        });
      });

      // Vector normalization values should be positive
      result.vectorMatrix.forEach((row) => {
        row.forEach((value) => {
          expect(value).toBeGreaterThanOrEqual(0);
        });
      });
    });

    test("should maintain consistency between steps", () => {
      const result = calculateAroman(
        testMatrix,
        testWeights,
        testCriteriaTypes
      );

      // Ranking from full calculation should match standalone ranking
      const standaloneRanking = calculateRankAroman(
        testMatrix,
        testWeights,
        testCriteriaTypes
      );
      expect(result.ranking).toEqual(standaloneRanking);

      // Cost-benefit results should have correct length
      expect(result.costBenefitResults.length).toBe(testMatrix.length);

      // Each alternative should have cost and benefit values
      result.costBenefitResults.forEach((cb, index) => {
        expect(typeof cb.cost).toBe("number");
        expect(typeof cb.benefit).toBe("number");
        expect(cb.cost).toBeGreaterThanOrEqual(0);
        expect(cb.benefit).toBeGreaterThanOrEqual(0);

        // Should match corresponding ranking values
        const rankingItem = result.ranking.find(
          (r) => r.alternative === index + 1
        );
        expect(rankingItem).toBeDefined();
        expect(rankingItem!.Li).toBeCloseTo(cb.cost, 10);
        expect(rankingItem!.Pi).toBeCloseTo(cb.benefit, 10);
      });
    });
  });

  describe("Input validation", () => {
    test("should throw error for empty matrix", () => {
      expect(() => {
        calculateRankAroman([], testWeights, testCriteriaTypes);
      }).toThrow("Matrix tidak boleh kosong");
    });

    test("should throw error for empty weights", () => {
      expect(() => {
        calculateRankAroman(testMatrix, [], testCriteriaTypes);
      }).toThrow("Weights tidak boleh kosong");
    });

    test("should throw error for empty criteria types", () => {
      expect(() => {
        calculateRankAroman(testMatrix, testWeights, []);
      }).toThrow("Criteria types tidak boleh kosong");
    });

    test("should throw error for dimension mismatch", () => {
      expect(() => {
        calculateRankAroman(testMatrix, [0.5, 0.5], testCriteriaTypes);
      }).toThrow(/Jumlah kolom matrix.*harus sama dengan jumlah weights/);

      expect(() => {
        calculateRankAroman(testMatrix, testWeights, ["benefit", "cost"]);
      }).toThrow(
        /Jumlah kolom matrix.*harus sama dengan jumlah criteria types/
      );
    });

    test("should throw error for invalid beta values", () => {
      expect(() => {
        calculateRankAroman(testMatrix, testWeights, testCriteriaTypes, -0.1);
      }).toThrow("Beta harus antara 0 dan 1");

      expect(() => {
        calculateRankAroman(testMatrix, testWeights, testCriteriaTypes, 1.1);
      }).toThrow("Beta harus antara 0 dan 1");
    });

    test("should throw error for invalid lambda values", () => {
      expect(() => {
        calculateRankAroman(
          testMatrix,
          testWeights,
          testCriteriaTypes,
          0.5,
          -0.1
        );
      }).toThrow("Lambda harus antara 0 dan 1");

      expect(() => {
        calculateRankAroman(
          testMatrix,
          testWeights,
          testCriteriaTypes,
          0.5,
          1.1
        );
      }).toThrow("Lambda harus antara 0 dan 1");
    });

    test("should throw error for inconsistent matrix rows", () => {
      const inconsistentMatrix = [
        [8, 7, 6, 9],
        [6, 8], // Missing values
        [9, 6, 8, 7],
      ];

      expect(() => {
        calculateRankAroman(inconsistentMatrix, testWeights, testCriteriaTypes);
      }).toThrow(/Baris.*harus memiliki.*kolom/);
    });
  });

  describe("Compatibility wrapper functions", () => {
    test("rank function should work with AromanInput object", () => {
      const input: AromanInput = {
        matrix: testMatrix,
        weights: testWeights,
        criteriaTypes: testCriteriaTypes,
        options: {
          beta: 0.6,
          lambda: 0.4,
        },
      };

      const result: RankingResult[] = rank(input);
      expect(result).toBeDefined();
      expect(result.length).toBe(4);

      // Should match direct function call
      const directResult = calculateRankAroman(
        testMatrix,
        testWeights,
        testCriteriaTypes,
        0.6,
        0.4
      );
      expect(result).toEqual(directResult);
    });

    test("calculate function should work with AromanInput object", () => {
      const input: AromanInput = {
        matrix: testMatrix,
        weights: testWeights,
        criteriaTypes: testCriteriaTypes,
        options: {
          beta: 0.8,
          lambda: 0.2,
        },
      };

      const result: AromanResult = calculate(input);
      expect(result).toBeDefined();

      // Should match direct function call
      const directResult = calculateAroman(
        testMatrix,
        testWeights,
        testCriteriaTypes,
        0.8,
        0.2
      );
      expect(result).toEqual(directResult);
    });

    test("wrapper functions should use default values when options not provided", () => {
      const input: AromanInput = {
        matrix: testMatrix,
        weights: testWeights,
        criteriaTypes: testCriteriaTypes,
      };

      const rankResult = rank(input);
      const calculateResult = calculate(input);

      // Should match default parameter calls
      const defaultRank = calculateRankAroman(
        testMatrix,
        testWeights,
        testCriteriaTypes
      );
      const defaultCalculate = calculateAroman(
        testMatrix,
        testWeights,
        testCriteriaTypes
      );

      expect(rankResult).toEqual(defaultRank);
      expect(calculateResult).toEqual(defaultCalculate);
    });
  });

  describe("Mathematical properties", () => {
    test("should preserve ranking order consistency", () => {
      // Multiple runs should produce same results
      const result1 = calculateRankAroman(
        testMatrix,
        testWeights,
        testCriteriaTypes
      );
      const result2 = calculateRankAroman(
        testMatrix,
        testWeights,
        testCriteriaTypes
      );

      expect(result1).toEqual(result2);
    });

    test("should handle extreme parameter values", () => {
      // Beta = 0 (only vector normalization)
      const result1 = calculateRankAroman(
        testMatrix,
        testWeights,
        testCriteriaTypes,
        0,
        0.5
      );
      expect(result1).toBeDefined();

      // Beta = 1 (only linear normalization)
      const result2 = calculateRankAroman(
        testMatrix,
        testWeights,
        testCriteriaTypes,
        1,
        0.5
      );
      expect(result2).toBeDefined();

      // Lambda = 0 (only benefit criteria)
      const result3 = calculateRankAroman(
        testMatrix,
        testWeights,
        testCriteriaTypes,
        0.5,
        0
      );
      expect(result3).toBeDefined();

      // Lambda = 1 (only cost criteria)
      const result4 = calculateRankAroman(
        testMatrix,
        testWeights,
        testCriteriaTypes,
        0.5,
        1
      );
      expect(result4).toBeDefined();

      // All should have different rankings
      const rankings = [result1, result2, result3, result4].map((r) =>
        r.map((item) => item.alternative)
      );

      // At least some should be different
      const uniqueRankings = [
        ...new Set(rankings.map((r) => JSON.stringify(r))),
      ];
      expect(uniqueRankings.length).toBeGreaterThan(1);
    });
  });
});
