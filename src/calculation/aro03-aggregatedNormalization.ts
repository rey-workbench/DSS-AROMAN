export function aggregatedNormalization(
  linearMatrix: number[][],
  vectorMatrix: number[][],
  beta: number
): number[][] {
  const rows = linearMatrix.length;
  const cols = linearMatrix[0].length;
  const aggregatedMatrix: number[][] = [];

  for (let i = 0; i < rows; i++) {
    aggregatedMatrix[i] = [];
    for (let j = 0; j < cols; j++) {
      aggregatedMatrix[i][j] =
        (beta * linearMatrix[i][j] + (1 - beta) * vectorMatrix[i][j]) / 2;
    }
  }
  return aggregatedMatrix;
}
