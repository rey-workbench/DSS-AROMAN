export function linearNormalization(matrix: number[][]): number[][] {
  const rows = matrix.length;
  const cols = matrix[0].length;
  const normalizedMatrix: number[][] = [];

  for (let i = 0; i < rows; i++) {
    normalizedMatrix[i] = [];
    for (let j = 0; j < cols; j++) {
      const column = matrix.map((row) => row[j]);
      const minVal = Math.min(...column);
      const maxVal = Math.max(...column);

      if (maxVal === minVal) {
        normalizedMatrix[i][j] = 0;
      } else {
        normalizedMatrix[i][j] = (matrix[i][j] - minVal) / (maxVal - minVal);
      }
    }
  }
  return normalizedMatrix;
}
