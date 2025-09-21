// Example penggunaan dss-aroman dengan CommonJS
const { calculateRankAroman, calculateAroman } = require("./lib/index.js");

// Data contoh untuk evaluasi laptop
const matrix = [
  [8, 7, 6, 9], // Laptop A: [Performa, Harga, Berat, Baterai]
  [6, 8, 7, 5], // Laptop B
  [9, 6, 8, 7], // Laptop C
  [7, 9, 5, 8], // Laptop D
];

const weights = [0.3, 0.25, 0.25, 0.2]; // Bobot kriteria
const criteriaTypes = ["benefit", "benefit", "cost", "benefit"]; // Tipe kriteria

console.log("=== Contoh Penggunaan DSS Aroman (CommonJS) ===");

// 1. Ranking dengan parameter default
console.log("\n1. Ranking dengan parameter default:");
try {
  const ranking = calculateRankAroman(matrix, weights, criteriaTypes);
  console.table(ranking);
} catch (error) {
  console.error("Error:", error.message);
}

// 2. Ranking dengan parameter custom
console.log("\n2. Ranking dengan beta=0.7, lambda=0.3:");
try {
  const customRanking = calculateRankAroman(
    matrix,
    weights,
    criteriaTypes,
    0.7,
    0.3
  );
  console.table(customRanking);
} catch (error) {
  console.error("Error:", error.message);
}

// 3. Hasil lengkap
console.log("\n3. Hasil lengkap perhitungan:");
try {
  const fullResult = calculateAroman(matrix, weights, criteriaTypes);

  console.log("Linear Normalization Matrix:");
  console.table(fullResult.linearMatrix);

  console.log("Vector Normalization Matrix:");
  console.table(fullResult.vectorMatrix);

  console.log("Cost-Benefit Results:");
  console.table(fullResult.costBenefitResults);

  console.log("Final Ranking:");
  console.table(fullResult.ranking);
} catch (error) {
  console.error("Error:", error.message);
}

// 4. Contoh error handling
console.log("\n4. Contoh error handling:");
try {
  // Matrix kosong (akan menghasilkan error)
  calculateRankAroman([], weights, criteriaTypes);
} catch (error) {
  console.log("✓ Error tertangkap:", error.message);
}

console.log("\n=== Selesai ===");
