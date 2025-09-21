// TypeScript Jest tests untuk dss-aroman index
import {
  AromanInput,
  AromanResult,
  calculate,
  calculateAroman,
  calculateRankAroman,
  CriteriaType,
  rank,
  RankingResult,
} from "../index";

describe("DSS Aroman Index Exports", () => {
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

  describe("Type checking and exports", () => {
    test("should export all main functions", () => {
      expect(typeof calculateRankAroman).toBe("function");
      expect(typeof calculateAroman).toBe("function");
      expect(typeof rank).toBe("function");
      expect(typeof calculate).toBe("function");
    });

    test("calculateRankAroman should return properly typed results", () => {
      const result: RankingResult[] = calculateRankAroman(
        testMatrix,
        testWeights,
        testCriteriaTypes
      );

      expect(result).toBeDefined();
      expect(Array.isArray(result)).toBe(true);

      result.forEach((item: RankingResult) => {
        expect(typeof item.alternative).toBe("number");
        expect(typeof item.Li).toBe("number");
        expect(typeof item.Pi).toBe("number");
        expect(typeof item.Ri).toBe("number");
        expect(typeof item.rank).toBe("number");
      });
    });

    test("calculateAroman should return properly typed results", () => {
      const result: AromanResult = calculateAroman(
        testMatrix,
        testWeights,
        testCriteriaTypes
      );

      expect(result).toBeDefined();
      expect(Array.isArray(result.linearMatrix)).toBe(true);
      expect(Array.isArray(result.vectorMatrix)).toBe(true);
      expect(Array.isArray(result.aggregatedMatrix)).toBe(true);
      expect(Array.isArray(result.weightedMatrix)).toBe(true);
      expect(Array.isArray(result.costBenefitResults)).toBe(true);
      expect(Array.isArray(result.ranking)).toBe(true);
    });
  });

  describe("Function signatures and optional parameters", () => {
    test("calculateRankAroman with all parameters", () => {
      const result = calculateRankAroman(
        testMatrix,
        testWeights,
        testCriteriaTypes,
        0.7,
        0.3
      );
      expect(result).toBeDefined();
      expect(result.length).toBe(4);
    });

    test("calculateRankAroman with partial parameters (beta only)", () => {
      const result = calculateRankAroman(
        testMatrix,
        testWeights,
        testCriteriaTypes,
        0.8
      );
      expect(result).toBeDefined();
      expect(result.length).toBe(4);
    });

    test("calculateAroman with all parameters", () => {
      const result = calculateAroman(
        testMatrix,
        testWeights,
        testCriteriaTypes,
        0.6,
        0.4
      );
      expect(result).toBeDefined();
    });

    test("calculateAroman with default parameters", () => {
      const result = calculateAroman(
        testMatrix,
        testWeights,
        testCriteriaTypes
      );
      expect(result).toBeDefined();
    });
  });

  describe("Object input compatibility", () => {
    test("rank function with complete AromanInput", () => {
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
    });

    test("calculate function with complete AromanInput", () => {
      const input: AromanInput = {
        matrix: testMatrix,
        weights: testWeights,
        criteriaTypes: testCriteriaTypes,
        options: {
          beta: 0.7,
          lambda: 0.3,
        },
      };

      const result: AromanResult = calculate(input);
      expect(result).toBeDefined();
    });

    test("rank function without options", () => {
      const input: AromanInput = {
        matrix: testMatrix,
        weights: testWeights,
        criteriaTypes: testCriteriaTypes,
      };

      const result: RankingResult[] = rank(input);
      expect(result).toBeDefined();
      expect(result.length).toBe(4);
    });

    test("calculate function without options", () => {
      const input: AromanInput = {
        matrix: testMatrix,
        weights: testWeights,
        criteriaTypes: testCriteriaTypes,
      };

      const result: AromanResult = calculate(input);
      expect(result).toBeDefined();
    });
  });

  describe("Type safety and error handling", () => {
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
    });

    test("should throw typed errors for invalid inputs", () => {
      expect(() => {
        calculateRankAroman([], testWeights, testCriteriaTypes);
      }).toThrow("Matrix tidak boleh kosong");

      expect(() => {
        calculateRankAroman(testMatrix, [], testCriteriaTypes);
      }).toThrow("Weights tidak boleh kosong");

      expect(() => {
        calculateRankAroman(testMatrix, testWeights, []);
      }).toThrow("Criteria types tidak boleh kosong");
    });

    test("should validate parameter ranges", () => {
      expect(() => {
        calculateRankAroman(testMatrix, testWeights, testCriteriaTypes, 1.5);
      }).toThrow("Beta harus antara 0 dan 1");

      expect(() => {
        calculateRankAroman(
          testMatrix,
          testWeights,
          testCriteriaTypes,
          0.5,
          2.0
        );
      }).toThrow("Lambda harus antara 0 dan 1");
    });
  });

  describe("Return value consistency", () => {
    test("should return consistent ranking order", () => {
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

    test("ranking should be properly sorted", () => {
      const result = calculateRankAroman(
        testMatrix,
        testWeights,
        testCriteriaTypes
      );

      for (let i = 0; i < result.length - 1; i++) {
        expect(result[i].Ri).toBeGreaterThanOrEqual(result[i + 1].Ri);
        expect(result[i].rank).toBe(i + 1);
      }
    });

    test("should maintain matrix dimensions in results", () => {
      const result = calculateAroman(
        testMatrix,
        testWeights,
        testCriteriaTypes
      );

      expect(result.linearMatrix.length).toBe(testMatrix.length);
      expect(result.linearMatrix[0].length).toBe(testMatrix[0].length);
      expect(result.vectorMatrix.length).toBe(testMatrix.length);
      expect(result.vectorMatrix[0].length).toBe(testMatrix[0].length);
    });
  });
});
