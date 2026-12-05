# aroman-dss

TypeScript/JavaScript library for Multi-Criteria Decision Making (MCDM) using the **AROMAN** (Alternative Ranking Order Method Accounting for Two-Step Normalization) method.

## Installation

```bash
npm install aroman-dss
```

## Usage

### Function-based (Recommended)

```typescript
import { calculateRankAroman, calculateAroman } from "aroman-dss";

const matrix = [
  [8, 7, 6, 9],
  [6, 8, 7, 5],
  [9, 6, 8, 7],
  [7, 9, 5, 8],
];

const weights = [0.3, 0.25, 0.25, 0.2];
const criteriaTypes = ["benefit", "benefit", "cost", "benefit"];

// Ranking only
const ranking = calculateRankAroman(matrix, weights, criteriaTypes);
console.log(ranking);

// Custom beta and lambda parameters
const customRanking = calculateRankAroman(
  matrix,
  weights,
  criteriaTypes,
  0.7,
  0.3
);
console.log(customRanking);

// Full calculation details across all stages
const fullResult = calculateAroman(matrix, weights, criteriaTypes);
console.log(fullResult);
```

### Object Input (Compatibility)

```typescript
import { rank, calculate, AromanInput } from "aroman-dss";

const input: AromanInput = {
  matrix: [
    [8, 7, 6, 9],
    [6, 8, 7, 5],
    [9, 6, 8, 7],
    [7, 9, 5, 8],
  ],
  weights: [0.3, 0.25, 0.25, 0.2],
  criteriaTypes: ["benefit", "benefit", "cost", "benefit"],
  options: {
    beta: 0.5, // Weighting factor for aggregated normalization
    lambda: 0.5, // Coefficient for ranking calculation
  },
};

const ranking = rank(input);
const fullResult = calculate(input);
```

## Parameters: Beta (`β`) and Lambda (`λ`)

- **Beta (`β`)** (`0`–`1`, default `0.5`): Controls the relative weight between linear and vector normalization: `K_norm = (β * K_linear + (1 - β) * K_vector) / 2`.
- **Lambda (`λ`)** (`0`–`1`, default `0.5`): Controls the weight between cost and benefit criteria in the final score: `R_i = L_i^λ + P_i^(1 - λ)`.

## API Reference

### Types

```typescript
interface AromanInput {
  matrix: number[][];
  weights: number[];
  criteriaTypes: CriteriaType[];
  options?: AromanOptions;
}

interface AromanOptions {
  beta?: number; // Default: 0.5
  lambda?: number; // Default: 0.5
}

interface RankingResult {
  alternative: number;
  Li: number; // Cost criteria sum
  Pi: number; // Benefit criteria sum
  Ri: number; // Final ranking score
  rank: number; // Final rank position
}
```

### Functions

- `calculateRankAroman(matrix, weights, criteriaTypes, beta?, lambda?): RankingResult[]` — Computes alternative rankings.
- `calculateAroman(matrix, weights, criteriaTypes, beta?, lambda?): AromanResult` — Computes full results including all intermediate stages.
- `rank(input: AromanInput): RankingResult[]` — Compatibility wrapper using object input.
- `calculate(input: AromanInput): AromanResult` — Compatibility wrapper returning full results.

## AROMAN Method Stages

1. **Linear Normalization**: `K_{ij} = (z_{ij} - min_i z_{ij}) / (max_i z_{ij} - min_i z_{ij})`
2. **Vector Normalization**: `K_{ij}* = z_{ij} / √(∑_{i=1}^m z_{ij}²)`
3. **Aggregated Normalization**: `K_{ij}^norm = (β * K_{ij} + (1 - β) * K_{ij}*) / 2`
4. **Weighted Normalization**: `K̂_{ij} = w_j * K_{ij}^norm`
5. **Cost-Benefit Calculation**: `L_i = ∑ K̂_{ij}^(min)` (cost), `P_i = ∑ K̂_{ij}^(max)` (benefit)
6. **Ranking Calculation**: `R_i = L_i^λ + P_i^(1 - λ)`

## Example Output

```typescript
[
  { alternative: 3, Li: 0.1, Pi: 0.193, Ri: 0.756, rank: 1 },
  { alternative: 1, Li: 0.049, Pi: 0.22, Ri: 0.691, rank: 2 },
  { alternative: 4, Li: 0.024, Pi: 0.224, Ri: 0.627, rank: 3 },
  { alternative: 2, Li: 0.075, Pi: 0.121, Ri: 0.622, rank: 4 },
]
```

## Build & Test

```bash
npm run build
npm test
```

## References

- MEREC: Keshavarz-Ghorabaee et al. (2021)
- AROMAN: Bošković et al. (2023)
- MEREC-AROMAN: Kara et al. (2024) — *Socio-Economic Planning Sciences*
