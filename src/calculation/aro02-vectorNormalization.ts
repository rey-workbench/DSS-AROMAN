export function vectorNormalization(matrix: number[][]): number[][] {
  const rows = matrix.length;
  const cols = matrix[0].length;
  const normalizedMatrix: number[][] = [];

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
