// Jest tests untuk dss-aroman package
const {
  calculateRankAroman,
  calculateAroman,
  rank,
  calculate,
} = require("../lib/index.cjs.js");

describe("DSS Aroman Package", () => {
  const testMatrix = [
    [8, 7, 6, 9],
    [6, 8, 7, 5],
    [9, 6, 8, 7],
    [7, 9, 5, 8],
  ];

  const testWeights = [0.3, 0.25, 0.25, 0.2];
  const testCriteriaTypes = ["benefit", "benefit", "cost", "benefit"];

  describe("calculateRankAroman function", () => {
    test("should return ranking results with default parameters", () => {
      const result = calculateRankAroman(
        testMatrix,
        testWeights,
        testCriteriaTypes
      );

      expect(result).toBeDefined();
      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBe(4);

      // Check result structure
      result.forEach((item) => {
        expect(item).toHaveProperty("alternative");
        expect(item).toHaveProperty("Li");
        expect(item).toHaveProperty("Pi");
        expect(item).toHaveProperty("Ri");
        expect(item).toHaveProperty("rank");
        expect(typeof item.alternative).toBe("number");
        expect(typeof item.Li).toBe("number");
        expect(typeof item.Pi).toBe("number");
        expect(typeof item.Ri).toBe("number");
        expect(typeof item.rank).toBe("number");
      });

      // Check if results are sorted by rank
      for (let i = 1; i < result.length; i++) {
        expect(result[i].rank).toBe(i + 1);
      }
    });

    test("should return ranking results with custom beta and lambda", () => {
      const result = calculateRankAroman(
        testMatrix,
        testWeights,
        testCriteriaTypes,
        0.7,
        0.3
      );

      expect(result).toBeDefined();
      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBe(4);
    });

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

    test("should throw error for mismatched matrix and weights length", () => {
      expect(() => {
        calculateRankAroman(testMatrix, [0.5, 0.5], testCriteriaTypes);
      }).toThrow();
    });

    test("should throw error for invalid beta value", () => {
      expect(() => {
        calculateRankAroman(testMatrix, testWeights, testCriteriaTypes, 1.5);
      }).toThrow("Beta harus antara 0 dan 1");
    });

    test("should throw error for invalid lambda value", () => {
      expect(() => {
        calculateRankAroman(
          testMatrix,
          testWeights,
          testCriteriaTypes,
          0.5,
          -0.1
        );
      }).toThrow("Lambda harus antara 0 dan 1");
    });
  });

  describe("calculateAroman function", () => {
    test("should return complete calculation results", () => {
      const result = calculateAroman(
        testMatrix,
        testWeights,
        testCriteriaTypes
      );

      expect(result).toBeDefined();
      expect(result).toHaveProperty("linearMatrix");
      expect(result).toHaveProperty("vectorMatrix");
      expect(result).toHaveProperty("aggregatedMatrix");
      expect(result).toHaveProperty("weightedMatrix");
      expect(result).toHaveProperty("costBenefitResults");
      expect(result).toHaveProperty("ranking");

      // Check matrix dimensions
      expect(result.linearMatrix.length).toBe(4);
      expect(result.linearMatrix[0].length).toBe(4);
      expect(result.vectorMatrix.length).toBe(4);
      expect(result.vectorMatrix[0].length).toBe(4);
      expect(result.aggregatedMatrix.length).toBe(4);
      expect(result.aggregatedMatrix[0].length).toBe(4);
      expect(result.weightedMatrix.length).toBe(4);
      expect(result.weightedMatrix[0].length).toBe(4);

      // Check cost-benefit results
      expect(result.costBenefitResults.length).toBe(4);
      result.costBenefitResults.forEach((item) => {
        expect(item).toHaveProperty("cost");
        expect(item).toHaveProperty("benefit");
        expect(typeof item.cost).toBe("number");
        expect(typeof item.benefit).toBe("number");
      });

      // Check ranking
      expect(result.ranking.length).toBe(4);
    });
  });

  describe("Compatibility functions", () => {
    test("rank function should work with object input", () => {
      const input = {
        matrix: testMatrix,
        weights: testWeights,
        criteriaTypes: testCriteriaTypes,
        options: {
          beta: 0.5,
          lambda: 0.5,
        },
      };

      const result = rank(input);

      expect(result).toBeDefined();
      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBe(4);
    });

    test("calculate function should work with object input", () => {
      const input = {
        matrix: testMatrix,
        weights: testWeights,
        criteriaTypes: testCriteriaTypes,
        options: {
          beta: 0.6,
          lambda: 0.4,
        },
      };

      const result = calculate(input);

      expect(result).toBeDefined();
      expect(result).toHaveProperty("linearMatrix");
      expect(result).toHaveProperty("ranking");
    });

    test("compatibility functions should work without options", () => {
      const input = {
        matrix: testMatrix,
        weights: testWeights,
        criteriaTypes: testCriteriaTypes,
      };

      const rankResult = rank(input);
      const calculateResult = calculate(input);

      expect(rankResult).toBeDefined();
      expect(calculateResult).toBeDefined();
    });
  });

  describe("Edge cases", () => {
    test("should handle matrix with identical values", () => {
      const identicalMatrix = [
        [5, 5, 5, 5],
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
      expect(result.length).toBe(4);
    });

    test("should handle single row matrix", () => {
      const singleMatrix = [[8, 7, 6, 9]];
      const result = calculateRankAroman(
        singleMatrix,
        testWeights,
        testCriteriaTypes
      );

      expect(result).toBeDefined();
      expect(result.length).toBe(1);
      expect(result[0].rank).toBe(1);
    });

    test("should handle extreme beta and lambda values", () => {
      const result1 = calculateRankAroman(
        testMatrix,
        testWeights,
        testCriteriaTypes,
        0,
        0
      );
      const result2 = calculateRankAroman(
        testMatrix,
        testWeights,
        testCriteriaTypes,
        1,
        1
      );

      expect(result1).toBeDefined();
      expect(result2).toBeDefined();
      expect(result1.length).toBe(4);
      expect(result2.length).toBe(4);
    });
  });

  describe("Performance and consistency", () => {
    test("should be consistent across multiple runs", () => {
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

    test("should handle larger datasets", () => {
      const largeMatrix = [];
      for (let i = 0; i < 20; i++) {
        largeMatrix.push([
          Math.random() * 10,
          Math.random() * 10,
          Math.random() * 10,
          Math.random() * 10,
        ]);
      }

      const result = calculateRankAroman(
        largeMatrix,
        testWeights,
        testCriteriaTypes
      );

      expect(result).toBeDefined();
      expect(result.length).toBe(20);
    });
  });
});
