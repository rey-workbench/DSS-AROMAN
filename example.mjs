// Example penggunaan dss-aroman dengan ES Modules
import { calculateAroman, calculateRankAroman, rank } from "./lib/index.js";

// Data contoh untuk evaluasi supplier
const matrix = [
  [85, 75, 90, 80], // Supplier A: [Kualitas, Harga, Pengiriman, Service]
  [75, 85, 80, 90], // Supplier B
  [90, 70, 85, 85], // Supplier C
  [80, 90, 75, 75], // Supplier D
  [70, 80, 95, 95], // Supplier E
];

const weights = [0.4, 0.3, 0.2, 0.1]; // Bobot kriteria
const criteriaTypes = ["benefit", "cost", "benefit", "benefit"]; // Tipe kriteria

console.log("=== Contoh Penggunaan DSS Aroman (ES Modules) ===");

// 1. Function-based approach
console.log("\n1. Function-based approach:");
try {
  const ranking = calculateRankAroman(matrix, weights, criteriaTypes);
  console.log("Top 3 Suppliers:");
  ranking.slice(0, 3).forEach((result) => {
    console.log(
      `Rank ${result.rank}: Supplier ${
        result.alternative
      } (Score: ${result.Ri.toFixed(4)})`
    );
  });
} catch (error) {
  console.error("Error:", error.message);
}

// 2. Object input approach (compatibility)
console.log("\n2. Object input approach:");
try {
  const input = {
    matrix,
    weights,
    criteriaTypes,
    options: {
      beta: 0.6,
      lambda: 0.4,
    },
  };

  const ranking = rank(input);
  console.log("Supplier rankings with custom parameters:");
  ranking.forEach((result) => {
    console.log(
      `Supplier ${result.alternative}: Rank ${
        result.rank
      }, Score ${result.Ri.toFixed(4)}`
    );
  });
} catch (error) {
  console.error("Error:", error.message);
}

// 3. Analisis detail
console.log("\n3. Analisis detail:");
try {
  const fullResult = calculateAroman(matrix, weights, criteriaTypes);

  console.log("Cost vs Benefit Analysis:");
  fullResult.costBenefitResults.forEach((result, index) => {
    console.log(
      `Supplier ${index + 1}: Cost=${result.cost.toFixed(
        4
      )}, Benefit=${result.benefit.toFixed(4)}`
    );
  });

  console.log("\nWinner Analysis:");
  const winner = fullResult.ranking[0];
  console.log(`🏆 Best Supplier: Supplier ${winner.alternative}`);
  console.log(`   Final Score: ${winner.Ri.toFixed(4)}`);
  console.log(`   Cost Score: ${winner.Li.toFixed(4)}`);
  console.log(`   Benefit Score: ${winner.Pi.toFixed(4)}`);
} catch (error) {
  console.error("Error:", error.message);
}

// 4. Perbandingan parameter beta dan lambda
console.log("\n4. Perbandingan parameter:");
const betas = [0.3, 0.5, 0.7];
const lambdas = [0.3, 0.5, 0.7];

console.log("Impact of Beta and Lambda on ranking:");
betas.forEach((beta) => {
  lambdas.forEach((lambda) => {
    try {
      const ranking = calculateRankAroman(
        matrix,
        weights,
        criteriaTypes,
        beta,
        lambda
      );
      const winner = ranking[0];
      console.log(
        `β=${beta}, λ=${lambda}: Winner = Supplier ${
          winner.alternative
        } (Score: ${winner.Ri.toFixed(4)})`
      );
    } catch (error) {
      console.error(`β=${beta}, λ=${lambda}: Error - ${error.message}`);
    }
  });
});

console.log("\n=== Selesai ===");
