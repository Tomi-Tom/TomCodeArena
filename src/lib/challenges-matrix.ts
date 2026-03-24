import type { Challenge } from "./challenges";

export const matrixChallenges: Challenge[] = [
  // ═══════════════════════════════════════════════════════════
  // LEVEL 1-4: BEGINNER  (difficulty: "1-beginner" to "4-easy")
  // ═══════════════════════════════════════════════════════════

  // ── Level 1: Beginner ──
  {
    id: "matrix-transpose",
    title: "Transpose Matrix",
    difficulty: "1-beginner",
    category: "Matrix",
    description:
      "Level 1-beginner. Given an m x n matrix, return its transpose. The transpose of a matrix flips it over its main diagonal, switching rows and columns.",
    examples: [
      "transpose([[1,2,3],[4,5,6]]) => [[1,4],[2,5],[3,6]]",
      "transpose([[1]]) => [[1]]",
    ],
    constraints: ["1 <= m, n <= 100", "Matrix values are integers"],
    functionName: "transpose",
    starterCode: `function transpose(matrix) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 2, 3], [4, 5, 6]]], expected: [[1, 4], [2, 5], [3, 6]], label: "2x3 matrix" },
      { input: [[[1]]], expected: [[1]], label: "1x1 matrix" },
      { input: [[[1, 2], [3, 4], [5, 6]]], expected: [[1, 3, 5], [2, 4, 6]], label: "3x2 matrix" },
      { input: [[[1, 2], [3, 4]]], expected: [[1, 3], [2, 4]], label: "2x2 matrix" },
    ],
  },
  {
    id: "matrix-diagonal-sum",
    title: "Matrix Diagonal Sum",
    difficulty: "1-beginner",
    category: "Matrix",
    description:
      "Level 1-beginner. Given a square matrix, return the sum of both diagonals. If a cell is on both diagonals (center of odd-sized matrix), count it only once.",
    examples: [
      "diagonalSum([[1,2,3],[4,5,6],[7,8,9]]) => 25",
      "diagonalSum([[1,1],[1,1]]) => 4",
    ],
    constraints: ["1 <= n <= 100", "Matrix is n x n"],
    functionName: "diagonalSum",
    starterCode: `function diagonalSum(matrix) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 2, 3], [4, 5, 6], [7, 8, 9]]], expected: 25, label: "3x3 matrix" },
      { input: [[[1, 1], [1, 1]]], expected: 4, label: "2x2 all ones" },
      { input: [[[5]]], expected: 5, label: "1x1 matrix" },
      { input: [[[1, 0, 0, 1], [0, 1, 1, 0], [0, 1, 1, 0], [1, 0, 0, 1]]], expected: 8, label: "4x4 matrix" },
    ],
  },
  {
    id: "matrix-row-col-sum",
    title: "Row and Column Sums",
    difficulty: "1-beginner",
    category: "Matrix",
    description:
      "Level 1-beginner. Given an m x n matrix of integers, return an object with two arrays: 'rows' containing the sum of each row, and 'cols' containing the sum of each column.",
    examples: [
      "rowColSum([[1,2],[3,4]]) => { rows: [3,7], cols: [4,6] }",
    ],
    constraints: ["1 <= m, n <= 100"],
    functionName: "rowColSum",
    starterCode: `function rowColSum(matrix) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 2], [3, 4]]], expected: { rows: [3, 7], cols: [4, 6] }, label: "2x2 matrix" },
      { input: [[[1, 2, 3]]], expected: { rows: [6], cols: [1, 2, 3] }, label: "1x3 matrix" },
      { input: [[[5]]], expected: { rows: [5], cols: [5] }, label: "1x1 matrix" },
      { input: [[[1, 0], [0, 1], [1, 1]]], expected: { rows: [1, 1, 2], cols: [2, 2] }, label: "3x2 matrix" },
    ],
  },

  // ── Level 2: Elementary ──
  {
    id: "matrix-rotate-90",
    title: "Rotate Matrix 90 Degrees",
    difficulty: "2-novice",
    category: "Matrix",
    description:
      "Level 2-elementary. Given an n x n 2D matrix, rotate it 90 degrees clockwise in-place and return the result.",
    examples: [
      "rotateMatrix90([[1,2],[3,4]]) => [[3,1],[4,2]]",
      "rotateMatrix90([[1,2,3],[4,5,6],[7,8,9]]) => [[7,4,1],[8,5,2],[9,6,3]]",
    ],
    constraints: ["1 <= n <= 20", "Matrix is n x n"],
    functionName: "rotateMatrix90",
    starterCode: `function rotateMatrix90(matrix) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 2], [3, 4]]], expected: [[3, 1], [4, 2]], label: "2x2" },
      { input: [[[1, 2, 3], [4, 5, 6], [7, 8, 9]]], expected: [[7, 4, 1], [8, 5, 2], [9, 6, 3]], label: "3x3" },
      { input: [[[1]]], expected: [[1]], label: "1x1" },
      { input: [[[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12], [13, 14, 15, 16]]], expected: [[13, 9, 5, 1], [14, 10, 6, 2], [15, 11, 7, 3], [16, 12, 8, 4]], label: "4x4" },
    ],
  },
  {
    id: "matrix-reshape",
    title: "Reshape Matrix",
    difficulty: "2-novice",
    category: "Matrix",
    description:
      "Level 2-elementary. Given an m x n matrix and two integers r and c, reshape it into an r x c matrix filled row by row. If reshape is not possible (element count mismatch), return the original matrix.",
    examples: [
      "reshapeMatrix([[1,2],[3,4]], 1, 4) => [[1,2,3,4]]",
      "reshapeMatrix([[1,2],[3,4]], 2, 4) => [[1,2],[3,4]]",
    ],
    constraints: ["1 <= m, n <= 100", "1 <= r, c <= 300"],
    functionName: "reshapeMatrix",
    starterCode: `function reshapeMatrix(matrix, r, c) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 2], [3, 4]], 1, 4], expected: [[1, 2, 3, 4]], label: "2x2 to 1x4" },
      { input: [[[1, 2], [3, 4]], 2, 4], expected: [[1, 2], [3, 4]], label: "impossible reshape" },
      { input: [[[1, 2], [3, 4]], 4, 1], expected: [[1], [2], [3], [4]], label: "2x2 to 4x1" },
      { input: [[[1, 2, 3, 4, 5, 6]], 2, 3], expected: [[1, 2, 3], [4, 5, 6]], label: "1x6 to 2x3" },
    ],
  },
  {
    id: "matrix-flatten",
    title: "Flatten Matrix",
    difficulty: "2-novice",
    category: "Matrix",
    description:
      "Level 2-elementary. Given a 2D matrix, return all elements as a single flat array in row-major order.",
    examples: [
      "flattenMatrix([[1,2,3],[4,5,6]]) => [1,2,3,4,5,6]",
    ],
    constraints: ["1 <= m, n <= 100"],
    functionName: "flattenMatrix",
    starterCode: `function flattenMatrix(matrix) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 2, 3], [4, 5, 6]]], expected: [1, 2, 3, 4, 5, 6], label: "2x3 matrix" },
      { input: [[[1]]], expected: [1], label: "1x1 matrix" },
      { input: [[[1, 2], [3, 4], [5, 6]]], expected: [1, 2, 3, 4, 5, 6], label: "3x2 matrix" },
      { input: [[[7, 8, 9]]], expected: [7, 8, 9], label: "1x3 matrix" },
    ],
  },

  // ── Level 3: Beginner+ ──
  {
    id: "matrix-spiral-order",
    title: "Spiral Order Traversal",
    difficulty: "3-basic",
    category: "Matrix",
    description:
      "Level 3-beginner+. Given an m x n matrix, return all elements in spiral order (clockwise from top-left).",
    examples: [
      "spiralOrder([[1,2,3],[4,5,6],[7,8,9]]) => [1,2,3,6,9,8,7,4,5]",
    ],
    constraints: ["1 <= m, n <= 10"],
    functionName: "spiralOrderMatrix",
    starterCode: `function spiralOrderMatrix(matrix) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 2, 3], [4, 5, 6], [7, 8, 9]]], expected: [1, 2, 3, 6, 9, 8, 7, 4, 5], label: "3x3" },
      { input: [[[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]], expected: [1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7], label: "3x4" },
      { input: [[[1]]], expected: [1], label: "1x1" },
      { input: [[[1, 2], [3, 4]]], expected: [1, 2, 4, 3], label: "2x2" },
      { input: [[[1, 2, 3]]], expected: [1, 2, 3], label: "1x3" },
    ],
  },
  {
    id: "matrix-search-2d",
    title: "Search a 2D Matrix",
    difficulty: "3-basic",
    category: "Matrix",
    description:
      "Level 3-beginner+. Search for a target value in an m x n matrix. Each row is sorted left to right, and the first integer of each row is greater than the last integer of the previous row. Return true if target is found.",
    examples: [
      "searchMatrix([[1,3,5],[10,11,16],[23,30,34]], 3) => true",
      "searchMatrix([[1,3,5],[10,11,16],[23,30,34]], 13) => false",
    ],
    constraints: ["1 <= m, n <= 100", "Matrix is sorted as described"],
    functionName: "searchMatrix",
    starterCode: `function searchMatrix(matrix, target) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], 3], expected: true, label: "target=3 found" },
      { input: [[[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], 13], expected: false, label: "target=13 not found" },
      { input: [[[1]], 1], expected: true, label: "1x1 found" },
      { input: [[[1]], 2], expected: false, label: "1x1 not found" },
      { input: [[[1, 3], [5, 7]], 5], expected: true, label: "2x2 found" },
    ],
  },

  // ── Level 4: Novice ──
  {
    id: "matrix-set-zeroes",
    title: "Set Matrix Zeroes",
    difficulty: "4-easy",
    category: "Matrix",
    description:
      "Level 4-novice. Given an m x n matrix, if an element is 0, set its entire row and column to 0. Do it in place and return the matrix.",
    examples: [
      "setZeroes([[1,1,1],[1,0,1],[1,1,1]]) => [[1,0,1],[0,0,0],[1,0,1]]",
    ],
    constraints: ["1 <= m, n <= 200"],
    functionName: "setZeroes",
    starterCode: `function setZeroes(matrix) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 1, 1], [1, 0, 1], [1, 1, 1]]], expected: [[1, 0, 1], [0, 0, 0], [1, 0, 1]], label: "3x3 center zero" },
      { input: [[[0, 1, 2, 0], [3, 4, 5, 2], [1, 3, 1, 5]]], expected: [[0, 0, 0, 0], [0, 4, 5, 0], [0, 3, 1, 0]], label: "3x4 corner zeros" },
      { input: [[[1, 2], [3, 4]]], expected: [[1, 2], [3, 4]], label: "no zeros" },
      { input: [[[0]]], expected: [[0]], label: "1x1 zero" },
    ],
  },
  {
    id: "matrix-rotate-180",
    title: "Rotate Matrix 180 Degrees",
    difficulty: "4-easy",
    category: "Matrix",
    description:
      "Level 4-novice. Given an m x n matrix, rotate it 180 degrees and return the result. This is equivalent to reversing all rows and then reversing each row.",
    examples: [
      "rotateMatrix180([[1,2],[3,4]]) => [[4,3],[2,1]]",
    ],
    constraints: ["1 <= m, n <= 100"],
    functionName: "rotateMatrix180",
    starterCode: `function rotateMatrix180(matrix) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 2], [3, 4]]], expected: [[4, 3], [2, 1]], label: "2x2" },
      { input: [[[1, 2, 3], [4, 5, 6], [7, 8, 9]]], expected: [[9, 8, 7], [6, 5, 4], [3, 2, 1]], label: "3x3" },
      { input: [[[1]]], expected: [[1]], label: "1x1" },
      { input: [[[1, 2, 3]]], expected: [[3, 2, 1]], label: "1x3" },
    ],
  },
  {
    id: "matrix-anti-diagonal",
    title: "Anti-Diagonal Traversal",
    difficulty: "4-easy",
    category: "Matrix",
    description:
      "Level 4-novice. Given an m x n matrix, return all elements grouped by their anti-diagonals. An anti-diagonal consists of elements where the sum of row index and column index is the same.",
    examples: [
      "antiDiagonals([[1,2,3],[4,5,6],[7,8,9]]) => [[1],[2,4],[3,5,7],[6,8],[9]]",
    ],
    constraints: ["1 <= m, n <= 100"],
    functionName: "antiDiagonals",
    starterCode: `function antiDiagonals(matrix) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 2, 3], [4, 5, 6], [7, 8, 9]]], expected: [[1], [2, 4], [3, 5, 7], [6, 8], [9]], label: "3x3" },
      { input: [[[1, 2], [3, 4]]], expected: [[1], [2, 3], [4]], label: "2x2" },
      { input: [[[1]]], expected: [[1]], label: "1x1" },
      { input: [[[1, 2, 3]]], expected: [[1], [2], [3]], label: "1x3" },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 5-8: INTERMEDIATE  (difficulty: "5-elementary" to "8-intermediate-high")
  // ═══════════════════════════════════════════════════════════

  // ── Level 5: Intermediate ──
  {
    id: "matrix-word-search",
    title: "Word Search in Matrix",
    difficulty: "5-elementary",
    category: "Matrix",
    description:
      "Level 5-intermediate. Given a 2D board of characters and a word, determine if the word exists in the grid. The word can be constructed from sequentially adjacent cells (horizontal or vertical). Each cell may be used only once.",
    examples: [
      'wordSearchMatrix([["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], "ABCCED") => true',
    ],
    constraints: ["1 <= board.length, board[0].length <= 6", "1 <= word.length <= 15"],
    functionName: "wordSearchMatrix",
    starterCode: `function wordSearchMatrix(board, word) {\n  // Your code here\n}`,
    testCases: [
      { input: [[["A", "B", "C", "E"], ["S", "F", "C", "S"], ["A", "D", "E", "E"]], "ABCCED"], expected: true, label: "ABCCED found" },
      { input: [[["A", "B", "C", "E"], ["S", "F", "C", "S"], ["A", "D", "E", "E"]], "SEE"], expected: true, label: "SEE found" },
      { input: [[["A", "B", "C", "E"], ["S", "F", "C", "S"], ["A", "D", "E", "E"]], "ABCB"], expected: false, label: "ABCB not found" },
      { input: [[["A"]], "A"], expected: true, label: "single cell match" },
      { input: [[["A"]], "B"], expected: false, label: "single cell no match" },
    ],
  },
  {
    id: "matrix-num-islands",
    title: "Number of Islands",
    difficulty: "5-elementary",
    category: "Matrix",
    description:
      "Level 5-intermediate. Given a 2D grid of '1's (land) and '0's (water), count the number of islands. An island is surrounded by water and is formed by connecting adjacent lands horizontally or vertically.",
    examples: [
      'numIslands([["1","1","0","0"],["1","1","0","0"],["0","0","1","0"],["0","0","0","1"]]) => 3',
    ],
    constraints: ["1 <= m, n <= 300", "grid[i][j] is '0' or '1'"],
    functionName: "numIslands",
    starterCode: `function numIslands(grid) {\n  // Your code here\n}`,
    testCases: [
      { input: [[["1", "1", "1", "1", "0"], ["1", "1", "0", "1", "0"], ["1", "1", "0", "0", "0"], ["0", "0", "0", "0", "0"]]], expected: 1, label: "single island" },
      { input: [[["1", "1", "0", "0", "0"], ["1", "1", "0", "0", "0"], ["0", "0", "1", "0", "0"], ["0", "0", "0", "1", "1"]]], expected: 3, label: "three islands" },
      { input: [[["0", "0"], ["0", "0"]]], expected: 0, label: "no islands" },
      { input: [[["1"]]], expected: 1, label: "single cell island" },
    ],
  },

  // ── Level 6: Intermediate+ ──
  {
    id: "matrix-surrounded-regions",
    title: "Surrounded Regions",
    difficulty: "6-intermediate-low",
    category: "Matrix",
    description:
      "Level 6-intermediate+. Given an m x n board containing 'X' and 'O', capture all regions surrounded by 'X'. A region is captured by flipping all 'O's into 'X's in that surrounded region. 'O's on the border or connected to border 'O's are not captured. Return the modified board.",
    examples: [
      'surroundedRegions([["X","X","X","X"],["X","O","O","X"],["X","X","O","X"],["X","O","X","X"]]) => [["X","X","X","X"],["X","X","X","X"],["X","X","X","X"],["X","O","X","X"]]',
    ],
    constraints: ["1 <= m, n <= 200"],
    functionName: "surroundedRegions",
    starterCode: `function surroundedRegions(board) {\n  // Your code here\n}`,
    testCases: [
      { input: [[["X", "X", "X", "X"], ["X", "O", "O", "X"], ["X", "X", "O", "X"], ["X", "O", "X", "X"]]], expected: [["X", "X", "X", "X"], ["X", "X", "X", "X"], ["X", "X", "X", "X"], ["X", "O", "X", "X"]], label: "standard case" },
      { input: [[["X"]]], expected: [["X"]], label: "single X" },
      { input: [[["O"]]], expected: [["O"]], label: "single O (border)" },
      { input: [[["O", "O"], ["O", "O"]]], expected: [["O", "O"], ["O", "O"]], label: "all border O" },
    ],
  },
  {
    id: "matrix-maximal-square",
    title: "Maximal Square",
    difficulty: "6-intermediate-low",
    category: "Matrix",
    description:
      "Level 6-intermediate+. Given an m x n binary matrix filled with 0's and 1's, find the largest square containing only 1's and return its area.",
    examples: [
      'maximalSquare([["1","0","1","0","0"],["1","0","1","1","1"],["1","1","1","1","1"],["1","0","0","1","0"]]) => 4',
    ],
    constraints: ["1 <= m, n <= 300", "matrix[i][j] is '0' or '1'"],
    functionName: "maximalSquare",
    starterCode: `function maximalSquare(matrix) {\n  // Your code here\n}`,
    testCases: [
      { input: [[["1", "0", "1", "0", "0"], ["1", "0", "1", "1", "1"], ["1", "1", "1", "1", "1"], ["1", "0", "0", "1", "0"]]], expected: 4, label: "2x2 square" },
      { input: [[["0", "1"], ["1", "0"]]], expected: 1, label: "no 2x2, max 1" },
      { input: [[["0"]]], expected: 0, label: "single zero" },
      { input: [[["1", "1"], ["1", "1"]]], expected: 4, label: "full 2x2" },
      { input: [[["1", "1", "1"], ["1", "1", "1"], ["1", "1", "1"]]], expected: 9, label: "full 3x3" },
    ],
  },

  // ── Level 7: Proficient ──
  {
    id: "matrix-pacific-atlantic",
    title: "Pacific Atlantic Water Flow",
    difficulty: "7-intermediate",
    category: "Matrix",
    description:
      "Level 7-proficient. Given an m x n matrix of heights, water can flow to adjacent cells (up, down, left, right) with height less than or equal to current cell. The Pacific ocean touches the left and top edges, Atlantic touches right and bottom edges. Return all cells where water can flow to both oceans, sorted by [row, col].",
    examples: [
      "pacificAtlantic([[1,2,2,3,5],[3,2,3,4,4],[2,4,5,3,1],[6,7,1,4,5],[5,1,1,2,4]]) => [[0,4],[1,3],[1,4],[2,2],[3,0],[3,1],[4,0]]",
    ],
    constraints: ["1 <= m, n <= 200"],
    functionName: "pacificAtlantic",
    starterCode: `function pacificAtlantic(heights) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 2, 2, 3, 5], [3, 2, 3, 4, 4], [2, 4, 5, 3, 1], [6, 7, 1, 4, 5], [5, 1, 1, 2, 4]]], expected: [[0, 4], [1, 3], [1, 4], [2, 2], [3, 0], [3, 1], [4, 0]], label: "5x5 heights" },
      { input: [[[1]]], expected: [[0, 0]], label: "1x1" },
      { input: [[[1, 1], [1, 1]]], expected: [[0, 0], [0, 1], [1, 0], [1, 1]], label: "2x2 equal" },
      { input: [[[10, 10, 10], [10, 1, 10], [10, 10, 10]]], expected: [[0, 0], [0, 1], [0, 2], [1, 0], [1, 2], [2, 0], [2, 1], [2, 2]], label: "3x3 ring" },
    ],
  },
  {
    id: "matrix-unique-paths",
    title: "Unique Paths in Grid",
    difficulty: "7-intermediate",
    category: "Matrix",
    description:
      "Level 7-proficient. A robot is on an m x n grid at position [0,0]. It can only move right or down. Return the number of unique paths to reach [m-1, n-1].",
    examples: [
      "uniquePathsGrid(3, 7) => 28",
      "uniquePathsGrid(3, 2) => 3",
    ],
    constraints: ["1 <= m, n <= 100"],
    functionName: "uniquePathsGrid",
    starterCode: `function uniquePathsGrid(m, n) {\n  // Your code here\n}`,
    testCases: [
      { input: [3, 7], expected: 28, label: "3x7 grid" },
      { input: [3, 2], expected: 3, label: "3x2 grid" },
      { input: [1, 1], expected: 1, label: "1x1 grid" },
      { input: [7, 3], expected: 28, label: "7x3 grid" },
      { input: [4, 4], expected: 20, label: "4x4 grid" },
    ],
  },

  // ── Level 8: Skilled ──
  {
    id: "matrix-minimum-path-sum",
    title: "Minimum Path Sum",
    difficulty: "8-intermediate-high",
    category: "Matrix",
    description:
      "Level 8-skilled. Given an m x n grid filled with non-negative numbers, find a path from top-left to bottom-right which minimizes the sum. You can only move right or down.",
    examples: [
      "minPathSum([[1,3,1],[1,5,1],[4,2,1]]) => 7",
    ],
    constraints: ["1 <= m, n <= 200", "0 <= grid[i][j] <= 100"],
    functionName: "minPathSum",
    starterCode: `function minPathSum(grid) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 3, 1], [1, 5, 1], [4, 2, 1]]], expected: 7, label: "3x3 path=1+3+1+1+1" },
      { input: [[[1, 2, 3], [4, 5, 6]]], expected: 12, label: "2x3" },
      { input: [[[5]]], expected: 5, label: "1x1" },
      { input: [[[1, 2], [1, 1]]], expected: 3, label: "2x2 path=1+1+1" },
    ],
  },
  {
    id: "matrix-unique-paths-obstacles",
    title: "Unique Paths with Obstacles",
    difficulty: "8-intermediate-high",
    category: "Matrix",
    description:
      "Level 8-skilled. A robot is on an m x n grid. Some cells have obstacles (value 1). The robot can only move right or down. Return the number of unique paths from top-left to bottom-right avoiding obstacles.",
    examples: [
      "uniquePathsWithObstacles([[0,0,0],[0,1,0],[0,0,0]]) => 2",
    ],
    constraints: ["1 <= m, n <= 100", "obstacleGrid[i][j] is 0 or 1"],
    functionName: "uniquePathsWithObstacles",
    starterCode: `function uniquePathsWithObstacles(obstacleGrid) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 0, 0], [0, 1, 0], [0, 0, 0]]], expected: 2, label: "3x3 with center obstacle" },
      { input: [[[0, 1], [0, 0]]], expected: 1, label: "2x2 with obstacle" },
      { input: [[[1]]], expected: 0, label: "start blocked" },
      { input: [[[0, 0], [0, 0]]], expected: 2, label: "no obstacles" },
      { input: [[[0, 0, 0], [0, 0, 0], [0, 0, 0]]], expected: 6, label: "3x3 no obstacles" },
    ],
  },
  {
    id: "matrix-island-perimeter",
    title: "Island Perimeter",
    difficulty: "8-intermediate-high",
    category: "Matrix",
    description:
      "Level 8-skilled. Given a 2D grid where 1 represents land and 0 represents water, calculate the perimeter of the island. There is exactly one island. The island does not have lakes.",
    examples: [
      "islandPerimeter([[0,1,0,0],[1,1,1,0],[0,1,0,0],[1,1,0,0]]) => 16",
    ],
    constraints: ["1 <= m, n <= 100", "Grid contains exactly one island"],
    functionName: "islandPerimeter",
    starterCode: `function islandPerimeter(grid) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 1, 0, 0], [1, 1, 1, 0], [0, 1, 0, 0], [1, 1, 0, 0]]], expected: 16, label: "standard island" },
      { input: [[[1]]], expected: 4, label: "single cell" },
      { input: [[[1, 0]]], expected: 4, label: "1x2 single land" },
      { input: [[[1, 1], [1, 1]]], expected: 8, label: "2x2 square island" },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 9-12: ADVANCED  (difficulty: "9-advanced-low" to "12-expert-low")
  // ═══════════════════════════════════════════════════════════

  // ── Level 9: Advanced ──
  {
    id: "matrix-maximal-rectangle",
    title: "Maximal Rectangle",
    difficulty: "9-advanced-low",
    category: "Matrix",
    description:
      "Level 9-advanced. Given an m x n binary matrix filled with 0's and 1's, find the largest rectangle containing only 1's and return its area.",
    examples: [
      'maximalRectangle([["1","0","1","0","0"],["1","0","1","1","1"],["1","1","1","1","1"],["1","0","0","1","0"]]) => 6',
    ],
    constraints: ["1 <= m, n <= 200"],
    functionName: "maximalRectangle",
    starterCode: `function maximalRectangle(matrix) {\n  // Your code here\n}`,
    testCases: [
      { input: [[["1", "0", "1", "0", "0"], ["1", "0", "1", "1", "1"], ["1", "1", "1", "1", "1"], ["1", "0", "0", "1", "0"]]], expected: 6, label: "standard case" },
      { input: [[["0"]]], expected: 0, label: "single zero" },
      { input: [[["1"]]], expected: 1, label: "single one" },
      { input: [[["1", "1"], ["1", "1"]]], expected: 4, label: "full 2x2" },
      { input: [[["0", "0"], ["0", "0"]]], expected: 0, label: "all zeros" },
    ],
  },
  {
    id: "matrix-rotting-oranges",
    title: "Rotting Oranges",
    difficulty: "9-advanced-low",
    category: "Matrix",
    description:
      "Level 9-advanced. In a grid, 0=empty, 1=fresh orange, 2=rotten orange. Every minute, fresh oranges adjacent (4-directional) to rotten ones become rotten. Return the minimum number of minutes until no fresh orange remains, or -1 if impossible.",
    examples: [
      "rottingOranges([[2,1,1],[1,1,0],[0,1,1]]) => 4",
    ],
    constraints: ["1 <= m, n <= 10"],
    functionName: "rottingOranges",
    starterCode: `function rottingOranges(grid) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[2, 1, 1], [1, 1, 0], [0, 1, 1]]], expected: 4, label: "4 minutes" },
      { input: [[[2, 1, 1], [0, 1, 1], [1, 0, 1]]], expected: -1, label: "impossible" },
      { input: [[[0, 2]]], expected: 0, label: "no fresh oranges" },
      { input: [[[2, 1], [1, 1]]], expected: 2, label: "2 minutes" },
    ],
  },

  // ── Level 10: Advanced+ ──
  {
    id: "matrix-dungeon-game",
    title: "Dungeon Game",
    difficulty: "10-advanced",
    category: "Matrix",
    description:
      "Level 10-advanced+. A knight starts at top-left of an m x n grid and must reach the bottom-right (princess). Each cell has an integer: negative = demon damage, positive = health orb. The knight needs at least 1 HP at all times. Return the minimum initial HP needed.",
    examples: [
      "dungeonGame([[-2,-3,3],[-5,-10,1],[10,30,-5]]) => 7",
    ],
    constraints: ["1 <= m, n <= 200"],
    functionName: "dungeonGame",
    starterCode: `function dungeonGame(dungeon) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[-2, -3, 3], [-5, -10, 1], [10, 30, -5]]], expected: 7, label: "standard dungeon" },
      { input: [[[0]]], expected: 1, label: "single zero cell" },
      { input: [[[100]]], expected: 1, label: "positive single cell" },
      { input: [[[-5]]], expected: 6, label: "negative single cell" },
      { input: [[[1, -3, 3], [0, -2, 0], [-3, -3, -3]]], expected: 3, label: "need HP 3" },
    ],
  },
  {
    id: "matrix-walls-and-gates",
    title: "Walls and Gates",
    difficulty: "10-advanced",
    category: "Matrix",
    description:
      "Level 10-advanced+. Given a grid where -1=wall, 0=gate, 2147483647=empty room, fill each empty room with the distance to its nearest gate. If impossible to reach a gate, leave as 2147483647. Return the modified grid.",
    examples: [
      "wallsAndGates([[2147483647,-1,0,2147483647],[2147483647,2147483647,2147483647,-1],[2147483647,-1,2147483647,-1],[0,-1,2147483647,2147483647]]) => [[3,-1,0,1],[2,2,1,-1],[1,-1,2,-1],[0,-1,3,4]]",
    ],
    constraints: ["1 <= m, n <= 250"],
    functionName: "wallsAndGates",
    starterCode: `function wallsAndGates(rooms) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[2147483647, -1, 0, 2147483647], [2147483647, 2147483647, 2147483647, -1], [2147483647, -1, 2147483647, -1], [0, -1, 2147483647, 2147483647]]],
        expected: [[3, -1, 0, 1], [2, 2, 1, -1], [1, -1, 2, -1], [0, -1, 3, 4]],
        label: "standard grid",
      },
      { input: [[[0]]], expected: [[0]], label: "single gate" },
      { input: [[[-1]]], expected: [[-1]], label: "single wall" },
      { input: [[[2147483647]]], expected: [[2147483647]], label: "unreachable room" },
    ],
  },

  // ── Level 11: Expert ──
  {
    id: "matrix-longest-increasing-path",
    title: "Longest Increasing Path in Matrix",
    difficulty: "11-advanced-high",
    category: "Matrix",
    description:
      "Level 11-expert. Given an m x n matrix of integers, find the length of the longest increasing path. You can move in 4 directions (up, down, left, right). You cannot move diagonally or outside the boundary.",
    examples: [
      "longestIncreasingPath([[9,9,4],[6,6,8],[2,1,1]]) => 4",
    ],
    constraints: ["1 <= m, n <= 200"],
    functionName: "longestIncreasingPath",
    starterCode: `function longestIncreasingPath(matrix) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[9, 9, 4], [6, 6, 8], [2, 1, 1]]], expected: 4, label: "path 1->2->6->9" },
      { input: [[[3, 4, 5], [3, 2, 6], [2, 2, 1]]], expected: 4, label: "path 3->4->5->6" },
      { input: [[[1]]], expected: 1, label: "1x1" },
      { input: [[[1, 2], [4, 3]]], expected: 4, label: "2x2 spiral" },
    ],
  },
  {
    id: "matrix-shortest-path-binary",
    title: "Shortest Path in Binary Matrix",
    difficulty: "11-advanced-high",
    category: "Matrix",
    description:
      "Level 11-expert. Given an n x n binary grid, return the length of the shortest clear path from top-left to bottom-right. A clear path has all 0s and allows 8-directional movement. Return -1 if no path exists. Path length includes start and end cells.",
    examples: [
      "shortestPathBinary([[0,1],[1,0]]) => 2",
      "shortestPathBinary([[0,0,0],[1,1,0],[1,1,0]]) => 4",
    ],
    constraints: ["1 <= n <= 100"],
    functionName: "shortestPathBinary",
    starterCode: `function shortestPathBinary(grid) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 1], [1, 0]]], expected: 2, label: "2x2 diagonal" },
      { input: [[[0, 0, 0], [1, 1, 0], [1, 1, 0]]], expected: 4, label: "3x3 path" },
      { input: [[[1, 0], [0, 0]]], expected: -1, label: "start blocked" },
      { input: [[[0]]], expected: 1, label: "1x1" },
      { input: [[[0, 0], [0, 0]]], expected: 2, label: "2x2 all clear" },
    ],
  },

  // ── Level 12: Expert+ ──
  {
    id: "matrix-count-submatrices-all-ones",
    title: "Count Submatrices With All Ones",
    difficulty: "12-expert-low",
    category: "Matrix",
    description:
      "Level 12-expert+. Given an m x n binary matrix, return the number of submatrices that have all ones.",
    examples: [
      "countSubmatrices([[1,0,1],[1,1,0],[1,1,0]]) => 13",
    ],
    constraints: ["1 <= m, n <= 150"],
    functionName: "countSubmatrices",
    starterCode: `function countSubmatrices(mat) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 0, 1], [1, 1, 0], [1, 1, 0]]], expected: 13, label: "3x3 mixed" },
      { input: [[[0, 1, 1, 0], [0, 1, 1, 1], [1, 1, 1, 0]]], expected: 24, label: "3x4 mixed" },
      { input: [[[1, 1], [1, 1]]], expected: 9, label: "2x2 all ones" },
      { input: [[[0]]], expected: 0, label: "single zero" },
    ],
  },
  {
    id: "matrix-diagonal-traverse",
    title: "Diagonal Traverse",
    difficulty: "12-expert-low",
    category: "Matrix",
    description:
      "Level 12-expert+. Given an m x n matrix, return all elements in diagonal order. Start top-left going up-right, then switch direction alternating between up-right and down-left.",
    examples: [
      "diagonalTraverse([[1,2,3],[4,5,6],[7,8,9]]) => [1,2,4,7,5,3,6,8,9]",
    ],
    constraints: ["1 <= m, n <= 10000", "1 <= m*n <= 10000"],
    functionName: "diagonalTraverse",
    starterCode: `function diagonalTraverse(mat) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 2, 3], [4, 5, 6], [7, 8, 9]]], expected: [1, 2, 4, 7, 5, 3, 6, 8, 9], label: "3x3" },
      { input: [[[1, 2], [3, 4]]], expected: [1, 2, 3, 4], label: "2x2" },
      { input: [[[1]]], expected: [1], label: "1x1" },
      { input: [[[1, 2, 3]]], expected: [1, 2, 3], label: "1x3" },
    ],
  },
  {
    id: "matrix-sparse-multiply",
    title: "Sparse Matrix Multiplication",
    difficulty: "12-expert-low",
    category: "Matrix",
    description:
      "Level 12-expert+. Given two sparse matrices A (m x k) and B (k x n), return the result of A * B. Optimize for sparsity by skipping zero multiplications.",
    examples: [
      "sparseMultiply([[1,0,0],[-1,0,3]], [[7,0,0],[0,0,0],[0,0,1]]) => [[7,0,0],[-7,0,3]]",
    ],
    constraints: ["1 <= m, k, n <= 100"],
    functionName: "sparseMultiply",
    starterCode: `function sparseMultiply(A, B) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 0, 0], [-1, 0, 3]], [[7, 0, 0], [0, 0, 0], [0, 0, 1]]], expected: [[7, 0, 0], [-7, 0, 3]], label: "2x3 * 3x3" },
      { input: [[[1, -5]], [[-3], [2]]], expected: [[-13]], label: "1x2 * 2x1" },
      { input: [[[0, 0], [0, 0]], [[0, 0], [0, 0]]], expected: [[0, 0], [0, 0]], label: "all zeros" },
      { input: [[[1]], [[2]]], expected: [[2]], label: "1x1 * 1x1" },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 13-16: HARD  (difficulty: "13-expert" to "16-master")
  // ═══════════════════════════════════════════════════════════

  // ── Level 13: Master ──
  {
    id: "matrix-shortest-distance-buildings",
    title: "Shortest Distance from All Buildings",
    difficulty: "13-expert",
    category: "Matrix",
    description:
      "Level 13-master. Given a grid where 0=empty land, 1=building, 2=obstacle, find the empty land with the smallest total distance to all buildings. Return that distance, or -1 if no such land exists. Distance is Manhattan distance via empty land only.",
    examples: [
      "shortestDistanceBuildings([[1,0,2,0,1],[0,0,0,0,0],[0,0,1,0,0]]) => 7",
    ],
    constraints: ["1 <= m, n <= 50"],
    functionName: "shortestDistanceBuildings",
    starterCode: `function shortestDistanceBuildings(grid) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 0, 2, 0, 1], [0, 0, 0, 0, 0], [0, 0, 1, 0, 0]]], expected: 7, label: "3 buildings" },
      { input: [[[1, 0], [0, 0]]], expected: 1, label: "1 building" },
      { input: [[[1, 2, 1]]], expected: -1, label: "buildings separated by obstacle" },
      { input: [[[1, 1], [0, 0]]], expected: 2, label: "2 adjacent buildings" },
    ],
  },
  {
    id: "matrix-game-of-life",
    title: "Game of Life",
    difficulty: "13-expert",
    category: "Matrix",
    description:
      "Level 13-master. Implement Conway's Game of Life. Given an m x n grid of cells (0=dead, 1=alive), compute the next state. Rules: live cell with 2-3 neighbors survives, dead cell with exactly 3 neighbors becomes alive, all other cells die or stay dead. Return the next state.",
    examples: [
      "gameOfLife([[0,1,0],[0,0,1],[1,1,1],[0,0,0]]) => [[0,0,0],[1,0,1],[0,1,1],[0,1,0]]",
    ],
    constraints: ["1 <= m, n <= 25"],
    functionName: "gameOfLife",
    starterCode: `function gameOfLife(board) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 1, 0], [0, 0, 1], [1, 1, 1], [0, 0, 0]]], expected: [[0, 0, 0], [1, 0, 1], [0, 1, 1], [0, 1, 0]], label: "standard evolution" },
      { input: [[[1, 1], [1, 0]]], expected: [[1, 1], [1, 1]], label: "2x2 growth" },
      { input: [[[1, 1], [1, 1]]], expected: [[1, 1], [1, 1]], label: "2x2 stable block" },
      { input: [[[0, 0, 0], [1, 1, 1], [0, 0, 0]]], expected: [[0, 1, 0], [0, 1, 0], [0, 1, 0]], label: "blinker oscillator" },
    ],
  },

  // ── Level 14: Master+ ──
  {
    id: "matrix-swim-rising-water",
    title: "Swim in Rising Water",
    difficulty: "14-expert-high",
    category: "Matrix",
    description:
      "Level 14-master+. Given an n x n grid where grid[i][j] is the elevation, at time t you can swim to adjacent cells with elevation <= t. You start at [0,0] at time 0. Return the minimum time to reach [n-1, n-1].",
    examples: [
      "swimInWater([[0,2],[1,3]]) => 3",
    ],
    constraints: ["2 <= n <= 50", "grid[i][j] is a permutation of [0, n*n-1]"],
    functionName: "swimInWater",
    starterCode: `function swimInWater(grid) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 2], [1, 3]]], expected: 3, label: "2x2" },
      { input: [[[0, 1, 2, 3, 4], [24, 23, 22, 21, 5], [12, 13, 14, 15, 16], [11, 17, 18, 19, 20], [10, 9, 8, 7, 6]]], expected: 16, label: "5x5" },
      { input: [[[3, 2], [0, 1]]], expected: 3, label: "2x2 reversed" },
      { input: [[[0, 1, 2], [5, 4, 3], [6, 7, 8]]], expected: 8, label: "3x3 snake" },
    ],
  },
  {
    id: "matrix-cherry-pickup",
    title: "Cherry Pickup",
    difficulty: "14-expert-high",
    category: "Matrix",
    description:
      "Level 14-master+. Given an n x n grid, 0=empty, 1=cherry, -1=thorn. Go from [0,0] to [n-1,n-1] collecting cherries, then return to [0,0]. You can only move right/down going, and left/up returning. Collected cherries become 0. Return the max cherries collectible, or 0 if no valid path exists.",
    examples: [
      "cherryPickup([[0,1,-1],[1,0,-1],[1,1,1]]) => 5",
    ],
    constraints: ["1 <= n <= 50", "grid[0][0] != -1", "grid[n-1][n-1] != -1"],
    functionName: "cherryPickup",
    starterCode: `function cherryPickup(grid) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 1, -1], [1, 0, -1], [1, 1, 1]]], expected: 5, label: "3x3 with thorns" },
      { input: [[[1, 1], [1, 1]]], expected: 4, label: "2x2 all cherries" },
      { input: [[[1]]], expected: 1, label: "1x1 cherry" },
      { input: [[[1, 1, -1], [1, -1, 1], [-1, 1, 1]]], expected: 0, label: "no valid path" },
    ],
  },

  // ── Level 15: Grandmaster ──
  {
    id: "matrix-cut-off-trees",
    title: "Cut Off Trees for Golf Event",
    difficulty: "15-master-low",
    category: "Matrix",
    description:
      "Level 15-grandmaster. Given an m x n grid, 0=obstacle, 1=empty, >1=tree with height. Cut trees in order of height (shortest first), starting at [0,0]. Return the total steps to cut all trees, or -1 if impossible. Each step moves to an adjacent cell.",
    examples: [
      "cutOffTrees([[1,2,3],[0,0,4],[7,6,5]]) => 6",
    ],
    constraints: ["1 <= m, n <= 50"],
    functionName: "cutOffTrees",
    starterCode: `function cutOffTrees(forest) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 2, 3], [0, 0, 4], [7, 6, 5]]], expected: 6, label: "3x3 forest" },
      { input: [[[1, 2, 3], [0, 0, 0], [7, 6, 5]]], expected: -1, label: "blocked path" },
      { input: [[[2, 3], [4, 5]]], expected: 4, label: "2x2 all trees" },
      { input: [[[1, 2], [0, 3]]], expected: 3, label: "2x2 with obstacle" },
    ],
  },
  {
    id: "matrix-escape-ghosts",
    title: "Escape the Ghosts",
    difficulty: "15-master-low",
    category: "Matrix",
    description:
      "Level 15-grandmaster. You start at [0,0] and need to reach target [tx, ty]. Ghosts start at given positions. All move optimally one step per turn (4-directional). If any ghost can reach the target at the same time or before you, return false. Otherwise return true. Use Manhattan distance.",
    examples: [
      "escapeGhosts([[1,0],[0,3]], [0,1]) => true",
      "escapeGhosts([[1,0]], [2,0]) => false",
    ],
    constraints: ["1 <= ghosts.length <= 100"],
    functionName: "escapeGhosts",
    starterCode: `function escapeGhosts(ghosts, target) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 0], [0, 3]], [0, 1]], expected: true, label: "can escape 2 ghosts" },
      { input: [[[1, 0]], [2, 0]], expected: false, label: "ghost blocks" },
      { input: [[[2, 0]], [1, 0]], expected: true, label: "closer than ghost" },
      { input: [[], [5, 5]], expected: true, label: "no ghosts" },
      { input: [[[0, 0]], [1, 1]], expected: false, label: "ghost at origin" },
    ],
  },

  // ── Level 16: Legendary ──
  {
    id: "matrix-cherry-pickup-ii",
    title: "Cherry Pickup II",
    difficulty: "16-master",
    category: "Matrix",
    description:
      "Level 16-legendary. Given an m x n grid with cherries, two robots start at [0,0] and [0,n-1]. Each robot moves down one row per step and can go left-down, down, or right-down. They collect cherries in their cell (if both on same cell, only counted once). Return max cherries both robots can collect.",
    examples: [
      "cherryPickupII([[3,1,1],[2,5,1],[1,5,5],[2,1,1]]) => 24",
    ],
    constraints: ["2 <= m, n <= 70"],
    functionName: "cherryPickupII",
    starterCode: `function cherryPickupII(grid) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[3, 1, 1], [2, 5, 1], [1, 5, 5], [2, 1, 1]]], expected: 24, label: "4x3 grid" },
      { input: [[[1, 0, 0, 0, 0, 0, 1], [2, 0, 0, 0, 0, 3, 0], [2, 0, 9, 0, 0, 0, 0], [0, 3, 0, 5, 4, 0, 0], [1, 0, 2, 3, 0, 0, 6]]], expected: 28, label: "5x7 grid" },
      { input: [[[1, 1], [1, 1]]], expected: 4, label: "2x2 all ones" },
      { input: [[[0, 0], [0, 0]]], expected: 0, label: "2x2 all zeros" },
    ],
  },
  {
    id: "matrix-kth-smallest-sorted",
    title: "Kth Smallest Element in Sorted Matrix",
    difficulty: "16-master",
    category: "Matrix",
    description:
      "Level 16-legendary. Given an n x n matrix where each row and column is sorted in ascending order, return the kth smallest element. Note that it is the kth smallest overall, not kth distinct.",
    examples: [
      "kthSmallest([[1,5,9],[10,11,13],[12,13,15]], 8) => 13",
    ],
    constraints: ["1 <= n <= 300", "1 <= k <= n*n"],
    functionName: "kthSmallestMatrix",
    starterCode: `function kthSmallestMatrix(matrix, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 5, 9], [10, 11, 13], [12, 13, 15]], 8], expected: 13, label: "k=8 in 3x3" },
      { input: [[[-5]], 1], expected: -5, label: "1x1 k=1" },
      { input: [[[1, 2], [1, 3]], 2], expected: 1, label: "duplicate values k=2" },
      { input: [[[1, 3, 5], [6, 7, 12], [11, 14, 14]], 6], expected: 11, label: "k=6" },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 17-20: EXTREME/IMPOSSIBLE  (difficulty: "17-master-high" to "20-impossible")
  // ═══════════════════════════════════════════════════════════

  // ── Level 17: Mythical ──
  {
    id: "matrix-convex-hull-grid",
    title: "Convex Hull on Grid",
    difficulty: "17-master-high",
    category: "Matrix",
    description:
      "Level 17-mythical. Given a set of points on a 2D grid as [x, y] pairs, compute the convex hull. Return the points on the convex hull in counter-clockwise order starting from the leftmost point (break ties by lowest y). Use Andrew's monotone chain or Graham scan.",
    examples: [
      "convexHullGrid([[0,0],[1,0],[1,1],[0,1],[0.5,0.5]]) => [[0,0],[1,0],[1,1],[0,1]]",
    ],
    constraints: ["3 <= points.length <= 10000", "Points are distinct"],
    functionName: "convexHullGrid",
    starterCode: `function convexHullGrid(points) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 0], [1, 0], [1, 1], [0, 1], [0.5, 0.5]]], expected: [[0, 0], [1, 0], [1, 1], [0, 1]], label: "square with interior point" },
      { input: [[[0, 0], [1, 0], [2, 0], [1, 1]]], expected: [[0, 0], [2, 0], [1, 1]], label: "triangle with collinear" },
      { input: [[[0, 0], [4, 0], [4, 4], [0, 4], [2, 2], [1, 1]]], expected: [[0, 0], [4, 0], [4, 4], [0, 4]], label: "square with 2 interior" },
      { input: [[[0, 0], [1, 1], [2, 2], [0, 2], [2, 0]]], expected: [[0, 0], [2, 0], [2, 2], [0, 2]], label: "diamond-like" },
    ],
  },
  {
    id: "matrix-game-of-life-generations",
    title: "Game of Life N Generations",
    difficulty: "17-master-high",
    category: "Matrix",
    description:
      "Level 17-mythical. Given an m x n grid and an integer n, simulate Conway's Game of Life for n generations. Rules: live cell with 2-3 neighbors survives, dead cell with 3 neighbors becomes alive. Return the final state after n generations.",
    examples: [
      "gameOfLifeN([[0,1,0],[0,0,1],[1,1,1],[0,0,0]], 2) => [[0,0,0],[0,0,1],[0,1,1],[0,1,0]]",
    ],
    constraints: ["1 <= m, n <= 25", "1 <= generations <= 1000"],
    functionName: "gameOfLifeN",
    starterCode: `function gameOfLifeN(board, n) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[0, 1, 0], [0, 0, 1], [1, 1, 1], [0, 0, 0]], 1],
        expected: [[0, 0, 0], [1, 0, 1], [0, 1, 1], [0, 1, 0]],
        label: "1 generation",
      },
      {
        input: [[[0, 1, 0], [0, 0, 1], [1, 1, 1], [0, 0, 0]], 2],
        expected: [[0, 0, 0], [0, 0, 1], [0, 1, 1], [0, 1, 0]],
        label: "2 generations (glider)",
      },
      {
        input: [[[1, 1], [1, 1]], 10],
        expected: [[1, 1], [1, 1]],
        label: "stable block after 10 gen",
      },
      {
        input: [[[0, 0, 0], [1, 1, 1], [0, 0, 0]], 2],
        expected: [[0, 0, 0], [1, 1, 1], [0, 0, 0]],
        label: "blinker period 2",
      },
    ],
  },

  // ── Level 18: Transcendent ──
  {
    id: "matrix-voronoi-grid",
    title: "Voronoi Diagram on Grid",
    difficulty: "18-grandmaster",
    category: "Matrix",
    description:
      "Level 18-transcendent. Given an m x n grid and a list of seed points (each [row, col] with a label 1-indexed), assign each cell to the nearest seed using Manhattan distance. If equidistant to multiple seeds, assign to the smallest label. Return the labeled grid.",
    examples: [
      "voronoiGrid(3, 3, [[0,0],[2,2]]) => [[1,1,2],[1,1,2],[2,2,2]]",
    ],
    constraints: ["1 <= m, n <= 200", "1 <= seeds.length <= m*n"],
    functionName: "voronoiGrid",
    starterCode: `function voronoiGrid(m, n, seeds) {\n  // Your code here\n}`,
    testCases: [
      { input: [3, 3, [[0, 0], [2, 2]]], expected: [[1, 1, 2], [1, 1, 2], [2, 2, 2]], label: "3x3 two seeds corners" },
      { input: [1, 5, [[0, 0], [0, 4]]], expected: [[1, 1, 1, 2, 2]], label: "1x5 two seeds" },
      { input: [3, 3, [[1, 1]]], expected: [[1, 1, 1], [1, 1, 1], [1, 1, 1]], label: "single seed center" },
      { input: [2, 2, [[0, 0], [0, 1], [1, 0], [1, 1]]], expected: [[1, 2], [3, 4]], label: "seed per cell" },
    ],
  },
  {
    id: "matrix-image-blur",
    title: "Image Blur (Box Filter)",
    difficulty: "18-grandmaster",
    category: "Matrix",
    description:
      "Level 18-transcendent. Given an m x n matrix representing pixel values and a kernel radius r, apply a box blur. Each pixel becomes the average (floored) of all pixels within Manhattan distance r (including itself). Pixels outside the boundary are ignored.",
    examples: [
      "imageBlur([[1,1,1],[1,0,1],[1,1,1]], 1) => [[0,1,0],[1,0,1],[0,1,0]]",
    ],
    constraints: ["1 <= m, n <= 200", "0 <= pixel values <= 255", "0 <= r <= min(m,n)"],
    functionName: "imageBlur",
    starterCode: `function imageBlur(image, r) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[100, 200, 100], [200, 50, 200], [100, 200, 100]], 1],
        expected: [[137, 133, 137], [133, 138, 133], [137, 133, 137]],
        label: "3x3 r=1 box blur",
      },
      { input: [[[10, 20], [30, 40]], 0], expected: [[10, 20], [30, 40]], label: "r=0 no blur" },
      { input: [[[255]], 1], expected: [[255]], label: "1x1" },
      { input: [[[0, 0, 0], [0, 255, 0], [0, 0, 0]], 1], expected: [[28, 28, 28], [28, 28, 28], [28, 28, 28]], label: "center bright pixel" },
    ],
  },

  // ── Level 19: Impossible- ──
  {
    id: "matrix-edge-detect",
    title: "Edge Detection (Sobel Operator)",
    difficulty: "19-legendary",
    category: "Matrix",
    description:
      "Level 19-impossible-. Given an m x n grayscale image matrix, apply the Sobel edge detection operator. Compute horizontal gradient Gx and vertical gradient Gy using 3x3 Sobel kernels: Gx=[[-1,0,1],[-2,0,2],[-1,0,1]], Gy=[[-1,-2,-1],[0,0,0],[1,2,1]]. For each pixel, compute magnitude = Math.floor(Math.sqrt(Gx^2 + Gy^2)). Clamp to [0,255]. Border pixels = 0.",
    examples: [
      "edgeDetect([[0,0,0],[0,255,0],[0,0,0]]) => [[0,0,0],[0,360,0],[0,0,0]] (clamped to 255)",
    ],
    constraints: ["3 <= m, n <= 200", "0 <= pixel <= 255"],
    functionName: "edgeDetect",
    starterCode: `function edgeDetect(image) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 255, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0]]],
        expected: [[0, 0, 0, 0, 0], [0, 255, 255, 255, 0], [0, 255, 0, 255, 0], [0, 255, 255, 255, 0], [0, 0, 0, 0, 0]],
        label: "center bright pixel",
      },
      {
        input: [[[100, 100, 100], [100, 100, 100], [100, 100, 100]]],
        expected: [[0, 0, 0], [0, 0, 0], [0, 0, 0]],
        label: "uniform image = no edges",
      },
      {
        input: [[[0, 0, 0], [0, 0, 0], [0, 0, 0]]],
        expected: [[0, 0, 0], [0, 0, 0], [0, 0, 0]],
        label: "all black",
      },
      {
        input: [[[0, 0, 255], [0, 0, 255], [0, 0, 255]]],
        expected: [[0, 0, 0], [0, 255, 0], [0, 0, 0]],
        label: "vertical edge",
      },
    ],
  },
  {
    id: "matrix-maze-gen-backtracker",
    title: "Maze Generation (Recursive Backtracker)",
    difficulty: "19-legendary",
    category: "Matrix",
    description:
      "Level 19-impossible-. Given dimensions rows x cols (both odd), generate a maze using recursive backtracker (DFS). Start at [1,1]. Return a 2D grid: 0=passage, 1=wall. The maze should have all cells reachable. Use a seeded random: given a seed, the function nextRand returns (seed * 1103515245 + 12345) & 0x7fffffff, use it to choose random directions. Return the final grid.",
    examples: [
      "mazeGenBacktrack(5, 5, 42) => [[1,1,1,1,1],[1,0,0,0,1],[1,0,1,0,1],[1,0,0,0,1],[1,1,1,1,1]]",
    ],
    constraints: ["3 <= rows, cols <= 101", "rows and cols are odd", "seed is a non-negative integer"],
    functionName: "mazeGenBacktrack",
    starterCode: `function mazeGenBacktrack(rows, cols, seed) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [5, 5, 0],
        expected: (() => {
          const rows = 5, cols = 5;
          const grid: number[][] = [];
          for (let i = 0; i < rows; i++) { grid.push([]); for (let j = 0; j < cols; j++) grid[i].push(1); }
          let s = 0;
          function nextR() { s = (s * 1103515245 + 12345) & 0x7fffffff; return s; }
          const dirs = [[0, -2], [0, 2], [-2, 0], [2, 0]];
          const stack: number[][] = [[1, 1]];
          grid[1][1] = 0;
          while (stack.length) {
            const [cr, cc] = stack[stack.length - 1];
            const nbrs: number[][] = [];
            for (const [dr, dc] of dirs) {
              const nr = cr + dr, nc = cc + dc;
              if (nr > 0 && nr < rows - 1 && nc > 0 && nc < cols - 1 && grid[nr][nc] === 1) nbrs.push([nr, nc, dr, dc]);
            }
            if (nbrs.length === 0) { stack.pop(); continue; }
            const idx = nextR() % nbrs.length;
            const [nr, nc, dr, dc] = nbrs[idx];
            grid[cr + dr / 2][cc + dc / 2] = 0;
            grid[nr][nc] = 0;
            stack.push([nr, nc]);
          }
          return grid;
        })(),
        label: "5x5 seed=0",
      },
      {
        input: [3, 3, 1],
        expected: [[1, 1, 1], [1, 0, 1], [1, 1, 1]],
        label: "3x3 minimal maze",
      },
      {
        input: [5, 5, 42],
        expected: (() => {
          const rows = 5, cols = 5;
          const grid: number[][] = [];
          for (let i = 0; i < rows; i++) { grid.push([]); for (let j = 0; j < cols; j++) grid[i].push(1); }
          let s = 42;
          function nextR() { s = (s * 1103515245 + 12345) & 0x7fffffff; return s; }
          const dirs = [[0, -2], [0, 2], [-2, 0], [2, 0]];
          const stack: number[][] = [[1, 1]];
          grid[1][1] = 0;
          while (stack.length) {
            const [cr, cc] = stack[stack.length - 1];
            const nbrs: number[][] = [];
            for (const [dr, dc] of dirs) {
              const nr = cr + dr, nc = cc + dc;
              if (nr > 0 && nr < rows - 1 && nc > 0 && nc < cols - 1 && grid[nr][nc] === 1) nbrs.push([nr, nc, dr, dc]);
            }
            if (nbrs.length === 0) { stack.pop(); continue; }
            const idx = nextR() % nbrs.length;
            const [nr, nc, dr, dc] = nbrs[idx];
            grid[cr + dr / 2][cc + dc / 2] = 0;
            grid[nr][nc] = 0;
            stack.push([nr, nc]);
          }
          return grid;
        })(),
        label: "5x5 seed=42",
      },
      {
        input: [7, 7, 100],
        expected: (() => {
          const rows = 7, cols = 7;
          const grid: number[][] = [];
          for (let i = 0; i < rows; i++) { grid.push([]); for (let j = 0; j < cols; j++) grid[i].push(1); }
          let s = 100;
          function nextR() { s = (s * 1103515245 + 12345) & 0x7fffffff; return s; }
          const dirs = [[0, -2], [0, 2], [-2, 0], [2, 0]];
          const stack: number[][] = [[1, 1]];
          grid[1][1] = 0;
          while (stack.length) {
            const [cr, cc] = stack[stack.length - 1];
            const nbrs: number[][] = [];
            for (const [dr, dc] of dirs) {
              const nr = cr + dr, nc = cc + dc;
              if (nr > 0 && nr < rows - 1 && nc > 0 && nc < cols - 1 && grid[nr][nc] === 1) nbrs.push([nr, nc, dr, dc]);
            }
            if (nbrs.length === 0) { stack.pop(); continue; }
            const idx = nextR() % nbrs.length;
            const [nr, nc, dr, dc] = nbrs[idx];
            grid[cr + dr / 2][cc + dc / 2] = 0;
            grid[nr][nc] = 0;
            stack.push([nr, nc]);
          }
          return grid;
        })(),
        label: "7x7 seed=100",
      },
    ],
  },

  // ── Level 20: Impossible ──
  {
    id: "matrix-maze-gen-prims",
    title: "Maze Generation (Prim's Algorithm)",
    difficulty: "20-impossible",
    category: "Matrix",
    description:
      "Level 20-impossible. Given dimensions rows x cols (both odd), generate a maze using randomized Prim's algorithm. Start at [1,1]. Use 0=passage, 1=wall. Add all walls of a cell to a frontier list, pick a random wall (using seed-based RNG: seed = (seed * 1103515245 + 12345) & 0x7fffffff). If the cell on the other side is unvisited, carve through. Return the grid.",
    examples: [
      "mazeGenPrims(5, 5, 42) => (a valid maze grid)",
    ],
    constraints: ["3 <= rows, cols <= 101", "rows and cols are odd"],
    functionName: "mazeGenPrims",
    starterCode: `function mazeGenPrims(rows, cols, seed) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [5, 5, 0],
        expected: (() => {
          const rows = 5, cols = 5;
          const grid: number[][] = [];
          for (let i = 0; i < rows; i++) { grid.push([]); for (let j = 0; j < cols; j++) grid[i].push(1); }
          let s = 0;
          function nextR() { s = (s * 1103515245 + 12345) & 0x7fffffff; return s; }
          const dirs = [[0, -2], [0, 2], [-2, 0], [2, 0]];
          grid[1][1] = 0;
          const walls: number[][] = [];
          for (const [dr, dc] of dirs) {
            const nr = 1 + dr, nc = 1 + dc;
            if (nr > 0 && nr < rows - 1 && nc > 0 && nc < cols - 1) walls.push([1, 1, dr, dc]);
          }
          while (walls.length) {
            const idx = nextR() % walls.length;
            const [cr, cc, dr, dc] = walls[idx];
            walls.splice(idx, 1);
            const nr = cr + dr, nc = cc + dc;
            if (nr > 0 && nr < rows - 1 && nc > 0 && nc < cols - 1 && grid[nr][nc] === 1) {
              grid[cr + dr / 2][cc + dc / 2] = 0;
              grid[nr][nc] = 0;
              for (const [dr2, dc2] of dirs) {
                const nr2 = nr + dr2, nc2 = nc + dc2;
                if (nr2 > 0 && nr2 < rows - 1 && nc2 > 0 && nc2 < cols - 1 && grid[nr2][nc2] === 1) walls.push([nr, nc, dr2, dc2]);
              }
            }
          }
          return grid;
        })(),
        label: "5x5 seed=0",
      },
      {
        input: [3, 3, 1],
        expected: [[1, 1, 1], [1, 0, 1], [1, 1, 1]],
        label: "3x3 minimal",
      },
      {
        input: [5, 5, 99],
        expected: (() => {
          const rows = 5, cols = 5;
          const grid: number[][] = [];
          for (let i = 0; i < rows; i++) { grid.push([]); for (let j = 0; j < cols; j++) grid[i].push(1); }
          let s = 99;
          function nextR() { s = (s * 1103515245 + 12345) & 0x7fffffff; return s; }
          const dirs = [[0, -2], [0, 2], [-2, 0], [2, 0]];
          grid[1][1] = 0;
          const walls: number[][] = [];
          for (const [dr, dc] of dirs) {
            const nr = 1 + dr, nc = 1 + dc;
            if (nr > 0 && nr < rows - 1 && nc > 0 && nc < cols - 1) walls.push([1, 1, dr, dc]);
          }
          while (walls.length) {
            const idx = nextR() % walls.length;
            const [cr, cc, dr, dc] = walls[idx];
            walls.splice(idx, 1);
            const nr = cr + dr, nc = cc + dc;
            if (nr > 0 && nr < rows - 1 && nc > 0 && nc < cols - 1 && grid[nr][nc] === 1) {
              grid[cr + dr / 2][cc + dc / 2] = 0;
              grid[nr][nc] = 0;
              for (const [dr2, dc2] of dirs) {
                const nr2 = nr + dr2, nc2 = nc + dc2;
                if (nr2 > 0 && nr2 < rows - 1 && nc2 > 0 && nc2 < cols - 1 && grid[nr2][nc2] === 1) walls.push([nr, nc, dr2, dc2]);
              }
            }
          }
          return grid;
        })(),
        label: "5x5 seed=99",
      },
      {
        input: [7, 7, 42],
        expected: (() => {
          const rows = 7, cols = 7;
          const grid: number[][] = [];
          for (let i = 0; i < rows; i++) { grid.push([]); for (let j = 0; j < cols; j++) grid[i].push(1); }
          let s = 42;
          function nextR() { s = (s * 1103515245 + 12345) & 0x7fffffff; return s; }
          const dirs = [[0, -2], [0, 2], [-2, 0], [2, 0]];
          grid[1][1] = 0;
          const walls: number[][] = [];
          for (const [dr, dc] of dirs) {
            const nr = 1 + dr, nc = 1 + dc;
            if (nr > 0 && nr < rows - 1 && nc > 0 && nc < cols - 1) walls.push([1, 1, dr, dc]);
          }
          while (walls.length) {
            const idx = nextR() % walls.length;
            const [cr, cc, dr, dc] = walls[idx];
            walls.splice(idx, 1);
            const nr = cr + dr, nc = cc + dc;
            if (nr > 0 && nr < rows - 1 && nc > 0 && nc < cols - 1 && grid[nr][nc] === 1) {
              grid[cr + dr / 2][cc + dc / 2] = 0;
              grid[nr][nc] = 0;
              for (const [dr2, dc2] of dirs) {
                const nr2 = nr + dr2, nc2 = nc + dc2;
                if (nr2 > 0 && nr2 < rows - 1 && nc2 > 0 && nc2 < cols - 1 && grid[nr2][nc2] === 1) walls.push([nr, nc, dr2, dc2]);
              }
            }
          }
          return grid;
        })(),
        label: "7x7 seed=42",
      },
    ],
  },
  {
    id: "matrix-image-sharpen",
    title: "Image Sharpening",
    difficulty: "20-impossible",
    category: "Matrix",
    description:
      "Level 20-impossible. Given an m x n grayscale image matrix, apply a sharpening filter using the kernel: [[0,-1,0],[-1,5,-1],[0,-1,0]]. For each interior pixel, compute the convolution with this kernel. Clamp results to [0, 255]. Border pixels remain unchanged.",
    examples: [
      "imageSharpen([[100,100,100],[100,50,100],[100,100,100]]) => [[100,100,100],[100,0,100],[100,100,100]]",
    ],
    constraints: ["3 <= m, n <= 200", "0 <= pixel <= 255"],
    functionName: "imageSharpen",
    starterCode: `function imageSharpen(image) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[100, 100, 100], [100, 50, 100], [100, 100, 100]]],
        expected: [[100, 100, 100], [100, 0, 100], [100, 100, 100]],
        label: "sharpen dark center",
      },
      {
        input: [[[50, 50, 50], [50, 50, 50], [50, 50, 50]]],
        expected: [[50, 50, 50], [50, 50, 50], [50, 50, 50]],
        label: "uniform stays same",
      },
      {
        input: [[[0, 0, 0], [0, 255, 0], [0, 0, 0]]],
        expected: [[0, 0, 0], [0, 255, 0], [0, 0, 0]],
        label: "bright center, clamp to 255",
      },
      {
        input: [[[255, 255, 255], [255, 0, 255], [255, 255, 255]]],
        expected: [[255, 255, 255], [255, 0, 255], [255, 255, 255]],
        label: "dark center surrounded by bright",
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // ADDITIONAL CHALLENGES to reach 80+
  // ═══════════════════════════════════════════════════════════

  // ── More Level 1-4 ──
  {
    id: "matrix-identity-check",
    title: "Identity Matrix Check",
    difficulty: "1-beginner",
    category: "Matrix",
    description:
      "Level 1-beginner. Given a square matrix, return true if it is an identity matrix (1s on the main diagonal, 0s elsewhere).",
    examples: [
      "isIdentity([[1,0],[0,1]]) => true",
      "isIdentity([[1,1],[0,1]]) => false",
    ],
    constraints: ["1 <= n <= 100"],
    functionName: "isIdentity",
    starterCode: `function isIdentity(matrix) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 0], [0, 1]]], expected: true, label: "2x2 identity" },
      { input: [[[1, 1], [0, 1]]], expected: false, label: "2x2 not identity" },
      { input: [[[1]]], expected: true, label: "1x1 identity" },
      { input: [[[1, 0, 0], [0, 1, 0], [0, 0, 1]]], expected: true, label: "3x3 identity" },
    ],
  },
  {
    id: "matrix-scalar-multiply",
    title: "Scalar Multiply Matrix",
    difficulty: "1-beginner",
    category: "Matrix",
    description:
      "Level 1-beginner. Given an m x n matrix and a scalar k, return the matrix with every element multiplied by k.",
    examples: [
      "scalarMultiply([[1,2],[3,4]], 2) => [[2,4],[6,8]]",
    ],
    constraints: ["1 <= m, n <= 100"],
    functionName: "scalarMultiply",
    starterCode: `function scalarMultiply(matrix, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 2], [3, 4]], 2], expected: [[2, 4], [6, 8]], label: "2x2 * 2" },
      { input: [[[5]], 0], expected: [[0]], label: "1x1 * 0" },
      { input: [[[1, -1], [-1, 1]], -1], expected: [[-1, 1], [1, -1]], label: "2x2 * -1" },
      { input: [[[1, 2, 3]], 3], expected: [[3, 6, 9]], label: "1x3 * 3" },
    ],
  },
  {
    id: "matrix-add",
    title: "Matrix Addition",
    difficulty: "2-novice",
    category: "Matrix",
    description:
      "Level 2-elementary. Given two m x n matrices A and B, return their element-wise sum.",
    examples: [
      "matrixAdd([[1,2],[3,4]], [[5,6],[7,8]]) => [[6,8],[10,12]]",
    ],
    constraints: ["1 <= m, n <= 100", "Both matrices have same dimensions"],
    functionName: "matrixAdd",
    starterCode: `function matrixAdd(A, B) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 2], [3, 4]], [[5, 6], [7, 8]]], expected: [[6, 8], [10, 12]], label: "2x2 addition" },
      { input: [[[0]], [[0]]], expected: [[0]], label: "1x1 zeros" },
      { input: [[[-1, 2], [3, -4]], [[1, -2], [-3, 4]]], expected: [[0, 0], [0, 0]], label: "cancel out" },
      { input: [[[1, 2, 3]], [[4, 5, 6]]], expected: [[5, 7, 9]], label: "1x3 addition" },
    ],
  },
  {
    id: "matrix-multiply",
    title: "Matrix Multiplication",
    difficulty: "3-basic",
    category: "Matrix",
    description:
      "Level 3-beginner+. Given an m x k matrix A and a k x n matrix B, return their matrix product A*B (m x n).",
    examples: [
      "matrixMultiply([[1,2],[3,4]], [[5,6],[7,8]]) => [[19,22],[43,50]]",
    ],
    constraints: ["1 <= m, k, n <= 100"],
    functionName: "matrixMultiply",
    starterCode: `function matrixMultiply(A, B) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 2], [3, 4]], [[5, 6], [7, 8]]], expected: [[19, 22], [43, 50]], label: "2x2 * 2x2" },
      { input: [[[1, 0], [0, 1]], [[5, 6], [7, 8]]], expected: [[5, 6], [7, 8]], label: "identity * matrix" },
      { input: [[[2]], [[3]]], expected: [[6]], label: "1x1 * 1x1" },
      { input: [[[1, 2, 3]], [[4], [5], [6]]], expected: [[32]], label: "1x3 * 3x1" },
    ],
  },
  {
    id: "matrix-rotate-counter-clockwise",
    title: "Rotate Matrix Counter-Clockwise",
    difficulty: "3-basic",
    category: "Matrix",
    description:
      "Level 3-beginner+. Given an n x n 2D matrix, rotate it 90 degrees counter-clockwise and return the result.",
    examples: [
      "rotateCCW([[1,2],[3,4]]) => [[2,4],[1,3]]",
    ],
    constraints: ["1 <= n <= 20"],
    functionName: "rotateCCW",
    starterCode: `function rotateCCW(matrix) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 2], [3, 4]]], expected: [[2, 4], [1, 3]], label: "2x2" },
      { input: [[[1, 2, 3], [4, 5, 6], [7, 8, 9]]], expected: [[3, 6, 9], [2, 5, 8], [1, 4, 7]], label: "3x3" },
      { input: [[[1]]], expected: [[1]], label: "1x1" },
      { input: [[[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12], [13, 14, 15, 16]]], expected: [[4, 8, 12, 16], [3, 7, 11, 15], [2, 6, 10, 14], [1, 5, 9, 13]], label: "4x4" },
    ],
  },
  {
    id: "matrix-border-elements",
    title: "Matrix Border Elements",
    difficulty: "2-novice",
    category: "Matrix",
    description:
      "Level 2-elementary. Given an m x n matrix, return all border elements in clockwise order starting from [0,0].",
    examples: [
      "borderElements([[1,2,3],[4,5,6],[7,8,9]]) => [1,2,3,6,9,8,7,4]",
    ],
    constraints: ["1 <= m, n <= 100"],
    functionName: "borderElements",
    starterCode: `function borderElements(matrix) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 2, 3], [4, 5, 6], [7, 8, 9]]], expected: [1, 2, 3, 6, 9, 8, 7, 4], label: "3x3" },
      { input: [[[1, 2], [3, 4]]], expected: [1, 2, 4, 3], label: "2x2" },
      { input: [[[5]]], expected: [5], label: "1x1" },
      { input: [[[1, 2, 3, 4]]], expected: [1, 2, 3, 4], label: "1x4" },
    ],
  },

  // ── More Level 5-8 ──
  {
    id: "matrix-spiral-insert",
    title: "Spiral Matrix Generation",
    difficulty: "5-elementary",
    category: "Matrix",
    description:
      "Level 5-intermediate. Given a positive integer n, generate an n x n matrix filled with elements from 1 to n^2 in spiral order.",
    examples: [
      "generateSpiralMatrix(3) => [[1,2,3],[8,9,4],[7,6,5]]",
    ],
    constraints: ["1 <= n <= 20"],
    functionName: "generateSpiralMatrix",
    starterCode: `function generateSpiralMatrix(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [3], expected: [[1, 2, 3], [8, 9, 4], [7, 6, 5]], label: "3x3 spiral" },
      { input: [1], expected: [[1]], label: "1x1" },
      { input: [2], expected: [[1, 2], [4, 3]], label: "2x2" },
      { input: [4], expected: [[1, 2, 3, 4], [12, 13, 14, 5], [11, 16, 15, 6], [10, 9, 8, 7]], label: "4x4" },
    ],
  },
  {
    id: "matrix-flood-fill",
    title: "Flood Fill",
    difficulty: "5-elementary",
    category: "Matrix",
    description:
      "Level 5-intermediate. Given an m x n image grid, a starting pixel [sr, sc], and a new color, perform a flood fill. Replace the color of the starting pixel and all adjacent (4-directional) pixels of the same original color with the new color. Return the modified image.",
    examples: [
      "floodFill([[1,1,1],[1,1,0],[1,0,1]], 1, 1, 2) => [[2,2,2],[2,2,0],[2,0,1]]",
    ],
    constraints: ["1 <= m, n <= 50", "0 <= color <= 65535"],
    functionName: "floodFill",
    starterCode: `function floodFill(image, sr, sc, newColor) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 1, 1], [1, 1, 0], [1, 0, 1]], 1, 1, 2], expected: [[2, 2, 2], [2, 2, 0], [2, 0, 1]], label: "standard flood fill" },
      { input: [[[0, 0, 0], [0, 0, 0]], 0, 0, 2], expected: [[2, 2, 2], [2, 2, 2]], label: "fill entire grid" },
      { input: [[[0, 0, 0], [0, 1, 1]], 1, 1, 1], expected: [[0, 0, 0], [0, 1, 1]], label: "same color no-op" },
      { input: [[[5]], 0, 0, 3], expected: [[3]], label: "1x1" },
    ],
  },
  {
    id: "matrix-max-island-area",
    title: "Max Area of Island",
    difficulty: "6-intermediate-low",
    category: "Matrix",
    description:
      "Level 6-intermediate+. Given a 2D grid of 0s and 1s, find the maximum area of an island. An island is a group of 1s connected 4-directionally. Return 0 if no island exists.",
    examples: [
      "maxAreaIsland([[0,0,1,0],[0,1,1,0],[0,0,0,0]]) => 3",
    ],
    constraints: ["1 <= m, n <= 50"],
    functionName: "maxAreaIsland",
    starterCode: `function maxAreaIsland(grid) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0], [0, 1, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0], [0, 1, 0, 0, 1, 1, 0, 0, 1, 0, 1, 0, 0], [0, 1, 0, 0, 1, 1, 0, 0, 1, 1, 1, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0], [0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0]]], expected: 6, label: "large grid" },
      { input: [[[0, 0], [0, 0]]], expected: 0, label: "no island" },
      { input: [[[1]]], expected: 1, label: "single cell island" },
      { input: [[[1, 1], [1, 1]]], expected: 4, label: "2x2 full island" },
    ],
  },
  {
    id: "matrix-search-2d-ii",
    title: "Search a 2D Matrix II",
    difficulty: "7-intermediate",
    category: "Matrix",
    description:
      "Level 7-proficient. Search for a target in an m x n matrix where each row is sorted left to right and each column is sorted top to bottom (but the first element of a row is NOT necessarily greater than the last of the previous row). Return true if found.",
    examples: [
      "searchMatrixII([[1,4,7],[2,5,8],[3,6,9]], 5) => true",
    ],
    constraints: ["1 <= m, n <= 300"],
    functionName: "searchMatrixII",
    starterCode: `function searchMatrixII(matrix, target) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 4, 7, 11, 15], [2, 5, 8, 12, 19], [3, 6, 9, 16, 22], [10, 13, 14, 17, 24], [18, 21, 23, 26, 30]], 5], expected: true, label: "target=5 found" },
      { input: [[[1, 4, 7, 11, 15], [2, 5, 8, 12, 19], [3, 6, 9, 16, 22], [10, 13, 14, 17, 24], [18, 21, 23, 26, 30]], 20], expected: false, label: "target=20 not found" },
      { input: [[[1]], 1], expected: true, label: "1x1 found" },
      { input: [[[-5]], -5], expected: true, label: "negative found" },
    ],
  },
  {
    id: "matrix-toeplitz",
    title: "Toeplitz Matrix",
    difficulty: "6-intermediate-low",
    category: "Matrix",
    description:
      "Level 6-intermediate+. A matrix is Toeplitz if every diagonal from top-left to bottom-right has the same elements. Given an m x n matrix, return true if it is a Toeplitz matrix.",
    examples: [
      "isToeplitz([[1,2,3,4],[5,1,2,3],[9,5,1,2]]) => true",
    ],
    constraints: ["1 <= m, n <= 20"],
    functionName: "isToeplitz",
    starterCode: `function isToeplitz(matrix) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 2, 3, 4], [5, 1, 2, 3], [9, 5, 1, 2]]], expected: true, label: "Toeplitz matrix" },
      { input: [[[1, 2], [2, 2]]], expected: false, label: "not Toeplitz" },
      { input: [[[1]]], expected: true, label: "1x1" },
      { input: [[[7, 7], [7, 7]]], expected: true, label: "uniform 2x2" },
    ],
  },
  {
    id: "matrix-lucky-numbers",
    title: "Lucky Numbers in Matrix",
    difficulty: "5-elementary",
    category: "Matrix",
    description:
      "Level 5-intermediate. A lucky number is an element that is the minimum in its row and maximum in its column. Given an m x n matrix, return all lucky numbers sorted in ascending order.",
    examples: [
      "luckyNumbers([[3,7,8],[9,11,13],[15,16,17]]) => [15]",
    ],
    constraints: ["1 <= m, n <= 50", "All elements are distinct"],
    functionName: "luckyNumbers",
    starterCode: `function luckyNumbers(matrix) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[3, 7, 8], [9, 11, 13], [15, 16, 17]]], expected: [15], label: "one lucky number" },
      { input: [[[1, 10, 4, 2], [9, 3, 8, 7], [15, 16, 17, 12]]], expected: [12], label: "bottom right area" },
      { input: [[[7, 8], [1, 2]]], expected: [7], label: "2x2" },
      { input: [[[1, 2], [3, 4]]], expected: [1], label: "top-left is lucky when all distinct in simple case" },
    ],
  },

  // ── More Level 9-12 ──
  {
    id: "matrix-word-search-ii",
    title: "Word Search II (Multiple Words)",
    difficulty: "10-advanced",
    category: "Matrix",
    description:
      "Level 10-advanced+. Given an m x n board and a list of words, return all words that can be found in the board. Each word must be constructed from sequentially adjacent cells. Each cell can be used only once per word. Return found words in sorted order.",
    examples: [
      'wordSearchII([["o","a","a","n"],["e","t","a","e"],["i","h","k","r"],["i","f","l","v"]], ["oath","pea","eat","rain"]) => ["eat","oath"]',
    ],
    constraints: ["1 <= m, n <= 12", "1 <= words.length <= 3000"],
    functionName: "wordSearchII",
    starterCode: `function wordSearchII(board, words) {\n  // Your code here\n}`,
    testCases: [
      { input: [[["o", "a", "a", "n"], ["e", "t", "a", "e"], ["i", "h", "k", "r"], ["i", "f", "l", "v"]], ["oath", "pea", "eat", "rain"]], expected: ["eat", "oath"], label: "find oath and eat" },
      { input: [[["a", "b"], ["c", "d"]], ["abdc", "abcd"]], expected: ["abdc"], label: "2x2 board" },
      { input: [[["a"]], ["a", "b"]], expected: ["a"], label: "1x1 board" },
      { input: [[["a", "a"]], ["aaa"]], expected: [], label: "word too long" },
    ],
  },
  {
    id: "matrix-count-islands-distinct",
    title: "Number of Distinct Islands",
    difficulty: "11-advanced-high",
    category: "Matrix",
    description:
      "Level 11-expert. Given a 2D grid of 0s and 1s, count the number of distinct islands. Two islands are considered the same if one can be translated (not rotated or reflected) to match the other. Return the count of distinct island shapes.",
    examples: [
      "distinctIslands([[1,1,0,0,0],[1,1,0,0,0],[0,0,0,1,1],[0,0,0,1,1]]) => 1",
    ],
    constraints: ["1 <= m, n <= 50"],
    functionName: "distinctIslands",
    starterCode: `function distinctIslands(grid) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 1, 0, 0, 0], [1, 1, 0, 0, 0], [0, 0, 0, 1, 1], [0, 0, 0, 1, 1]]], expected: 1, label: "two same square islands" },
      { input: [[[1, 1, 0, 1, 1], [1, 0, 0, 0, 0], [0, 0, 0, 0, 1], [1, 1, 0, 1, 1]]], expected: 3, label: "three distinct shapes" },
      { input: [[[0]]], expected: 0, label: "no islands" },
      { input: [[[1, 1], [1, 0]]], expected: 1, label: "single L-shape" },
    ],
  },
  {
    id: "matrix-01-matrix",
    title: "01 Matrix (Distance to Nearest 0)",
    difficulty: "9-advanced-low",
    category: "Matrix",
    description:
      "Level 9-advanced. Given an m x n binary matrix, return a matrix of the same size where each cell contains the distance to the nearest 0. Distance is Manhattan distance (4-directional).",
    examples: [
      "updateMatrix([[0,0,0],[0,1,0],[0,0,0]]) => [[0,0,0],[0,1,0],[0,0,0]]",
    ],
    constraints: ["1 <= m, n <= 10000", "1 <= m * n <= 10000"],
    functionName: "updateMatrix",
    starterCode: `function updateMatrix(mat) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 0, 0], [0, 1, 0], [0, 0, 0]]], expected: [[0, 0, 0], [0, 1, 0], [0, 0, 0]], label: "center 1" },
      { input: [[[0, 0, 0], [0, 1, 0], [1, 1, 1]]], expected: [[0, 0, 0], [0, 1, 0], [1, 2, 1]], label: "bottom row of 1s" },
      { input: [[[0]]], expected: [[0]], label: "single 0" },
      { input: [[[1, 0], [1, 1]]], expected: [[1, 0], [2, 1]], label: "2x2" },
    ],
  },

  // ── More Level 13-16 ──
  {
    id: "matrix-largest-plus-sign",
    title: "Largest Plus Sign",
    difficulty: "13-expert",
    category: "Matrix",
    description:
      "Level 13-master. Given an n x n grid with some cells set to 0 (mines), find the order of the largest plus sign made of 1s. The order k means the plus extends k cells in all 4 directions from a center. Return the largest order k, or 0 if none exists.",
    examples: [
      "largestPlusSign(5, [[4,2]]) => 2",
    ],
    constraints: ["1 <= n <= 500"],
    functionName: "largestPlusSign",
    starterCode: `function largestPlusSign(n, mines) {\n  // Your code here\n}`,
    testCases: [
      { input: [5, [[4, 2]]], expected: 2, label: "5x5 one mine" },
      { input: [1, []], expected: 1, label: "1x1 no mines" },
      { input: [1, [[0, 0]]], expected: 0, label: "1x1 mine" },
      { input: [3, []], expected: 2, label: "3x3 no mines" },
      { input: [2, []], expected: 1, label: "2x2 no mines" },
    ],
  },
  {
    id: "matrix-multiply-large",
    title: "Strassen-Like Matrix Multiply",
    difficulty: "14-expert-high",
    category: "Matrix",
    description:
      "Level 14-master+. Implement matrix multiplication for two n x n matrices using a divide-and-conquer approach. For n <= 2, use direct multiplication. For larger n (power of 2), split into quadrants and multiply recursively. Return the product matrix.",
    examples: [
      "strassenMultiply([[1,2],[3,4]], [[5,6],[7,8]]) => [[19,22],[43,50]]",
    ],
    constraints: ["1 <= n <= 64", "n is a power of 2"],
    functionName: "strassenMultiply",
    starterCode: `function strassenMultiply(A, B) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 2], [3, 4]], [[5, 6], [7, 8]]], expected: [[19, 22], [43, 50]], label: "2x2" },
      { input: [[[1]], [[2]]], expected: [[2]], label: "1x1" },
      { input: [[[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]], [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12], [13, 14, 15, 16]]], expected: [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12], [13, 14, 15, 16]], label: "identity * 4x4" },
      { input: [[[2, 0], [0, 2]], [[3, 1], [1, 3]]], expected: [[6, 2], [2, 6]], label: "diagonal * 2x2" },
    ],
  },
  {
    id: "matrix-count-negative",
    title: "Count Negatives in Sorted Matrix",
    difficulty: "7-intermediate",
    category: "Matrix",
    description:
      "Level 7-proficient. Given an m x n matrix where each row and column is sorted in non-increasing order, return the count of negative numbers.",
    examples: [
      "countNegatives([[4,3,2,-1],[3,2,1,-1],[1,1,-1,-2],[-1,-1,-2,-3]]) => 8",
    ],
    constraints: ["1 <= m, n <= 100"],
    functionName: "countNegatives",
    starterCode: `function countNegatives(grid) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[4, 3, 2, -1], [3, 2, 1, -1], [1, 1, -1, -2], [-1, -1, -2, -3]]], expected: 8, label: "4x4 grid" },
      { input: [[[3, 2], [1, 0]]], expected: 0, label: "no negatives" },
      { input: [[[-1]]], expected: 1, label: "single negative" },
      { input: [[[5, 1, 0], [-2, -3, -4]]], expected: 3, label: "2x3 mixed" },
    ],
  },
  {
    id: "matrix-region-bounded-by-slashes",
    title: "Regions Cut By Slashes",
    difficulty: "15-master-low",
    category: "Matrix",
    description:
      "Level 15-grandmaster. Given an n x n grid where each cell contains '/', '\\\\', or ' ', determine how many regions are formed. Each cell can be divided by its slash into triangles. Use a 3x scaling approach: expand each cell to a 3x3 sub-grid, then count connected regions of 0s.",
    examples: [
      'regionsBySlashes([" /","/ "]) => 2',
    ],
    constraints: ["1 <= n <= 30"],
    functionName: "regionsBySlashes",
    starterCode: `function regionsBySlashes(grid) {\n  // Your code here\n}`,
    testCases: [
      { input: [[" /", "/ "]], expected: 2, label: "2 regions" },
      { input: [[" /", "  "]], expected: 1, label: "1 region" },
      { input: [["/\\\\", "\\\\/"]], expected: 5, label: "4 triangles + center" },
      { input: [["  ", "  "]], expected: 1, label: "empty grid" },
    ],
  },

  // ── More Level 17-20 ──
  {
    id: "matrix-cellular-automata-1d",
    title: "1D Cellular Automaton on Grid Row",
    difficulty: "17-master-high",
    category: "Matrix",
    description:
      "Level 17-mythical. Given a 1D binary array (first row of a grid) and a Wolfram rule number (0-255), simulate the elementary cellular automaton for n steps. Each cell's next state is determined by its left neighbor, itself, and right neighbor (3-bit pattern). Boundaries are 0. Return all n+1 rows (initial + n steps) as a 2D grid.",
    examples: [
      "cellularAutomaton1D([0,0,1,0,0], 30, 3) => [[0,0,1,0,0],[0,1,1,1,0],[1,1,0,0,1],[1,0,1,1,1]]",
    ],
    constraints: ["1 <= width <= 200", "0 <= rule <= 255", "0 <= steps <= 200"],
    functionName: "cellularAutomaton1D",
    starterCode: `function cellularAutomaton1D(initial, rule, steps) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[0, 0, 1, 0, 0], 30, 3],
        expected: [[0, 0, 1, 0, 0], [0, 1, 1, 1, 0], [1, 1, 0, 0, 1], [1, 0, 1, 1, 1]],
        label: "Rule 30, 3 steps",
      },
      {
        input: [[1], 30, 2],
        expected: [[1], [1], [1]],
        label: "single cell stays 1 under rule 30",
      },
      {
        input: [[0, 0, 1, 0, 0], 90, 2],
        expected: [[0, 0, 1, 0, 0], [0, 1, 1, 1, 0], [1, 1, 0, 0, 1]],
        label: "Rule 90, 2 steps",
      },
      {
        input: [[1, 0, 1], 0, 1],
        expected: [[1, 0, 1], [0, 0, 0]],
        label: "Rule 0 kills all",
      },
    ],
  },
  {
    id: "matrix-game-of-life-highlife",
    title: "HighLife Cellular Automaton",
    difficulty: "18-grandmaster",
    category: "Matrix",
    description:
      "Level 18-transcendent. Simulate the HighLife variant of cellular automata for n generations. Rules: A live cell survives with 2 or 3 neighbors. A dead cell becomes alive with 3 or 6 neighbors. Return the grid after n generations.",
    examples: [
      "highLife([[0,1,0],[0,0,1],[1,1,1],[0,0,0]], 1) => [[0,0,0],[1,0,1],[0,1,1],[0,1,0]]",
    ],
    constraints: ["1 <= m, n <= 25", "1 <= generations <= 500"],
    functionName: "highLife",
    starterCode: `function highLife(board, n) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[0, 1, 0], [0, 0, 1], [1, 1, 1], [0, 0, 0]], 1],
        expected: [[0, 0, 0], [1, 0, 1], [0, 1, 1], [0, 1, 0]],
        label: "1 generation (same as GoL for this config)",
      },
      {
        input: [[[1, 1], [1, 1]], 5],
        expected: [[1, 1], [1, 1]],
        label: "stable block",
      },
      {
        input: [[[0, 0, 0], [1, 1, 1], [0, 0, 0]], 1],
        expected: [[0, 1, 0], [0, 1, 0], [0, 1, 0]],
        label: "blinker step 1",
      },
      {
        input: [[[0, 0, 0, 0, 0], [0, 1, 1, 0, 0], [0, 1, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0]], 1],
        expected: [[0, 0, 0, 0, 0], [0, 1, 1, 0, 0], [0, 1, 1, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0]],
        label: "2 cells grow to block",
      },
    ],
  },
  {
    id: "matrix-image-convolution",
    title: "Generic Image Convolution",
    difficulty: "19-legendary",
    category: "Matrix",
    description:
      "Level 19-impossible-. Given an m x n image matrix and a k x k kernel (k is odd), apply the convolution. For each pixel, center the kernel, multiply overlapping values, sum, and floor the result. Clamp to [0, 255]. Border pixels where the kernel extends outside are left unchanged.",
    examples: [
      "convolve([[10,20,30],[40,50,60],[70,80,90]], [[0,-1,0],[-1,5,-1],[0,-1,0]]) => [[10,20,30],[40,50,60],[70,80,90]]",
    ],
    constraints: ["3 <= m, n <= 200", "k is odd, 1 <= k <= min(m, n)"],
    functionName: "convolve",
    starterCode: `function convolve(image, kernel) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[10, 20, 30], [40, 50, 60], [70, 80, 90]], [[0, 0, 0], [0, 1, 0], [0, 0, 0]]],
        expected: [[10, 20, 30], [40, 50, 60], [70, 80, 90]],
        label: "identity kernel",
      },
      {
        input: [[[100, 100, 100], [100, 100, 100], [100, 100, 100]], [[0, -1, 0], [-1, 5, -1], [0, -1, 0]]],
        expected: [[100, 100, 100], [100, 100, 100], [100, 100, 100]],
        label: "uniform image, sharpen kernel",
      },
      {
        input: [[[0, 0, 0], [0, 200, 0], [0, 0, 0]], [[1, 1, 1], [1, 1, 1], [1, 1, 1]]],
        expected: [[0, 0, 0], [0, 200, 0], [0, 0, 0]],
        label: "border unchanged with sum kernel",
      },
      {
        input: [[[50, 50, 50], [50, 50, 50], [50, 50, 50]], [[0, 0, 0], [0, 2, 0], [0, 0, 0]]],
        expected: [[50, 50, 50], [50, 100, 50], [50, 50, 50]],
        label: "2x identity on center",
      },
    ],
  },
  {
    id: "matrix-determinant",
    title: "Matrix Determinant",
    difficulty: "16-master",
    category: "Matrix",
    description:
      "Level 16-legendary. Compute the determinant of an n x n matrix using cofactor expansion or LU decomposition. Return the determinant as a number.",
    examples: [
      "determinant([[1,2],[3,4]]) => -2",
      "determinant([[6,1,1],[4,-2,5],[2,8,7]]) => -306",
    ],
    constraints: ["1 <= n <= 10"],
    functionName: "determinant",
    starterCode: `function determinant(matrix) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 2], [3, 4]]], expected: -2, label: "2x2" },
      { input: [[[6, 1, 1], [4, -2, 5], [2, 8, 7]]], expected: -306, label: "3x3" },
      { input: [[[5]]], expected: 5, label: "1x1" },
      { input: [[[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]]], expected: 1, label: "4x4 identity" },
      { input: [[[2, 3], [1, 4]]], expected: 5, label: "2x2 positive det" },
    ],
  },
  {
    id: "matrix-inverse",
    title: "Matrix Inverse",
    difficulty: "17-master-high",
    category: "Matrix",
    description:
      "Level 17-mythical. Compute the inverse of an n x n matrix using Gauss-Jordan elimination. Return the inverse matrix with elements rounded to 4 decimal places. If the matrix is singular, return null.",
    examples: [
      "matrixInverse([[1,2],[3,4]]) => [[-2,1],[1.5,-0.5]]",
    ],
    constraints: ["1 <= n <= 10"],
    functionName: "matrixInverse",
    starterCode: `function matrixInverse(matrix) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 2], [3, 4]]], expected: [[-2, 1], [1.5, -0.5]], label: "2x2 inverse" },
      { input: [[[1, 0], [0, 1]]], expected: [[1, 0], [0, 1]], label: "2x2 identity" },
      { input: [[[2]]], expected: [[0.5]], label: "1x1 inverse" },
      { input: [[[1, 2], [2, 4]]], expected: null, label: "singular matrix" },
    ],
  },
  {
    id: "matrix-power",
    title: "Matrix Exponentiation",
    difficulty: "18-grandmaster",
    category: "Matrix",
    description:
      "Level 18-transcendent. Given an n x n matrix M and a non-negative integer p, compute M^p (matrix raised to the power p) using fast exponentiation (repeated squaring). M^0 is the identity matrix.",
    examples: [
      "matrixPower([[1,1],[1,0]], 5) => [[8,5],[5,3]]",
    ],
    constraints: ["1 <= n <= 10", "0 <= p <= 1000000"],
    functionName: "matrixPower",
    starterCode: `function matrixPower(matrix, p) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 1], [1, 0]], 5], expected: [[8, 5], [5, 3]], label: "Fibonacci matrix^5" },
      { input: [[[1, 1], [1, 0]], 0], expected: [[1, 0], [0, 1]], label: "any matrix^0 = identity" },
      { input: [[[2, 0], [0, 2]], 3], expected: [[8, 0], [0, 8]], label: "diagonal^3" },
      { input: [[[1, 1], [0, 1]], 4], expected: [[1, 4], [0, 1]], label: "upper triangular^4" },
    ],
  },
  {
    id: "matrix-life-toroidal",
    title: "Game of Life (Toroidal)",
    difficulty: "19-legendary",
    category: "Matrix",
    description:
      "Level 19-impossible-. Simulate Conway's Game of Life on a toroidal grid (wraps around edges) for n generations. Top connects to bottom, left connects to right. Same rules: live cell with 2-3 neighbors survives, dead cell with 3 neighbors becomes alive.",
    examples: [
      "gameOfLifeToroidal([[0,1,0],[0,0,1],[1,1,1]], 1) => [[1,0,1],[0,1,1],[0,1,0]]",
    ],
    constraints: ["1 <= m, n <= 50", "1 <= generations <= 1000"],
    functionName: "gameOfLifeToroidal",
    starterCode: `function gameOfLifeToroidal(board, gen) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[0, 1, 0], [0, 0, 1], [1, 1, 1]], 1],
        expected: [[1, 0, 1], [0, 1, 1], [0, 1, 0]],
        label: "glider on torus step 1",
      },
      {
        input: [[[1, 1], [1, 1]], 10],
        expected: [[1, 1], [1, 1]],
        label: "stable block on torus",
      },
      {
        input: [[[1, 0, 0], [0, 0, 0], [0, 0, 1]], 1],
        expected: [[0, 0, 0], [0, 0, 0], [0, 0, 0]],
        label: "corners on torus die",
      },
      {
        input: [[[0, 0, 0], [1, 1, 1], [0, 0, 0]], 2],
        expected: [[0, 0, 0], [1, 1, 1], [0, 0, 0]],
        label: "blinker period 2 on torus",
      },
    ],
  },
  {
    id: "matrix-shortest-path-obstacles",
    title: "Shortest Path with Obstacle Elimination",
    difficulty: "16-master",
    category: "Matrix",
    description:
      "Level 16-legendary. Given an m x n grid (0=empty, 1=obstacle) and k allowed obstacle eliminations, find the shortest path from [0,0] to [m-1,n-1]. You can move 4-directionally. Return path length or -1 if impossible.",
    examples: [
      "shortestPathObstacles([[0,0,0],[1,1,0],[0,0,0],[0,1,1],[0,0,0]], 1) => 6",
    ],
    constraints: ["1 <= m, n <= 40", "0 <= k <= m*n"],
    functionName: "shortestPathObstacles",
    starterCode: `function shortestPathObstacles(grid, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 0, 0], [1, 1, 0], [0, 0, 0], [0, 1, 1], [0, 0, 0]], 1], expected: 6, label: "5x3 k=1" },
      { input: [[[0, 1, 1], [1, 1, 1], [1, 1, 0]], 2], expected: 4, label: "3x3 k=2" },
      { input: [[[0]], 0], expected: 0, label: "1x1" },
      { input: [[[0, 1], [1, 0]], 0], expected: -1, label: "blocked no eliminations" },
      { input: [[[0, 1], [1, 0]], 1], expected: 2, label: "blocked k=1" },
    ],
  },

  // ── Final batch to ensure 80+ ──
  {
    id: "matrix-zigzag-traverse",
    title: "Zigzag (Snake) Traversal",
    difficulty: "6-intermediate-low",
    category: "Matrix",
    description:
      "Level 6-intermediate+. Given an m x n matrix, return all elements in zigzag order: left to right for even rows, right to left for odd rows.",
    examples: [
      "zigzagTraverse([[1,2,3],[4,5,6],[7,8,9]]) => [1,2,3,6,5,4,7,8,9]",
    ],
    constraints: ["1 <= m, n <= 100"],
    functionName: "zigzagTraverse",
    starterCode: `function zigzagTraverse(matrix) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 2, 3], [4, 5, 6], [7, 8, 9]]], expected: [1, 2, 3, 6, 5, 4, 7, 8, 9], label: "3x3 zigzag" },
      { input: [[[1, 2], [3, 4]]], expected: [1, 2, 4, 3], label: "2x2 zigzag" },
      { input: [[[1]]], expected: [1], label: "1x1" },
      { input: [[[1, 2, 3, 4]]], expected: [1, 2, 3, 4], label: "1x4" },
    ],
  },
  {
    id: "matrix-saddle-points",
    title: "Saddle Points",
    difficulty: "8-intermediate-high",
    category: "Matrix",
    description:
      "Level 8-skilled. A saddle point is an element that is the maximum in its row and the minimum in its column. Given an m x n matrix, return all saddle points as [row, col] pairs sorted by row then column.",
    examples: [
      "saddlePoints([[9,8,7],[5,3,2],[6,6,7]]) => [[0,2]]",
    ],
    constraints: ["1 <= m, n <= 100"],
    functionName: "saddlePoints",
    starterCode: `function saddlePoints(matrix) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[9, 8, 7], [5, 3, 2], [6, 6, 7]]], expected: [[0, 2]], label: "one saddle point" },
      { input: [[[1, 2], [3, 4]]], expected: [[0, 1]], label: "2x2" },
      { input: [[[1]]], expected: [[0, 0]], label: "1x1 always saddle" },
      { input: [[[5, 5], [5, 5]]], expected: [[0, 0], [0, 1], [1, 0], [1, 1]], label: "all equal = all saddle" },
    ],
  },
  {
    id: "matrix-magic-square-check",
    title: "Magic Square Check",
    difficulty: "7-intermediate",
    category: "Matrix",
    description:
      "Level 7-proficient. A magic square is an n x n grid where the sums of each row, column, and both diagonals are all equal. Given a matrix, return true if it is a magic square.",
    examples: [
      "isMagicSquare([[2,7,6],[9,5,1],[4,3,8]]) => true",
    ],
    constraints: ["1 <= n <= 100"],
    functionName: "isMagicSquare",
    starterCode: `function isMagicSquare(matrix) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[2, 7, 6], [9, 5, 1], [4, 3, 8]]], expected: true, label: "3x3 magic square" },
      { input: [[[1, 2], [3, 4]]], expected: false, label: "2x2 not magic" },
      { input: [[[1]]], expected: true, label: "1x1 trivially magic" },
      { input: [[[16, 3, 2, 13], [5, 10, 11, 8], [9, 6, 7, 12], [4, 15, 14, 1]]], expected: true, label: "4x4 magic square" },
    ],
  },
  {
    id: "matrix-sudoku-validator",
    title: "Valid Sudoku",
    difficulty: "9-advanced-low",
    category: "Matrix",
    description:
      "Level 9-advanced. Determine if a 9x9 Sudoku board is valid. Only the filled cells need to be validated: each row, column, and 3x3 sub-box must contain the digits 1-9 without repetition. '.' represents empty cells.",
    examples: [
      "isValidSudoku(board) => true",
    ],
    constraints: ["board.length == 9", "board[i].length == 9", "board[i][j] is a digit or '.'"],
    functionName: "isValidSudoku",
    starterCode: `function isValidSudoku(board) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[["5", "3", ".", ".", "7", ".", ".", ".", "."], ["6", ".", ".", "1", "9", "5", ".", ".", "."], [".", "9", "8", ".", ".", ".", ".", "6", "."], ["8", ".", ".", ".", "6", ".", ".", ".", "3"], ["4", ".", ".", "8", ".", "3", ".", ".", "1"], ["7", ".", ".", ".", "2", ".", ".", ".", "6"], [".", "6", ".", ".", ".", ".", "2", "8", "."], [".", ".", ".", "4", "1", "9", ".", ".", "5"], [".", ".", ".", ".", "8", ".", ".", "7", "9"]]],
        expected: true,
        label: "valid sudoku",
      },
      {
        input: [[["8", "3", ".", ".", "7", ".", ".", ".", "."], ["6", ".", ".", "1", "9", "5", ".", ".", "."], [".", "9", "8", ".", ".", ".", ".", "6", "."], ["8", ".", ".", ".", "6", ".", ".", ".", "3"], ["4", ".", ".", "8", ".", "3", ".", ".", "1"], ["7", ".", ".", ".", "2", ".", ".", ".", "6"], [".", "6", ".", ".", ".", ".", "2", "8", "."], [".", ".", ".", "4", "1", "9", ".", ".", "5"], [".", ".", ".", ".", "8", ".", ".", "7", "9"]]],
        expected: false,
        label: "invalid sudoku (duplicate 8 in col)",
      },
      {
        input: [[[".", ".", ".", ".", ".", ".", ".", ".", "."], [".", ".", ".", ".", ".", ".", ".", ".", "."], [".", ".", ".", ".", ".", ".", ".", ".", "."], [".", ".", ".", ".", ".", ".", ".", ".", "."], [".", ".", ".", ".", ".", ".", ".", ".", "."], [".", ".", ".", ".", ".", ".", ".", ".", "."], [".", ".", ".", ".", ".", ".", ".", ".", "."], [".", ".", ".", ".", ".", ".", ".", ".", "."], [".", ".", ".", ".", ".", ".", ".", ".", "."]]],
        expected: true,
        label: "empty board is valid",
      },
      {
        input: [[["1", ".", ".", ".", ".", ".", ".", ".", "1"], [".", ".", ".", ".", ".", ".", ".", ".", "."], [".", ".", ".", ".", ".", ".", ".", ".", "."], [".", ".", ".", ".", ".", ".", ".", ".", "."], [".", ".", ".", ".", ".", ".", ".", ".", "."], [".", ".", ".", ".", ".", ".", ".", ".", "."], [".", ".", ".", ".", ".", ".", ".", ".", "."], [".", ".", ".", ".", ".", ".", ".", ".", "."], [".", ".", ".", ".", ".", ".", ".", ".", "."]]],
        expected: false,
        label: "duplicate in row",
      },
    ],
  },
  {
    id: "matrix-path-with-max-gold",
    title: "Path with Maximum Gold",
    difficulty: "12-expert-low",
    category: "Matrix",
    description:
      "Level 12-expert+. Given an m x n grid with gold values (0 means no gold), find the maximum gold you can collect. Start from any cell with gold, move to adjacent cells (4-directional) that have gold. Each cell can be visited only once per path.",
    examples: [
      "getMaxGold([[0,6,0],[5,8,7],[0,9,0]]) => 24",
    ],
    constraints: ["1 <= m, n <= 15", "0 <= grid[i][j] <= 100"],
    functionName: "getMaxGold",
    starterCode: `function getMaxGold(grid) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 6, 0], [5, 8, 7], [0, 9, 0]]], expected: 24, label: "3x3 max path" },
      { input: [[[1, 0, 7], [2, 0, 6], [3, 4, 5], [0, 3, 0], [9, 0, 20]]], expected: 28, label: "5x3 grid" },
      { input: [[[0]]], expected: 0, label: "no gold" },
      { input: [[[5]]], expected: 5, label: "single cell gold" },
    ],
  },
  {
    id: "matrix-candies-crush",
    title: "Candy Crush Simulation",
    difficulty: "15-master-low",
    category: "Matrix",
    description:
      "Level 15-grandmaster. Given an m x n board with candy types (positive integers), repeatedly: 1) Mark all horizontal or vertical groups of 3+ same candies, 2) Crush (set to 0) all marked, 3) Drop remaining candies down (gravity). Repeat until stable. Return the final board.",
    examples: [
      "candyCrush([[1,3,5,5,2],[3,4,3,3,1],[3,2,4,5,2],[2,4,4,5,5],[1,4,4,1,1]]) => (stable board)",
    ],
    constraints: ["1 <= m, n <= 50"],
    functionName: "candyCrush",
    starterCode: `function candyCrush(board) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[110, 5, 112, 113, 114], [210, 211, 5, 213, 214], [310, 311, 3, 313, 314], [410, 411, 412, 5, 414], [5, 1, 512, 3, 3], [610, 4, 1, 613, 614], [710, 1, 2, 713, 714], [810, 1, 2, 1, 1], [1, 1, 2, 2, 2], [4, 1, 4, 4, 1014]]],
        expected: [[0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [110, 0, 0, 0, 114], [210, 0, 0, 0, 214], [310, 0, 0, 113, 314], [410, 0, 0, 213, 414], [610, 211, 112, 313, 614], [710, 311, 412, 613, 714], [810, 411, 512, 713, 1014]],
        label: "full crush simulation",
      },
      { input: [[[1, 2], [3, 4]]], expected: [[1, 2], [3, 4]], label: "no crushable" },
      { input: [[[1, 1, 1]]], expected: [[0, 0, 0]], label: "single row crush" },
      { input: [[[1], [1], [1]]], expected: [[0], [0], [0]], label: "single column crush" },
    ],
  },

  // ── Additional challenges to hit 80+ ──
  {
    id: "matrix-valid-path",
    title: "Check Valid Path in Grid",
    difficulty: "13-expert",
    category: "Matrix",
    description:
      "Level 13-master. Given an m x n grid where each cell has a street type (1-6), determine if there is a valid path from [0,0] to [m-1,n-1]. Street types define which directions are connected: 1=left-right, 2=up-down, 3=left-down, 4=right-down, 5=left-up, 6=right-up.",
    examples: [
      "hasValidPath([[2,4,3],[6,5,2]]) => true",
    ],
    constraints: ["1 <= m, n <= 300", "1 <= grid[i][j] <= 6"],
    functionName: "hasValidPath",
    starterCode: `function hasValidPath(grid) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[2, 4, 3], [6, 5, 2]]], expected: true, label: "2x3 valid path" },
      { input: [[[1, 2, 1], [1, 2, 1]]], expected: false, label: "2x3 no path" },
      { input: [[[1, 1, 2]]], expected: false, label: "incompatible" },
      { input: [[[1, 1, 1, 1, 1, 1, 3]]], expected: true, label: "horizontal path" },
    ],
  },
  {
    id: "matrix-treasure-island",
    title: "Treasure Island (Shortest Path BFS)",
    difficulty: "10-advanced",
    category: "Matrix",
    description:
      "Level 10-advanced+. Given a grid where 'O' is open land, 'D' is obstacle, 'X' is treasure, find the shortest path from [0,0] to the treasure. You can move 4-directionally on 'O' cells. Return the number of steps, or -1 if unreachable.",
    examples: [
      "treasureIsland([['O','O','O','O'],['D','O','D','O'],['O','O','O','O'],['X','D','D','O']]) => 5",
    ],
    constraints: ["1 <= m, n <= 100"],
    functionName: "treasureIsland",
    starterCode: `function treasureIsland(grid) {\n  // Your code here\n}`,
    testCases: [
      { input: [[["O", "O", "O", "O"], ["D", "O", "D", "O"], ["O", "O", "O", "O"], ["X", "D", "D", "O"]]], expected: 5, label: "4x4 treasure" },
      { input: [[["O", "X"]]], expected: 1, label: "immediate neighbor" },
      { input: [[["X"]]], expected: 0, label: "start is treasure" },
      { input: [[["O", "D"], ["D", "X"]]], expected: -1, label: "blocked" },
    ],
  },
  {
    id: "matrix-battleships",
    title: "Battleships in a Board",
    difficulty: "8-intermediate-high",
    category: "Matrix",
    description:
      "Level 8-skilled. Given an m x n board where 'X' represents a battleship part and '.' represents empty, count the number of battleships. Battleships can only be placed horizontally or vertically, and are separated by at least one '.' cell. Count in O(1) extra space.",
    examples: [
      "countBattleships([['X','.','.','X'],['.','.','.','X'],['.','.','.','X']]) => 2",
    ],
    constraints: ["1 <= m, n <= 200"],
    functionName: "countBattleships",
    starterCode: `function countBattleships(board) {\n  // Your code here\n}`,
    testCases: [
      { input: [[["X", ".", ".", "X"], [".", ".", ".", "X"], [".", ".", ".", "X"]]], expected: 2, label: "2 battleships" },
      { input: [[["."]]], expected: 0, label: "empty board" },
      { input: [[["X"]]], expected: 1, label: "single cell ship" },
      { input: [[["X", "X", "X"], [".", ".", "."], ["X", ".", "X"]]], expected: 3, label: "3 battleships" },
    ],
  },
  {
    id: "matrix-land-and-water",
    title: "Making A Large Island",
    difficulty: "14-expert-high",
    category: "Matrix",
    description:
      "Level 14-master+. Given an n x n binary grid, you may change at most one 0 to 1. Return the size of the largest island. An island is a group of 1s connected 4-directionally.",
    examples: [
      "largestIsland([[1,0],[0,1]]) => 3",
    ],
    constraints: ["1 <= n <= 500"],
    functionName: "largestIsland",
    starterCode: `function largestIsland(grid) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 0], [0, 1]]], expected: 3, label: "connect diagonal islands" },
      { input: [[[1, 1], [1, 0]]], expected: 4, label: "fill last cell" },
      { input: [[[1, 1], [1, 1]]], expected: 4, label: "already full" },
      { input: [[[0, 0], [0, 0]]], expected: 1, label: "flip one cell" },
    ],
  },
];
