export function multiplyByWeights(
  matrix: number[][],
  weights: number[]
): number[][] {
  const rows = matrix.length;
  const cols = matrix[0].length;
  const weightedMatrix: number[][] = [];

  for (let i = 0; i < rows; i++) {
    weightedMatrix[i] = [];
    for (let j = 0; j < cols; j++) {
      weightedMatrix[i][j] = weights[j] * matrix[i][j];
    }
  }
  return weightedMatrix;
}
