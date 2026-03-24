import type { Challenge } from "./challenges";

export const graphChallenges: Challenge[] = [
  // ── LEVEL 1-BEGINNER ──────────────────────────────────
  {
    id: "number-of-islands",
    title: "Number of Islands",
    difficulty: "easy",
    category: "Graphs",
    description:
      "Level 1-beginner. Given an m x n 2D grid of '1's (land) and '0's (water), return the number of islands. An island is surrounded by water and is formed by connecting adjacent lands horizontally or vertically.",
    examples: [
      'numIslands([["1","1","0","0"],["1","1","0","0"],["0","0","1","0"],["0","0","0","1"]]) => 3',
      'numIslands([["1","1","1"],["0","1","0"],["1","1","1"]]) => 1',
    ],
    constraints: [
      "1 <= m, n <= 300",
      "grid[i][j] is '0' or '1'",
    ],
    functionName: "numIslands",
    starterCode: `function numIslands(grid) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[["1","1","0","0"],["1","1","0","0"],["0","0","1","0"],["0","0","0","1"]]],
        expected: 3,
        label: "3 islands",
      },
      {
        input: [[["1","1","1"],["0","1","0"],["1","1","1"]]],
        expected: 1,
        label: "1 connected island",
      },
      {
        input: [[["0","0"],["0","0"]]],
        expected: 0,
        label: "no islands",
      },
      {
        input: [[["1"]]],
        expected: 1,
        label: "single cell island",
      },
    ],
  },
  {
    id: "flood-fill",
    title: "Flood Fill",
    difficulty: "easy",
    category: "Graphs",
    description:
      "Level 2-beginner. Given an image represented by an m x n grid of integers, a starting pixel (sr, sc), and a new color, perform a flood fill. Starting from the pixel at (sr, sc), change the color of every pixel connected 4-directionally that has the same original color. Return the modified image.",
    examples: [
      "floodFill([[1,1,1],[1,1,0],[1,0,1]], 1, 1, 2) => [[2,2,2],[2,2,0],[2,0,1]]",
    ],
    constraints: [
      "1 <= m, n <= 50",
      "0 <= image[i][j], color < 2^16",
    ],
    functionName: "floodFill",
    starterCode: `function floodFill(image, sr, sc, color) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[1,1,1],[1,1,0],[1,0,1]], 1, 1, 2],
        expected: [[2,2,2],[2,2,0],[2,0,1]],
        label: "basic flood fill",
      },
      {
        input: [[[0,0,0],[0,0,0]], 0, 0, 0],
        expected: [[0,0,0],[0,0,0]],
        label: "same color no change",
      },
      {
        input: [[[0,0,0],[0,1,1]], 1, 1, 1],
        expected: [[0,0,0],[0,1,1]],
        label: "already target color",
      },
      {
        input: [[[1,2],[3,4]], 0, 0, 5],
        expected: [[5,2],[3,4]],
        label: "isolated pixel",
      },
    ],
  },
  {
    id: "surrounded-regions",
    title: "Surrounded Regions",
    difficulty: "easy",
    category: "Graphs",
    description:
      "Level 3-beginner. Given an m x n board containing 'X' and 'O', capture all regions that are completely surrounded by 'X'. A region is captured by flipping all 'O's into 'X's. 'O's on the border or connected to a border 'O' should not be flipped.",
    examples: [
      'solve([["X","X","X","X"],["X","O","O","X"],["X","X","O","X"],["X","O","X","X"]]) => [["X","X","X","X"],["X","X","X","X"],["X","X","X","X"],["X","O","X","X"]]',
    ],
    constraints: [
      "1 <= m, n <= 200",
      "board[i][j] is 'X' or 'O'",
    ],
    functionName: "solve",
    starterCode: `function solve(board) {\n  // Your code here - return the modified board\n}`,
    testCases: [
      {
        input: [[["X","X","X","X"],["X","O","O","X"],["X","X","O","X"],["X","O","X","X"]]],
        expected: [["X","X","X","X"],["X","X","X","X"],["X","X","X","X"],["X","O","X","X"]],
        label: "capture surrounded O's",
      },
      {
        input: [[["X"]]],
        expected: [["X"]],
        label: "single X",
      },
      {
        input: [[["O","O"],["O","O"]]],
        expected: [["O","O"],["O","O"]],
        label: "all border O's stay",
      },
      {
        input: [[["X","O","X"],["O","X","O"],["X","O","X"]]],
        expected: [["X","O","X"],["O","X","O"],["X","O","X"]],
        label: "all O's on border",
      },
    ],
  },
  {
    id: "max-area-island",
    title: "Max Area of Island",
    difficulty: "easy",
    category: "Graphs",
    description:
      "Level 4-beginner. Given a binary grid where 1 represents land and 0 represents water, return the area of the largest island. An island is a group of 1's connected 4-directionally. If there is no island, return 0.",
    examples: [
      "maxAreaOfIsland([[0,0,1,0],[0,1,1,0],[0,0,0,0]]) => 3",
      "maxAreaOfIsland([[0,0,0],[0,0,0]]) => 0",
    ],
    constraints: [
      "1 <= m, n <= 50",
      "grid[i][j] is 0 or 1",
    ],
    functionName: "maxAreaOfIsland",
    starterCode: `function maxAreaOfIsland(grid) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[0,0,1,0],[0,1,1,0],[0,0,0,0]]],
        expected: 3,
        label: "island of area 3",
      },
      {
        input: [[[0,0,0],[0,0,0]]],
        expected: 0,
        label: "no island",
      },
      {
        input: [[[1,1],[1,1]]],
        expected: 4,
        label: "full grid island",
      },
      {
        input: [[[1,0],[0,1]]],
        expected: 1,
        label: "diagonal not connected",
      },
      {
        input: [[[1,1,0,0,0],[1,1,0,0,0],[0,0,0,1,1],[0,0,0,1,1]]],
        expected: 4,
        label: "two equal islands",
      },
    ],
  },

  // ── LEVEL 5-8 ──────────────────────────────────────────
  {
    id: "clone-graph",
    title: "Clone Graph",
    difficulty: "medium",
    category: "Graphs",
    description:
      "Level 5. Given an adjacency list representation of an undirected graph, return a deep copy. The graph is given as an adjacency list where graph[i] is an array of neighbors of node i (0-indexed). Return the cloned adjacency list.",
    examples: [
      "cloneGraph([[1,2],[0,2],[0,1]]) => [[1,2],[0,2],[0,1]]",
      "cloneGraph([[]]) => [[]]",
    ],
    constraints: [
      "0 <= number of nodes <= 100",
      "No duplicate edges, no self-loops",
    ],
    functionName: "cloneGraph",
    starterCode: `function cloneGraph(adjList) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[1,2],[0,2],[0,1]]],
        expected: [[1,2],[0,2],[0,1]],
        label: "triangle graph",
      },
      {
        input: [[[]]],
        expected: [[]],
        label: "single node no edges",
      },
      {
        input: [[]],
        expected: [],
        label: "empty graph",
      },
      {
        input: [[[1],[0]]],
        expected: [[1],[0]],
        label: "two connected nodes",
      },
    ],
  },
  {
    id: "course-schedule",
    title: "Course Schedule",
    difficulty: "medium",
    category: "Graphs",
    description:
      "Level 6. There are numCourses courses labeled from 0 to numCourses-1. You are given an array of prerequisites where prerequisites[i] = [a, b] means you must take course b before course a. Return true if you can finish all courses (i.e., no cycle exists).",
    examples: [
      "canFinish(2, [[1,0]]) => true",
      "canFinish(2, [[1,0],[0,1]]) => false",
    ],
    constraints: [
      "1 <= numCourses <= 2000",
      "0 <= prerequisites.length <= 5000",
    ],
    functionName: "canFinish",
    starterCode: `function canFinish(numCourses, prerequisites) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [2, [[1,0]]],
        expected: true,
        label: "simple prerequisite",
      },
      {
        input: [2, [[1,0],[0,1]]],
        expected: false,
        label: "cycle of 2",
      },
      {
        input: [3, [[1,0],[2,1]]],
        expected: true,
        label: "chain of 3",
      },
      {
        input: [1, []],
        expected: true,
        label: "single course no prereqs",
      },
      {
        input: [4, [[1,0],[2,1],[3,2],[1,3]]],
        expected: false,
        label: "larger cycle",
      },
    ],
  },
  {
    id: "course-schedule-ii",
    title: "Course Schedule II (Topological Sort)",
    difficulty: "medium",
    category: "Graphs",
    description:
      "Level 7. Given numCourses and prerequisites, return a valid ordering of courses (topological sort). If impossible, return an empty array. If multiple valid orderings exist, return any one.",
    examples: [
      "findOrder(4, [[1,0],[2,0],[3,1],[3,2]]) => [0,1,2,3] or [0,2,1,3]",
      "findOrder(2, [[1,0],[0,1]]) => []",
    ],
    constraints: [
      "1 <= numCourses <= 2000",
      "0 <= prerequisites.length <= 5000",
    ],
    functionName: "findOrder",
    starterCode: `function findOrder(numCourses, prerequisites) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [2, [[1,0]]],
        expected: [0,1],
        label: "simple order",
      },
      {
        input: [2, [[1,0],[0,1]]],
        expected: [],
        label: "cycle returns empty",
      },
      {
        input: [1, []],
        expected: [0],
        label: "single course",
      },
      {
        input: [3, [[1,0],[2,1]]],
        expected: [0,1,2],
        label: "chain of 3",
      },
    ],
  },
  {
    id: "network-delay-time",
    title: "Network Delay Time (Dijkstra)",
    difficulty: "medium",
    category: "Graphs",
    description:
      "Level 8. You are given a network of n nodes (1-indexed) and times, a list of directed edges [u, v, w] where w is the travel time. A signal is sent from node k. Return the minimum time for all nodes to receive the signal. If not all nodes can be reached, return -1.",
    examples: [
      "networkDelayTime([[2,1,1],[2,3,1],[3,4,1]], 4, 2) => 2",
      "networkDelayTime([[1,2,1]], 2, 2) => -1",
    ],
    constraints: [
      "1 <= n <= 100",
      "1 <= times.length <= 6000",
      "1 <= u, v <= n",
      "0 <= w <= 100",
    ],
    functionName: "networkDelayTime",
    starterCode: `function networkDelayTime(times, n, k) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[2,1,1],[2,3,1],[3,4,1]], 4, 2],
        expected: 2,
        label: "basic delay",
      },
      {
        input: [[[1,2,1]], 2, 2],
        expected: -1,
        label: "unreachable node",
      },
      {
        input: [[[1,2,1]], 2, 1],
        expected: 1,
        label: "single edge",
      },
      {
        input: [[[1,2,1],[2,3,2],[1,3,4]], 3, 1],
        expected: 3,
        label: "shorter path via relay",
      },
    ],
  },
  {
    id: "cheapest-flights",
    title: "Cheapest Flights Within K Stops",
    difficulty: "medium",
    category: "Graphs",
    description:
      "Level 8. There are n cities (0-indexed). Given flights [from, to, price] and integers src, dst, k, find the cheapest price from src to dst with at most k stops. Return -1 if no such route exists.",
    examples: [
      "findCheapestPrice(4, [[0,1,100],[1,2,100],[2,0,100],[1,3,600],[2,3,200]], 0, 3, 1) => 700",
    ],
    constraints: [
      "1 <= n <= 100",
      "0 <= flights.length <= n*(n-1)/2",
      "0 <= k < n",
    ],
    functionName: "findCheapestPrice",
    starterCode: `function findCheapestPrice(n, flights, src, dst, k) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [4, [[0,1,100],[1,2,100],[2,0,100],[1,3,600],[2,3,200]], 0, 3, 1],
        expected: 700,
        label: "1 stop limit",
      },
      {
        input: [3, [[0,1,100],[1,2,100],[0,2,500]], 0, 2, 1],
        expected: 200,
        label: "cheaper via stop",
      },
      {
        input: [3, [[0,1,100],[1,2,100],[0,2,500]], 0, 2, 0],
        expected: 500,
        label: "direct flight only",
      },
      {
        input: [3, [[0,1,100]], 0, 2, 1],
        expected: -1,
        label: "no route",
      },
    ],
  },
  {
    id: "bipartite-check",
    title: "Is Graph Bipartite?",
    difficulty: "medium",
    category: "Graphs",
    description:
      "Level 8. Given an undirected graph represented as an adjacency list where graph[i] lists the neighbors of node i, determine if the graph is bipartite. A graph is bipartite if nodes can be colored with two colors such that no two adjacent nodes share the same color.",
    examples: [
      "isBipartite([[1,3],[0,2],[1,3],[0,2]]) => true",
      "isBipartite([[1,2,3],[0,2],[0,1,3],[0,2]]) => false",
    ],
    constraints: [
      "1 <= graph.length <= 100",
      "No self-loops, no parallel edges",
    ],
    functionName: "isBipartite",
    starterCode: `function isBipartite(graph) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[1,3],[0,2],[1,3],[0,2]]],
        expected: true,
        label: "bipartite square",
      },
      {
        input: [[[1,2,3],[0,2],[0,1,3],[0,2]]],
        expected: false,
        label: "odd cycle",
      },
      {
        input: [[[]]],
        expected: true,
        label: "single node",
      },
      {
        input: [[[1],[0]]],
        expected: true,
        label: "two connected nodes",
      },
      {
        input: [[[1,2],[0],[0]]],
        expected: true,
        label: "star graph",
      },
    ],
  },

  // ── LEVEL 9-12 ──────────────────────────────────────────
  {
    id: "word-ladder",
    title: "Word Ladder",
    difficulty: "medium",
    category: "Graphs",
    description:
      'Level 9. Given two words (beginWord and endWord) and a dictionary wordList, return the length of the shortest transformation sequence from beginWord to endWord such that only one letter can be changed at a time and each transformed word must exist in the word list. Return 0 if no such transformation is possible. beginWord does not need to be in wordList.',
    examples: [
      'ladderLength("hit", "cog", ["hot","dot","dog","lot","log","cog"]) => 5',
      'ladderLength("hit", "cog", ["hot","dot","dog","lot","log"]) => 0',
    ],
    constraints: [
      "1 <= beginWord.length <= 10",
      "All words have the same length",
      "All words contain only lowercase letters",
    ],
    functionName: "ladderLength",
    starterCode: `function ladderLength(beginWord, endWord, wordList) {\n  // Your code here\n}`,
    testCases: [
      {
        input: ["hit", "cog", ["hot","dot","dog","lot","log","cog"]],
        expected: 5,
        label: "hit -> cog",
      },
      {
        input: ["hit", "cog", ["hot","dot","dog","lot","log"]],
        expected: 0,
        label: "no path to cog",
      },
      {
        input: ["a", "c", ["a","b","c"]],
        expected: 2,
        label: "single char words",
      },
      {
        input: ["hot", "dog", ["hot","dog","dot"]],
        expected: 3,
        label: "hot -> dot -> dog",
      },
    ],
  },
  {
    id: "min-spanning-tree",
    title: "Minimum Spanning Tree (Kruskal)",
    difficulty: "medium",
    category: "Graphs",
    description:
      "Level 10. Given n nodes (0-indexed) and an array of edges [u, v, weight], return the total weight of the minimum spanning tree. If the graph is not connected, return -1.",
    examples: [
      "minSpanningTree(4, [[0,1,1],[0,2,4],[1,2,2],[2,3,3]]) => 6",
    ],
    constraints: [
      "1 <= n <= 1000",
      "0 <= edges.length <= n*(n-1)/2",
    ],
    functionName: "minSpanningTree",
    starterCode: `function minSpanningTree(n, edges) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [4, [[0,1,1],[0,2,4],[1,2,2],[2,3,3]]],
        expected: 6,
        label: "basic MST",
      },
      {
        input: [3, [[0,1,1],[1,2,2],[0,2,3]]],
        expected: 3,
        label: "triangle pick cheapest",
      },
      {
        input: [2, []],
        expected: -1,
        label: "disconnected",
      },
      {
        input: [1, []],
        expected: 0,
        label: "single node",
      },
      {
        input: [4, [[0,1,10],[0,2,6],[0,3,5],[1,3,15],[2,3,4]]],
        expected: 19,
        label: "4 node MST",
      },
    ],
  },
  {
    id: "union-find-basic",
    title: "Union Find - Connected Components",
    difficulty: "medium",
    category: "Graphs",
    description:
      "Level 10. Given n nodes (0-indexed) and an array of edges [u, v], return the number of connected components using Union-Find (Disjoint Set Union).",
    examples: [
      "countComponents(5, [[0,1],[1,2],[3,4]]) => 2",
      "countComponents(5, [[0,1],[1,2],[2,3],[3,4]]) => 1",
    ],
    constraints: [
      "1 <= n <= 2000",
      "0 <= edges.length <= 5000",
    ],
    functionName: "countComponents",
    starterCode: `function countComponents(n, edges) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [5, [[0,1],[1,2],[3,4]]],
        expected: 2,
        label: "2 components",
      },
      {
        input: [5, [[0,1],[1,2],[2,3],[3,4]]],
        expected: 1,
        label: "all connected",
      },
      {
        input: [3, []],
        expected: 3,
        label: "no edges 3 components",
      },
      {
        input: [1, []],
        expected: 1,
        label: "single node",
      },
    ],
  },
  {
    id: "redundant-connection",
    title: "Redundant Connection",
    difficulty: "medium",
    category: "Graphs",
    description:
      "Level 11. Given a graph that started as a tree with n nodes (1-indexed), one additional edge was added. Return the edge that can be removed to make the graph a tree again. If there are multiple answers, return the one that occurs last in the input.",
    examples: [
      "findRedundantConnection([[1,2],[1,3],[2,3]]) => [2,3]",
    ],
    constraints: [
      "3 <= n <= 1000",
      "edges.length == n",
      "1 <= u, v <= n",
    ],
    functionName: "findRedundantConnection",
    starterCode: `function findRedundantConnection(edges) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[1,2],[1,3],[2,3]]],
        expected: [2,3],
        label: "triangle",
      },
      {
        input: [[[1,2],[2,3],[3,4],[1,4],[1,5]]],
        expected: [1,4],
        label: "cycle of 4",
      },
      {
        input: [[[1,2],[1,3],[1,4],[3,4]]],
        expected: [3,4],
        label: "last duplicate edge",
      },
      {
        input: [[[3,4],[1,2],[2,3],[1,4]]],
        expected: [1,4],
        label: "last edge creates cycle",
      },
    ],
  },
  {
    id: "accounts-merge",
    title: "Accounts Merge",
    difficulty: "medium",
    category: "Graphs",
    description:
      "Level 12. Given a list of accounts where each account is [name, ...emails], merge accounts belonging to the same person. Two accounts belong to the same person if they share at least one email. Return merged accounts with name first, then sorted emails.",
    examples: [
      'accountsMerge([["John","john@mail.com","john2@mail.com"],["John","john@mail.com","john3@mail.com"]]) => [["John","john2@mail.com","john3@mail.com","john@mail.com"]]',
    ],
    constraints: [
      "1 <= accounts.length <= 1000",
      "2 <= accounts[i].length <= 10",
    ],
    functionName: "accountsMerge",
    starterCode: `function accountsMerge(accounts) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[["John","j1@m.com","j2@m.com"],["John","j1@m.com","j3@m.com"]]],
        expected: [["John","j1@m.com","j2@m.com","j3@m.com"]],
        label: "merge two accounts",
      },
      {
        input: [[["Alice","a@m.com"],["Bob","b@m.com"]]],
        expected: [["Alice","a@m.com"],["Bob","b@m.com"]],
        label: "no merge needed",
      },
      {
        input: [[["John","j@m.com"],["John","j2@m.com"]]],
        expected: [["John","j2@m.com"],["John","j@m.com"]],
        label: "same name different emails",
      },
      {
        input: [[["A","a@m.com","b@m.com"],["A","b@m.com","c@m.com"],["A","c@m.com","d@m.com"]]],
        expected: [["A","a@m.com","b@m.com","c@m.com","d@m.com"]],
        label: "chain merge 3 accounts",
      },
    ],
  },
  {
    id: "evaluate-division",
    title: "Evaluate Division",
    difficulty: "medium",
    category: "Graphs",
    description:
      'Level 12. You are given equations like A/B = k and queries. For each query [C, D], return C/D if it can be determined, otherwise -1.0. Equations are given as [["a","b"]] with values [2.0] meaning a/b = 2.0. Queries are [["a","b"]] asking for a/b.',
    examples: [
      'calcEquation([["a","b"],["b","c"]], [2.0,3.0], [["a","c"],["b","a"]]) => [6.0, 0.5]',
    ],
    constraints: [
      "1 <= equations.length <= 20",
      "1 <= queries.length <= 20",
      "Variables are lowercase strings",
    ],
    functionName: "calcEquation",
    starterCode: `function calcEquation(equations, values, queries) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[["a","b"],["b","c"]], [2.0,3.0], [["a","c"],["b","a"],["a","e"],["a","a"]]],
        expected: [6.0, 0.5, -1.0, 1.0],
        label: "chain evaluation",
      },
      {
        input: [[["a","b"]], [0.5], [["a","b"],["b","a"]]],
        expected: [0.5, 2.0],
        label: "inverse",
      },
      {
        input: [[["a","b"],["c","d"]], [2.0,3.0], [["a","d"]]],
        expected: [-1.0],
        label: "disconnected",
      },
      {
        input: [[["x","y"]], [2.0], [["x","y"],["y","x"],["x","x"]]],
        expected: [2.0, 0.5, 1.0],
        label: "self and inverse",
      },
    ],
  },

  // ── LEVEL 13-16 ──────────────────────────────────────────
  {
    id: "alien-dictionary",
    title: "Alien Dictionary",
    difficulty: "hard",
    category: "Graphs",
    description:
      'Level 13. Given a sorted list of words in an alien language, derive the order of characters. Return a string of characters in the alien alphabet order. If the order is invalid, return "". If multiple valid orderings exist, return any.',
    examples: [
      'alienOrder(["wrt","wrf","er","ett","rftt"]) => "wertf"',
      'alienOrder(["z","x"]) => "zx"',
    ],
    constraints: [
      "1 <= words.length <= 100",
      "1 <= words[i].length <= 100",
      "All characters are lowercase letters",
    ],
    functionName: "alienOrder",
    starterCode: `function alienOrder(words) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [["wrt","wrf","er","ett","rftt"]],
        expected: "wertf",
        label: "standard alien order",
      },
      {
        input: [["z","x"]],
        expected: "zx",
        label: "two words",
      },
      {
        input: [["z","x","z"]],
        expected: "",
        label: "invalid cycle",
      },
      {
        input: [["abc","ab"]],
        expected: "",
        label: "invalid prefix",
      },
    ],
  },
  {
    id: "shortest-path-binary-matrix",
    title: "Shortest Path in Binary Matrix",
    difficulty: "hard",
    category: "Graphs",
    description:
      "Level 13. Given an n x n binary matrix grid, return the length of the shortest clear path from top-left to bottom-right. A clear path consists of cells with value 0 and moves in 8 directions. Return -1 if no such path exists. The path length includes both endpoints.",
    examples: [
      "shortestPathBinaryMatrix([[0,1],[1,0]]) => 2",
      "shortestPathBinaryMatrix([[0,0,0],[1,1,0],[1,1,0]]) => 4",
    ],
    constraints: [
      "1 <= n <= 100",
      "grid[i][j] is 0 or 1",
    ],
    functionName: "shortestPathBinaryMatrix",
    starterCode: `function shortestPathBinaryMatrix(grid) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[0,1],[1,0]]],
        expected: 2,
        label: "2x2 diagonal",
      },
      {
        input: [[[0,0,0],[1,1,0],[1,1,0]]],
        expected: 4,
        label: "3x3 path",
      },
      {
        input: [[[1,0],[0,0]]],
        expected: -1,
        label: "blocked start",
      },
      {
        input: [[[0]]],
        expected: 1,
        label: "single cell",
      },
      {
        input: [[[0,1,0],[1,1,0],[0,0,0]]],
        expected: -1,
        label: "no clear path",
      },
    ],
  },
  {
    id: "swim-in-rising-water",
    title: "Swim in Rising Water",
    difficulty: "hard",
    category: "Graphs",
    description:
      "Level 14. You are given an n x n grid where grid[i][j] is the elevation. At time t, water rises to level t everywhere. You can swim from a cell to an adjacent cell (4-directional) if both cells have elevation <= t. Return the minimum time to swim from top-left (0,0) to bottom-right (n-1,n-1).",
    examples: [
      "swimInWater([[0,2],[1,3]]) => 3",
    ],
    constraints: [
      "1 <= n <= 50",
      "grid[i][j] is a permutation of [0, ..., n*n-1]",
    ],
    functionName: "swimInWater",
    starterCode: `function swimInWater(grid) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[0,2],[1,3]]],
        expected: 3,
        label: "2x2 grid",
      },
      {
        input: [[[0,1,2,3,4],[24,23,22,21,5],[12,13,14,15,16],[11,17,18,19,20],[10,9,8,7,6]]],
        expected: 16,
        label: "5x5 grid",
      },
      {
        input: [[[0]]],
        expected: 0,
        label: "single cell",
      },
      {
        input: [[[3,2],[0,1]]],
        expected: 3,
        label: "2x2 must wait",
      },
    ],
  },
  {
    id: "critical-connections",
    title: "Critical Connections (Bridges)",
    difficulty: "hard",
    category: "Graphs",
    description:
      "Level 15. Given n servers (0-indexed) and connections between them, find all critical connections (bridges). A critical connection is one whose removal disconnects the graph. Return the list of critical connections sorted.",
    examples: [
      "criticalConnections(4, [[0,1],[1,2],[2,0],[1,3]]) => [[1,3]]",
    ],
    constraints: [
      "2 <= n <= 10000",
      "n-1 <= connections.length <= 10000",
    ],
    functionName: "criticalConnections",
    starterCode: `function criticalConnections(n, connections) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [4, [[0,1],[1,2],[2,0],[1,3]]],
        expected: [[1,3]],
        label: "one bridge",
      },
      {
        input: [2, [[0,1]]],
        expected: [[0,1]],
        label: "single edge is bridge",
      },
      {
        input: [3, [[0,1],[1,2],[2,0]]],
        expected: [],
        label: "cycle no bridges",
      },
      {
        input: [5, [[0,1],[1,2],[2,3],[3,4]]],
        expected: [[0,1],[1,2],[2,3],[3,4]],
        label: "all edges are bridges",
      },
    ],
  },
  {
    id: "strongly-connected-components",
    title: "Strongly Connected Components",
    difficulty: "hard",
    category: "Graphs",
    description:
      "Level 16. Given a directed graph with n nodes (0-indexed) and edges, find all strongly connected components (SCCs). Return an array of arrays, where each sub-array contains the nodes of one SCC, sorted. The outer array should also be sorted by the first element of each SCC.",
    examples: [
      "findSCCs(5, [[0,1],[1,2],[2,0],[1,3],[3,4]]) => [[0,1,2],[3],[4]]",
    ],
    constraints: [
      "1 <= n <= 10000",
      "0 <= edges.length <= 50000",
    ],
    functionName: "findSCCs",
    starterCode: `function findSCCs(n, edges) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [5, [[0,1],[1,2],[2,0],[1,3],[3,4]]],
        expected: [[0,1,2],[3],[4]],
        label: "one SCC with tail",
      },
      {
        input: [3, [[0,1],[1,2],[2,0]]],
        expected: [[0,1,2]],
        label: "all one SCC",
      },
      {
        input: [3, [[0,1],[1,2]]],
        expected: [[0],[1],[2]],
        label: "no cycles each node is SCC",
      },
      {
        input: [4, [[0,1],[1,0],[2,3],[3,2]]],
        expected: [[0,1],[2,3]],
        label: "two SCCs",
      },
    ],
  },

  // ── ADDITIONAL LEVELS 5-8 ──────────────────────────────
  {
    id: "pacific-atlantic",
    title: "Pacific Atlantic Water Flow",
    difficulty: "medium",
    category: "Graphs",
    description:
      "Level 5. Given an m x n matrix of heights, the Pacific ocean touches the left and top edges, the Atlantic ocean touches the right and bottom edges. Water flows to neighboring cells with equal or lower height. Return coordinates of cells from which water can flow to both oceans. Return sorted by row then column.",
    examples: [
      "pacificAtlantic([[1,2,2,3,5],[3,2,3,4,4],[2,4,5,3,1],[6,7,1,4,5],[5,1,1,2,4]]) => [[0,4],[1,3],[1,4],[2,2],[3,0],[3,1],[4,0]]",
    ],
    constraints: [
      "1 <= m, n <= 200",
      "0 <= heights[i][j] <= 100000",
    ],
    functionName: "pacificAtlantic",
    starterCode: `function pacificAtlantic(heights) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[1,2,2,3,5],[3,2,3,4,4],[2,4,5,3,1],[6,7,1,4,5],[5,1,1,2,4]]],
        expected: [[0,4],[1,3],[1,4],[2,2],[3,0],[3,1],[4,0]],
        label: "5x5 heights",
      },
      {
        input: [[[1]]],
        expected: [[0,0]],
        label: "single cell",
      },
      {
        input: [[[1,1],[1,1]]],
        expected: [[0,0],[0,1],[1,0],[1,1]],
        label: "flat grid",
      },
      {
        input: [[[10,10,10],[10,1,10],[10,10,10]]],
        expected: [[0,0],[0,1],[0,2],[1,0],[1,2],[2,0],[2,1],[2,2]],
        label: "basin in center",
      },
    ],
  },
  {
    id: "graph-valid-tree",
    title: "Graph Valid Tree",
    difficulty: "medium",
    category: "Graphs",
    description:
      "Level 6. Given n nodes (0-indexed) and an array of undirected edges, determine if these edges form a valid tree. A valid tree has n-1 edges, is connected, and has no cycles.",
    examples: [
      "validTree(5, [[0,1],[0,2],[0,3],[1,4]]) => true",
      "validTree(5, [[0,1],[1,2],[2,3],[1,3],[1,4]]) => false",
    ],
    constraints: [
      "1 <= n <= 2000",
      "0 <= edges.length <= 5000",
    ],
    functionName: "validTree",
    starterCode: `function validTree(n, edges) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [5, [[0,1],[0,2],[0,3],[1,4]]],
        expected: true,
        label: "valid tree",
      },
      {
        input: [5, [[0,1],[1,2],[2,3],[1,3],[1,4]]],
        expected: false,
        label: "has cycle",
      },
      {
        input: [1, []],
        expected: true,
        label: "single node",
      },
      {
        input: [4, [[0,1],[2,3]]],
        expected: false,
        label: "disconnected",
      },
    ],
  },
  {
    id: "all-paths-source-target",
    title: "All Paths From Source to Target",
    difficulty: "medium",
    category: "Graphs",
    description:
      "Level 5. Given a directed acyclic graph (DAG) of n nodes (0-indexed), find all possible paths from node 0 to node n-1. The graph is given as an adjacency list where graph[i] lists nodes reachable from i. Return all paths sorted.",
    examples: [
      "allPathsSourceTarget([[1,2],[3],[3],[]]) => [[0,1,3],[0,2,3]]",
    ],
    constraints: [
      "2 <= n <= 15",
      "The graph is a DAG",
    ],
    functionName: "allPathsSourceTarget",
    starterCode: `function allPathsSourceTarget(graph) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[1,2],[3],[3],[]]],
        expected: [[0,1,3],[0,2,3]],
        label: "two paths",
      },
      {
        input: [[[4,3,1],[3,2,4],[3],[4],[]]],
        expected: [[0,1,2,3,4],[0,1,3,4],[0,1,4],[0,3,4],[0,4]],
        label: "multiple paths",
      },
      {
        input: [[[1],[]]],
        expected: [[0,1]],
        label: "single path",
      },
      {
        input: [[[1,2],[2],[]]],
        expected: [[0,1,2],[0,2]],
        label: "diamond shape",
      },
    ],
  },
  {
    id: "rotting-oranges",
    title: "Rotting Oranges",
    difficulty: "medium",
    category: "Graphs",
    description:
      "Level 6. Given a grid where 0 = empty, 1 = fresh orange, 2 = rotten orange, every minute a rotten orange causes adjacent (4-directional) fresh oranges to rot. Return the minimum minutes until no fresh orange remains, or -1 if impossible.",
    examples: [
      "orangesRotting([[2,1,1],[1,1,0],[0,1,1]]) => 4",
      "orangesRotting([[2,1,1],[0,1,1],[1,0,1]]) => -1",
    ],
    constraints: [
      "1 <= m, n <= 10",
      "grid[i][j] is 0, 1, or 2",
    ],
    functionName: "orangesRotting",
    starterCode: `function orangesRotting(grid) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[2,1,1],[1,1,0],[0,1,1]]],
        expected: 4,
        label: "4 minutes",
      },
      {
        input: [[[2,1,1],[0,1,1],[1,0,1]]],
        expected: -1,
        label: "isolated fresh orange",
      },
      {
        input: [[[0,2]]],
        expected: 0,
        label: "no fresh oranges",
      },
      {
        input: [[[2,1],[1,1]]],
        expected: 2,
        label: "2x2 grid",
      },
    ],
  },
  {
    id: "keys-and-rooms",
    title: "Keys and Rooms",
    difficulty: "medium",
    category: "Graphs",
    description:
      "Level 5. There are n rooms (0-indexed). Room 0 is unlocked, all others are locked. Each room has a list of keys to other rooms. Return true if you can visit all rooms.",
    examples: [
      "canVisitAllRooms([[1],[2],[3],[]]) => true",
      "canVisitAllRooms([[1,3],[3,0,1],[2],[0]]) => false",
    ],
    constraints: [
      "2 <= n <= 1000",
      "0 <= rooms[i][j] < n",
    ],
    functionName: "canVisitAllRooms",
    starterCode: `function canVisitAllRooms(rooms) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[1],[2],[3],[]]],
        expected: true,
        label: "chain of keys",
      },
      {
        input: [[[1,3],[3,0,1],[2],[0]]],
        expected: false,
        label: "room 2 unreachable",
      },
      {
        input: [[[1,2,3],[],[],[]]],
        expected: true,
        label: "all keys in room 0",
      },
      {
        input: [[[],[]]],
        expected: false,
        label: "no keys at all",
      },
    ],
  },
  {
    id: "min-cost-connect-points",
    title: "Min Cost to Connect All Points",
    difficulty: "medium",
    category: "Graphs",
    description:
      "Level 10. Given an array of points where points[i] = [xi, yi], return the minimum cost to connect all points. The cost of connecting two points is the Manhattan distance |xi - xj| + |yi - yj|. This is equivalent to finding the MST.",
    examples: [
      "minCostConnectPoints([[0,0],[2,2],[3,10],[5,2],[7,0]]) => 20",
    ],
    constraints: [
      "1 <= points.length <= 1000",
      "-1000000 <= xi, yi <= 1000000",
    ],
    functionName: "minCostConnectPoints",
    starterCode: `function minCostConnectPoints(points) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[0,0],[2,2],[3,10],[5,2],[7,0]]],
        expected: 20,
        label: "5 points",
      },
      {
        input: [[[3,12],[-2,5],[-4,1]]],
        expected: 18,
        label: "3 points",
      },
      {
        input: [[[0,0]]],
        expected: 0,
        label: "single point",
      },
      {
        input: [[[0,0],[1,1],[1,0],[0,1]]],
        expected: 4,
        label: "square of points",
      },
    ],
  },
  {
    id: "graph-coloring-two-colors",
    title: "Possible Bipartition",
    difficulty: "medium",
    category: "Graphs",
    description:
      "Level 7. Given n people (1-indexed) and dislikes where dislikes[i] = [a, b] means a and b dislike each other, return true if we can split everyone into two groups such that no two people in the same group dislike each other.",
    examples: [
      "possibleBipartition(4, [[1,2],[1,3],[2,4]]) => true",
      "possibleBipartition(3, [[1,2],[1,3],[2,3]]) => false",
    ],
    constraints: [
      "1 <= n <= 2000",
      "0 <= dislikes.length <= 10000",
    ],
    functionName: "possibleBipartition",
    starterCode: `function possibleBipartition(n, dislikes) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [4, [[1,2],[1,3],[2,4]]],
        expected: true,
        label: "can partition",
      },
      {
        input: [3, [[1,2],[1,3],[2,3]]],
        expected: false,
        label: "triangle cannot partition",
      },
      {
        input: [5, [[1,2],[2,3],[3,4],[4,5],[1,5]]],
        expected: false,
        label: "odd cycle",
      },
      {
        input: [1, []],
        expected: true,
        label: "single person",
      },
    ],
  },
  {
    id: "reconstruct-itinerary",
    title: "Reconstruct Itinerary",
    difficulty: "medium",
    category: "Graphs",
    description:
      'Level 8. Given a list of airline tickets [from, to], reconstruct the itinerary starting from "JFK". Use all tickets exactly once. If multiple valid itineraries exist, return the one with the smallest lexical order.',
    examples: [
      'findItinerary([["MUC","LHR"],["JFK","MUC"],["SFO","SJC"],["LHR","SFO"]]) => ["JFK","MUC","LHR","SFO","SJC"]',
    ],
    constraints: [
      "1 <= tickets.length <= 300",
      "All airports are 3 letter uppercase codes",
    ],
    functionName: "findItinerary",
    starterCode: `function findItinerary(tickets) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[["MUC","LHR"],["JFK","MUC"],["SFO","SJC"],["LHR","SFO"]]],
        expected: ["JFK","MUC","LHR","SFO","SJC"],
        label: "basic itinerary",
      },
      {
        input: [[["JFK","SFO"],["JFK","ATL"],["SFO","ATL"],["ATL","JFK"],["ATL","SFO"]]],
        expected: ["JFK","ATL","JFK","SFO","ATL","SFO"],
        label: "lexical order",
      },
      {
        input: [[["JFK","A"],["A","JFK"]]],
        expected: ["JFK","A","JFK"],
        label: "round trip",
      },
      {
        input: [[["JFK","B"],["JFK","A"],["A","JFK"]]],
        expected: ["JFK","A","JFK","B"],
        label: "choose lex smaller first",
      },
    ],
  },

  // ── ADDITIONAL LEVELS 9-12 ──────────────────────────────
  {
    id: "shortest-path-alternating",
    title: "Shortest Path with Alternating Colors",
    difficulty: "medium",
    category: "Graphs",
    description:
      "Level 9. Given n nodes (0-indexed), red edges, and blue edges, find the shortest path from node 0 to each node using alternating colors. Return an array where answer[i] is the shortest path to node i, or -1 if unreachable.",
    examples: [
      "shortestAlternatingPaths(3, [[0,1],[1,2]], [[]) => [0,1,-1]",
    ],
    constraints: [
      "1 <= n <= 100",
      "0 <= red_edges.length, blue_edges.length <= 400",
    ],
    functionName: "shortestAlternatingPaths",
    starterCode: `function shortestAlternatingPaths(n, redEdges, blueEdges) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [3, [[0,1],[1,2]], []],
        expected: [0,1,-1],
        label: "red edges only",
      },
      {
        input: [3, [[0,1]], [[1,2]]],
        expected: [0,1,2],
        label: "alternating red blue",
      },
      {
        input: [3, [[0,1]], [[0,2]]],
        expected: [0,1,1],
        label: "both reachable in 1 step",
      },
      {
        input: [3, [[0,1],[0,2]], [[1,0]]],
        expected: [0,1,1],
        label: "multiple paths",
      },
    ],
  },
  {
    id: "min-height-trees",
    title: "Minimum Height Trees",
    difficulty: "medium",
    category: "Graphs",
    description:
      "Level 11. Given a tree with n nodes (0-indexed) and edges, find all nodes that when chosen as root minimize the tree height. Return their labels sorted. These are the centroids of the tree.",
    examples: [
      "findMinHeightTrees(4, [[1,0],[1,2],[1,3]]) => [1]",
      "findMinHeightTrees(6, [[3,0],[3,1],[3,2],[3,4],[5,4]]) => [3,4]",
    ],
    constraints: [
      "1 <= n <= 20000",
      "edges.length == n - 1",
    ],
    functionName: "findMinHeightTrees",
    starterCode: `function findMinHeightTrees(n, edges) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [4, [[1,0],[1,2],[1,3]]],
        expected: [1],
        label: "star graph center",
      },
      {
        input: [6, [[3,0],[3,1],[3,2],[3,4],[5,4]]],
        expected: [3,4],
        label: "two centroids",
      },
      {
        input: [1, []],
        expected: [0],
        label: "single node",
      },
      {
        input: [2, [[0,1]]],
        expected: [0,1],
        label: "two nodes",
      },
    ],
  },
  {
    id: "longest-path-dag",
    title: "Longest Path in DAG",
    difficulty: "medium",
    category: "Graphs",
    description:
      "Level 11. Given a directed acyclic graph with n nodes (0-indexed) and weighted edges [u, v, w], find the length of the longest path from any node to any other node. Return the maximum path weight.",
    examples: [
      "longestPathDAG(4, [[0,1,2],[0,2,3],[1,3,1],[2,3,4]]) => 7",
    ],
    constraints: [
      "1 <= n <= 1000",
      "0 <= edges.length <= 5000",
    ],
    functionName: "longestPathDAG",
    starterCode: `function longestPathDAG(n, edges) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [4, [[0,1,2],[0,2,3],[1,3,1],[2,3,4]]],
        expected: 7,
        label: "path 0->2->3 = 7",
      },
      {
        input: [2, [[0,1,5]]],
        expected: 5,
        label: "single edge",
      },
      {
        input: [1, []],
        expected: 0,
        label: "no edges",
      },
      {
        input: [3, [[0,1,1],[1,2,2],[0,2,4]]],
        expected: 4,
        label: "direct path longer",
      },
    ],
  },
  {
    id: "parallel-courses",
    title: "Parallel Courses",
    difficulty: "medium",
    category: "Graphs",
    description:
      "Level 9. Given n courses (1-indexed) and prerequisite relations, each semester you can take courses whose prerequisites are all completed. Return the minimum number of semesters to complete all courses, or -1 if impossible.",
    examples: [
      "minimumSemesters(3, [[1,3],[2,3]]) => 2",
    ],
    constraints: [
      "1 <= n <= 5000",
      "0 <= relations.length <= 5000",
    ],
    functionName: "minimumSemesters",
    starterCode: `function minimumSemesters(n, relations) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [3, [[1,3],[2,3]]],
        expected: 2,
        label: "two semesters",
      },
      {
        input: [3, [[1,2],[2,3],[3,1]]],
        expected: -1,
        label: "cycle impossible",
      },
      {
        input: [1, []],
        expected: 1,
        label: "single course",
      },
      {
        input: [4, [[1,2],[2,3],[3,4]]],
        expected: 4,
        label: "chain of 4",
      },
    ],
  },
  {
    id: "detect-cycle-directed",
    title: "Detect Cycle in Directed Graph",
    difficulty: "medium",
    category: "Graphs",
    description:
      "Level 10. Given n nodes (0-indexed) and directed edges, determine if the directed graph contains a cycle. Return true if a cycle exists.",
    examples: [
      "hasCycle(3, [[0,1],[1,2],[2,0]]) => true",
      "hasCycle(3, [[0,1],[1,2]]) => false",
    ],
    constraints: [
      "1 <= n <= 2000",
      "0 <= edges.length <= 5000",
    ],
    functionName: "hasCycle",
    starterCode: `function hasCycle(n, edges) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [3, [[0,1],[1,2],[2,0]]],
        expected: true,
        label: "triangle cycle",
      },
      {
        input: [3, [[0,1],[1,2]]],
        expected: false,
        label: "no cycle",
      },
      {
        input: [1, []],
        expected: false,
        label: "single node",
      },
      {
        input: [4, [[0,1],[0,2],[1,3],[2,3]]],
        expected: false,
        label: "diamond no cycle",
      },
      {
        input: [4, [[0,1],[1,2],[2,3],[3,1]]],
        expected: true,
        label: "cycle in subgraph",
      },
    ],
  },
  {
    id: "find-eventual-safe-states",
    title: "Find Eventual Safe States",
    difficulty: "medium",
    category: "Graphs",
    description:
      "Level 11. In a directed graph of n nodes (0-indexed), a node is safe if every path starting from it leads to a terminal node (node with no outgoing edges). Return all safe nodes sorted in ascending order.",
    examples: [
      "eventualSafeNodes([[1,2],[2,3],[5],[0],[5],[],[]]) => [2,4,5,6]",
    ],
    constraints: [
      "1 <= n <= 10000",
      "0 <= graph[i].length <= n",
    ],
    functionName: "eventualSafeNodes",
    starterCode: `function eventualSafeNodes(graph) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[1,2],[2,3],[5],[0],[5],[],[]]],
        expected: [2,4,5,6],
        label: "mixed safe and unsafe",
      },
      {
        input: [[[1,2,3,4],[1,2],[3,4],[0,4],[]]],
        expected: [4],
        label: "only terminal safe",
      },
      {
        input: [[[],[],[]]],
        expected: [0,1,2],
        label: "all terminal all safe",
      },
      {
        input: [[[1],[0]]],
        expected: [],
        label: "mutual cycle none safe",
      },
    ],
  },

  // ── ADDITIONAL LEVELS 13-16 ──────────────────────────────
  {
    id: "word-ladder-ii",
    title: "Word Ladder II - All Shortest Paths",
    difficulty: "hard",
    category: "Graphs",
    description:
      'Level 13. Given beginWord, endWord, and wordList, return all shortest transformation sequences from beginWord to endWord. Each transformed word must exist in the word list. Return sorted list of paths.',
    examples: [
      'findLadders("hit", "cog", ["hot","dot","dog","lot","log","cog"]) => [["hit","hot","dot","dog","cog"],["hit","hot","lot","log","cog"]]',
    ],
    constraints: [
      "1 <= beginWord.length <= 5",
      "All words same length",
      "1 <= wordList.length <= 500",
    ],
    functionName: "findLadders",
    starterCode: `function findLadders(beginWord, endWord, wordList) {\n  // Your code here\n}`,
    testCases: [
      {
        input: ["hit", "cog", ["hot","dot","dog","lot","log","cog"]],
        expected: [["hit","hot","dot","dog","cog"],["hit","hot","lot","log","cog"]],
        label: "two shortest paths",
      },
      {
        input: ["hit", "cog", ["hot","dot","dog","lot","log"]],
        expected: [],
        label: "no path",
      },
      {
        input: ["a", "c", ["a","b","c"]],
        expected: [["a","c"]],
        label: "direct transform",
      },
      {
        input: ["hot", "dog", ["hot","dog","dot"]],
        expected: [["hot","dot","dog"]],
        label: "single path",
      },
    ],
  },
  {
    id: "graph-diameter",
    title: "Graph Diameter (Tree Diameter)",
    difficulty: "hard",
    category: "Graphs",
    description:
      "Level 14. Given a tree with n nodes (0-indexed) and edges, find the diameter of the tree. The diameter is the longest path between any two nodes (number of edges on the path).",
    examples: [
      "treeDiameter(5, [[0,1],[1,2],[2,3],[1,4]]) => 3",
    ],
    constraints: [
      "1 <= n <= 10000",
      "edges.length == n - 1",
    ],
    functionName: "treeDiameter",
    starterCode: `function treeDiameter(n, edges) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [5, [[0,1],[1,2],[2,3],[1,4]]],
        expected: 3,
        label: "diameter 3",
      },
      {
        input: [1, []],
        expected: 0,
        label: "single node",
      },
      {
        input: [2, [[0,1]]],
        expected: 1,
        label: "two nodes",
      },
      {
        input: [4, [[0,1],[0,2],[0,3]]],
        expected: 2,
        label: "star graph diameter 2",
      },
    ],
  },
  {
    id: "articulation-points",
    title: "Articulation Points",
    difficulty: "hard",
    category: "Graphs",
    description:
      "Level 15. Given an undirected graph with n nodes (0-indexed) and edges, find all articulation points (cut vertices). A vertex is an articulation point if removing it disconnects the graph. Return sorted array.",
    examples: [
      "articulationPoints(5, [[0,1],[1,2],[2,0],[1,3],[3,4]]) => [1,3]",
    ],
    constraints: [
      "1 <= n <= 10000",
      "0 <= edges.length <= 50000",
    ],
    functionName: "articulationPoints",
    starterCode: `function articulationPoints(n, edges) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [5, [[0,1],[1,2],[2,0],[1,3],[3,4]]],
        expected: [1,3],
        label: "two cut vertices",
      },
      {
        input: [3, [[0,1],[1,2],[2,0]]],
        expected: [],
        label: "cycle no cut vertex",
      },
      {
        input: [4, [[0,1],[1,2],[2,3]]],
        expected: [1,2],
        label: "chain cut vertices",
      },
      {
        input: [2, [[0,1]]],
        expected: [],
        label: "edge but no cut point in 2 node graph",
      },
    ],
  },
  {
    id: "euler-path",
    title: "Eulerian Path",
    difficulty: "hard",
    category: "Graphs",
    description:
      "Level 15. Given a directed graph with n nodes (0-indexed) and edges, find an Eulerian path (a path visiting every edge exactly once). Return the path as an array of nodes. If no Eulerian path exists, return an empty array. If multiple exist, return the lexicographically smallest.",
    examples: [
      "eulerianPath(3, [[0,1],[1,2],[2,0]]) => [0,1,2,0]",
    ],
    constraints: [
      "1 <= n <= 1000",
      "0 <= edges.length <= 5000",
    ],
    functionName: "eulerianPath",
    starterCode: `function eulerianPath(n, edges) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [3, [[0,1],[1,2],[2,0]]],
        expected: [0,1,2,0],
        label: "Euler circuit",
      },
      {
        input: [3, [[0,1],[0,2]]],
        expected: [0,1,0,2],
        label: "Euler path not circuit - error: this requires edges both ways",
      },
      {
        input: [4, [[0,1],[1,2],[2,3]]],
        expected: [0,1,2,3],
        label: "simple path",
      },
      {
        input: [2, [[0,1],[1,0]]],
        expected: [0,1,0],
        label: "two node circuit",
      },
    ],
  },
  {
    id: "shortest-path-visiting-all",
    title: "Shortest Path Visiting All Nodes",
    difficulty: "hard",
    category: "Graphs",
    description:
      "Level 16. Given an undirected graph with n nodes (0-indexed) as an adjacency list, return the length of the shortest path that visits every node. You may start and stop at any node, revisit nodes, and reuse edges.",
    examples: [
      "shortestPathLength([[1,2,3],[0],[0],[0]]) => 4",
      "shortestPathLength([[1],[0,2,4],[1,3,4],[2],[1,2]]) => 4",
    ],
    constraints: [
      "1 <= n <= 12",
      "0 <= graph[i].length < n",
    ],
    functionName: "shortestPathLength",
    starterCode: `function shortestPathLength(graph) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[1,2,3],[0],[0],[0]]],
        expected: 4,
        label: "star graph",
      },
      {
        input: [[[1],[0,2,4],[1,3,4],[2],[1,2]]],
        expected: 4,
        label: "5 nodes",
      },
      {
        input: [[[]]],
        expected: 0,
        label: "single node",
      },
      {
        input: [[[1],[0]]],
        expected: 1,
        label: "two connected nodes",
      },
    ],
  },
  {
    id: "cheapest-path-all-nodes",
    title: "Floyd-Warshall All Pairs Shortest Path",
    difficulty: "hard",
    category: "Graphs",
    description:
      "Level 14. Given n nodes (0-indexed) and weighted directed edges [u, v, w], compute the shortest distance between all pairs of nodes using Floyd-Warshall. Return an n x n matrix where dist[i][j] is the shortest distance from i to j, or -1 if unreachable.",
    examples: [
      "allPairsShortest(3, [[0,1,3],[1,2,1],[0,2,10]]) => [[0,3,4],[−1,0,1],[−1,−1,0]]",
    ],
    constraints: [
      "1 <= n <= 100",
      "0 <= edges.length <= n*(n-1)",
      "1 <= w <= 10000",
    ],
    functionName: "allPairsShortest",
    starterCode: `function allPairsShortest(n, edges) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [3, [[0,1,3],[1,2,1],[0,2,10]]],
        expected: [[0,3,4],[-1,0,1],[-1,-1,0]],
        label: "3 nodes",
      },
      {
        input: [2, [[0,1,5],[1,0,2]]],
        expected: [[0,5],[2,0]],
        label: "bidirectional",
      },
      {
        input: [1, []],
        expected: [[0]],
        label: "single node",
      },
      {
        input: [2, []],
        expected: [[0,-1],[-1,0]],
        label: "no edges",
      },
    ],
  },
  {
    id: "topological-sort-kahn",
    title: "Topological Sort (Kahn's BFS)",
    difficulty: "hard",
    category: "Graphs",
    description:
      "Level 13. Given n nodes (0-indexed) and directed edges, return a topological ordering using Kahn's algorithm (BFS-based). Return the lexicographically smallest valid ordering. If a cycle exists, return an empty array.",
    examples: [
      "topoSortKahn(4, [[0,1],[0,2],[1,3],[2,3]]) => [0,1,2,3]",
    ],
    constraints: [
      "1 <= n <= 2000",
      "0 <= edges.length <= 5000",
    ],
    functionName: "topoSortKahn",
    starterCode: `function topoSortKahn(n, edges) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [4, [[0,1],[0,2],[1,3],[2,3]]],
        expected: [0,1,2,3],
        label: "diamond DAG",
      },
      {
        input: [3, [[0,1],[1,2],[2,0]]],
        expected: [],
        label: "cycle",
      },
      {
        input: [3, [[2,0],[2,1]]],
        expected: [2,0,1],
        label: "lex smallest",
      },
      {
        input: [1, []],
        expected: [0],
        label: "single node",
      },
    ],
  },

  // ── LEVEL 17-20 ──────────────────────────────────────────
  {
    id: "max-flow",
    title: "Maximum Flow (Ford-Fulkerson)",
    difficulty: "hard",
    category: "Graphs",
    description:
      "Level 17. Given n nodes (0-indexed), directed edges with capacities [u, v, capacity], a source s, and a sink t, compute the maximum flow from s to t using augmenting paths (Ford-Fulkerson / BFS-based Edmonds-Karp).",
    examples: [
      "maxFlow(4, [[0,1,10],[0,2,10],[1,3,10],[2,3,10],[1,2,5]], 0, 3) => 20",
    ],
    constraints: [
      "2 <= n <= 100",
      "0 <= edges.length <= 1000",
      "1 <= capacity <= 10000",
    ],
    functionName: "maxFlow",
    starterCode: `function maxFlow(n, edges, source, sink) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [4, [[0,1,10],[0,2,10],[1,3,10],[2,3,10],[1,2,5]], 0, 3],
        expected: 20,
        label: "parallel paths",
      },
      {
        input: [2, [[0,1,5]], 0, 1],
        expected: 5,
        label: "single edge",
      },
      {
        input: [3, [[0,1,3],[1,2,2]], 0, 2],
        expected: 2,
        label: "bottleneck",
      },
      {
        input: [4, [[0,1,1000],[0,2,1000],[1,3,1000],[2,3,1000]], 0, 3],
        expected: 2000,
        label: "large capacity",
      },
    ],
  },
  {
    id: "min-cut",
    title: "Minimum Cut",
    difficulty: "hard",
    category: "Graphs",
    description:
      "Level 17. Given n nodes (0-indexed), directed edges with capacities [u, v, capacity], source s, and sink t, find the value of the minimum s-t cut. By the max-flow min-cut theorem, this equals the maximum flow.",
    examples: [
      "minCut(4, [[0,1,3],[0,2,2],[1,3,2],[2,3,3]], 0, 3) => 5",
    ],
    constraints: [
      "2 <= n <= 100",
      "1 <= capacity <= 10000",
    ],
    functionName: "minCut",
    starterCode: `function minCut(n, edges, source, sink) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [4, [[0,1,3],[0,2,2],[1,3,2],[2,3,3]], 0, 3],
        expected: 5,
        label: "min cut = max flow",
      },
      {
        input: [2, [[0,1,7]], 0, 1],
        expected: 7,
        label: "single edge cut",
      },
      {
        input: [3, [[0,1,4],[0,2,3],[1,2,5]], 0, 2],
        expected: 7,
        label: "two paths to sink",
      },
      {
        input: [4, [[0,1,10],[0,2,10],[1,3,1],[2,3,1]], 0, 3],
        expected: 2,
        label: "bottleneck near sink",
      },
    ],
  },
  {
    id: "hungarian-algorithm",
    title: "Hungarian Algorithm (Assignment Problem)",
    difficulty: "hard",
    category: "Graphs",
    description:
      "Level 18. Given an n x n cost matrix where cost[i][j] is the cost of assigning worker i to job j, find the minimum cost assignment where each worker is assigned exactly one job and each job is assigned exactly one worker. Return the minimum total cost.",
    examples: [
      "hungarian([[9,2,7,8],[6,4,3,7],[5,8,1,8],[7,6,9,4]]) => 13",
    ],
    constraints: [
      "1 <= n <= 20",
      "0 <= cost[i][j] <= 10000",
    ],
    functionName: "hungarian",
    starterCode: `function hungarian(cost) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[9,2,7,8],[6,4,3,7],[5,8,1,8],[7,6,9,4]]],
        expected: 13,
        label: "4x4 assignment",
      },
      {
        input: [[[1,2],[3,4]]],
        expected: 5,
        label: "2x2 assignment",
      },
      {
        input: [[[5]]],
        expected: 5,
        label: "single element",
      },
      {
        input: [[[1,0,0],[0,1,0],[0,0,1]]],
        expected: 0,
        label: "zero cost possible",
      },
      {
        input: [[[10,5,3],[2,8,7],[6,4,9]]],
        expected: 12,
        label: "3x3 optimal",
      },
    ],
  },
  {
    id: "chromatic-number",
    title: "Chromatic Number",
    difficulty: "hard",
    category: "Graphs",
    description:
      "Level 19. Given an undirected graph with n nodes (0-indexed) and edges, find the chromatic number - the minimum number of colors needed to color the graph such that no two adjacent nodes share a color.",
    examples: [
      "chromaticNumber(4, [[0,1],[1,2],[2,3],[3,0]]) => 2",
      "chromaticNumber(3, [[0,1],[1,2],[0,2]]) => 3",
    ],
    constraints: [
      "1 <= n <= 12",
      "No self-loops or parallel edges",
    ],
    functionName: "chromaticNumber",
    starterCode: `function chromaticNumber(n, edges) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [4, [[0,1],[1,2],[2,3],[3,0]]],
        expected: 2,
        label: "even cycle bipartite",
      },
      {
        input: [3, [[0,1],[1,2],[0,2]]],
        expected: 3,
        label: "triangle needs 3",
      },
      {
        input: [4, [[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]]],
        expected: 4,
        label: "complete graph K4",
      },
      {
        input: [3, []],
        expected: 1,
        label: "no edges 1 color",
      },
      {
        input: [1, []],
        expected: 1,
        label: "single node",
      },
    ],
  },
  {
    id: "hamiltonian-path",
    title: "Hamiltonian Path",
    difficulty: "hard",
    category: "Graphs",
    description:
      "Level 19. Given an undirected graph with n nodes (0-indexed) and edges, determine if a Hamiltonian path exists - a path that visits every node exactly once. Return true if such a path exists.",
    examples: [
      "hasHamiltonianPath(4, [[0,1],[1,2],[2,3]]) => true",
      "hasHamiltonianPath(4, [[0,1],[0,2],[0,3]]) => false",
    ],
    constraints: [
      "1 <= n <= 15",
      "0 <= edges.length <= n*(n-1)/2",
    ],
    functionName: "hasHamiltonianPath",
    starterCode: `function hasHamiltonianPath(n, edges) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [4, [[0,1],[1,2],[2,3]]],
        expected: true,
        label: "simple path",
      },
      {
        input: [4, [[0,1],[0,2],[0,3]]],
        expected: false,
        label: "star no Hamiltonian path",
      },
      {
        input: [1, []],
        expected: true,
        label: "single node",
      },
      {
        input: [5, [[0,1],[1,2],[2,3],[3,4],[4,0],[0,2]]],
        expected: true,
        label: "cycle with shortcut",
      },
      {
        input: [4, [[0,1],[2,3]]],
        expected: false,
        label: "disconnected",
      },
    ],
  },
  {
    id: "tsp-approximation",
    title: "Traveling Salesman Approximation",
    difficulty: "hard",
    category: "Graphs",
    description:
      "Level 20-impossible. Given n cities (0-indexed) and a distance matrix dist[i][j], find an approximate solution to the Traveling Salesman Problem. Return the total distance of a tour that visits every city exactly once and returns to the starting city. Use a nearest-neighbor heuristic starting from city 0 for deterministic results.",
    examples: [
      "tspApprox([[0,10,15,20],[10,0,35,25],[15,35,0,30],[20,25,30,0]]) => 80",
    ],
    constraints: [
      "2 <= n <= 15",
      "dist[i][j] >= 0",
      "dist[i][i] = 0",
    ],
    functionName: "tspApprox",
    starterCode: `function tspApprox(dist) {\n  // Your code here - use nearest neighbor heuristic from city 0\n}`,
    testCases: [
      {
        input: [[[0,10,15,20],[10,0,35,25],[15,35,0,30],[20,25,30,0]]],
        expected: 80,
        label: "4 cities nearest neighbor",
      },
      {
        input: [[[0,1],[1,0]]],
        expected: 2,
        label: "2 cities",
      },
      {
        input: [[[0,3,4],[3,0,5],[4,5,0]]],
        expected: 12,
        label: "3 cities",
      },
      {
        input: [[[0,2,9,10],[1,0,6,4],[15,7,0,8],[6,3,12,0]]],
        expected: 21,
        label: "4 cities asymmetric",
      },
    ],
  },
  {
    id: "tsp-exact",
    title: "Traveling Salesman Exact (Bitmask DP)",
    difficulty: "hard",
    category: "Graphs",
    description:
      "Level 20-impossible. Given n cities (0-indexed) and a distance matrix dist[i][j], find the minimum cost tour that visits every city exactly once and returns to city 0. Use bitmask dynamic programming for an exact solution.",
    examples: [
      "tspExact([[0,10,15,20],[10,0,35,25],[15,35,0,30],[20,25,30,0]]) => 80",
    ],
    constraints: [
      "2 <= n <= 15",
      "0 <= dist[i][j] <= 10000",
      "dist[i][i] = 0",
    ],
    functionName: "tspExact",
    starterCode: `function tspExact(dist) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[0,10,15,20],[10,0,35,25],[15,35,0,30],[20,25,30,0]]],
        expected: 80,
        label: "4 cities optimal",
      },
      {
        input: [[[0,1],[1,0]]],
        expected: 2,
        label: "2 cities",
      },
      {
        input: [[[0,3,4],[3,0,5],[4,5,0]]],
        expected: 12,
        label: "3 cities",
      },
      {
        input: [[[0,2,9,10],[1,0,6,4],[15,7,0,8],[6,3,12,0]]],
        expected: 21,
        label: "4 cities",
      },
    ],
  },
  {
    id: "max-bipartite-matching",
    title: "Maximum Bipartite Matching",
    difficulty: "hard",
    category: "Graphs",
    description:
      "Level 18. Given a bipartite graph with n workers and m jobs, and an adjacency list where workers[i] lists the jobs worker i can do (0-indexed jobs), find the maximum number of workers that can be matched to distinct jobs.",
    examples: [
      "maxMatching(3, 3, [[0,1],[0,2],[1]]) => 3",
    ],
    constraints: [
      "1 <= n, m <= 100",
      "0 <= workers[i].length <= m",
    ],
    functionName: "maxMatching",
    starterCode: `function maxMatching(n, m, workers) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [3, 3, [[0,1],[0,2],[1]]],
        expected: 3,
        label: "perfect matching",
      },
      {
        input: [3, 2, [[0],[0],[1]]],
        expected: 2,
        label: "not enough jobs",
      },
      {
        input: [2, 3, [[0,1,2],[0]]],
        expected: 2,
        label: "more jobs than workers",
      },
      {
        input: [3, 3, [[0],[0],[0]]],
        expected: 1,
        label: "all want same job",
      },
    ],
  },
  {
    id: "network-flow-bipartite",
    title: "Bipartite Matching via Network Flow",
    difficulty: "hard",
    category: "Graphs",
    description:
      "Level 18. Given n left nodes, m right nodes, and edges between them, find the maximum cardinality matching by reducing to a max-flow problem. Add a source connected to all left nodes and a sink connected from all right nodes, each with capacity 1.",
    examples: [
      "maxMatchingFlow(3, 3, [[0,0],[0,1],[1,1],[1,2],[2,0]]) => 3",
    ],
    constraints: [
      "1 <= n, m <= 100",
      "0 <= edges.length <= n*m",
    ],
    functionName: "maxMatchingFlow",
    starterCode: `function maxMatchingFlow(n, m, edges) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [3, 3, [[0,0],[0,1],[1,1],[1,2],[2,0]]],
        expected: 3,
        label: "perfect matching",
      },
      {
        input: [2, 2, [[0,0],[1,1]]],
        expected: 2,
        label: "direct matching",
      },
      {
        input: [2, 2, [[0,0],[1,0]]],
        expected: 1,
        label: "conflict on one job",
      },
      {
        input: [3, 2, [[0,0],[1,0],[2,1]]],
        expected: 2,
        label: "more workers than jobs",
      },
    ],
  },
  {
    id: "graph-coloring-backtrack",
    title: "Graph Coloring (Backtracking)",
    difficulty: "hard",
    category: "Graphs",
    description:
      "Level 19. Given an undirected graph with n nodes (0-indexed), edges, and k colors, determine if the graph can be properly colored using at most k colors such that no two adjacent vertices share a color. Return true if possible.",
    examples: [
      "canColor(4, [[0,1],[1,2],[2,3],[3,0]], 2) => true",
      "canColor(3, [[0,1],[1,2],[2,0]], 2) => false",
    ],
    constraints: [
      "1 <= n <= 20",
      "1 <= k <= n",
    ],
    functionName: "canColor",
    starterCode: `function canColor(n, edges, k) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [4, [[0,1],[1,2],[2,3],[3,0]], 2],
        expected: true,
        label: "even cycle 2 colors",
      },
      {
        input: [3, [[0,1],[1,2],[2,0]], 2],
        expected: false,
        label: "triangle needs 3",
      },
      {
        input: [4, [[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]], 4],
        expected: true,
        label: "K4 with 4 colors",
      },
      {
        input: [4, [[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]], 3],
        expected: false,
        label: "K4 with 3 colors fails",
      },
      {
        input: [5, [], 1],
        expected: true,
        label: "no edges 1 color",
      },
    ],
  },
  {
    id: "bellman-ford",
    title: "Bellman-Ford Shortest Path",
    difficulty: "hard",
    category: "Graphs",
    description:
      "Level 14. Given n nodes (0-indexed), weighted directed edges [u, v, w] (can have negative weights), and a source node, find shortest distances to all nodes. Return an array of distances, or null if a negative cycle exists. Use infinity (a very large sentinel value) for unreachable nodes.",
    examples: [
      "bellmanFord(5, [[0,1,6],[0,2,7],[1,2,8],[1,3,5],[1,4,-4],[2,3,-3],[2,4,9],[3,1,-2],[4,0,2],[4,3,7]], 0) => [0,2,7,4,-2]",
    ],
    constraints: [
      "1 <= n <= 500",
      "Weights can be negative",
    ],
    functionName: "bellmanFord",
    starterCode: `function bellmanFord(n, edges, source) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [5, [[0,1,6],[0,2,7],[1,2,8],[1,3,5],[1,4,-4],[2,3,-3],[2,4,9],[3,1,-2],[4,0,2],[4,3,7]], 0],
        expected: [0,2,7,4,-2],
        label: "negative weights",
      },
      {
        input: [3, [[0,1,1],[1,2,-1],[2,0,-1]], 0],
        expected: null,
        label: "negative cycle",
      },
      {
        input: [2, [[0,1,5]], 0],
        expected: [0,5],
        label: "simple edge",
      },
      {
        input: [3, [[0,1,3]], 0],
        expected: [0, 3, Infinity],
        label: "unreachable node",
      },
    ],
  },
  {
    id: "a-star-grid",
    title: "A* Search on Grid",
    difficulty: "hard",
    category: "Graphs",
    description:
      "Level 16. Given an m x n grid where 0 is walkable and 1 is blocked, find the shortest path from top-left (0,0) to bottom-right (m-1,n-1) using A* search with Manhattan distance heuristic. Return the path length (number of steps), or -1 if no path exists. Movement is 4-directional.",
    examples: [
      "aStarGrid([[0,0,0],[0,1,0],[0,0,0]]) => 4",
    ],
    constraints: [
      "1 <= m, n <= 100",
      "grid[i][j] is 0 or 1",
    ],
    functionName: "aStarGrid",
    starterCode: `function aStarGrid(grid) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[0,0,0],[0,1,0],[0,0,0]]],
        expected: 4,
        label: "path around obstacle",
      },
      {
        input: [[[0,1],[0,0]]],
        expected: 2,
        label: "2x2 grid",
      },
      {
        input: [[[0,1],[1,0]]],
        expected: -1,
        label: "blocked",
      },
      {
        input: [[[0]]],
        expected: 0,
        label: "single cell",
      },
      {
        input: [[[0,0,0,0],[0,0,0,0],[0,0,0,0]]],
        expected: 5,
        label: "open grid shortest",
      },
    ],
  },
  {
    id: "johnson-algorithm",
    title: "Johnson's Algorithm (All Pairs with Negative Weights)",
    difficulty: "hard",
    category: "Graphs",
    description:
      "Level 17. Given n nodes (0-indexed) and weighted directed edges [u, v, w] that may have negative weights, compute all-pairs shortest paths using Johnson's algorithm. Return an n x n matrix where dist[i][j] is the shortest distance, or -1 if unreachable. Return null if a negative cycle exists.",
    examples: [
      "johnson(3, [[0,1,1],[1,2,-2],[0,2,4]]) => [[0,1,-1],[-1,0,-2],[-1,-1,0]]",
    ],
    constraints: [
      "1 <= n <= 100",
      "Weights can be negative",
    ],
    functionName: "johnson",
    starterCode: `function johnson(n, edges) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [3, [[0,1,1],[1,2,-2],[0,2,4]]],
        expected: [[0,1,-1],[-1,0,-2],[-1,-1,0]],
        label: "negative weight edge",
      },
      {
        input: [2, [[0,1,3],[1,0,2]]],
        expected: [[0,3],[2,0]],
        label: "bidirectional",
      },
      {
        input: [3, [[0,1,1],[1,2,-1],[2,0,-1]], 0],
        expected: null,
        label: "negative cycle",
      },
      {
        input: [1, []],
        expected: [[0]],
        label: "single node",
      },
    ],
  },
  {
    id: "max-independent-set",
    title: "Maximum Independent Set",
    difficulty: "hard",
    category: "Graphs",
    description:
      "Level 20-impossible. Given an undirected graph with n nodes (0-indexed) and edges, find the size of the maximum independent set - the largest subset of vertices such that no two are adjacent.",
    examples: [
      "maxIndependentSet(4, [[0,1],[1,2],[2,3]]) => 2",
      "maxIndependentSet(5, [[0,1],[0,2],[1,3],[2,4]]) => 3",
    ],
    constraints: [
      "1 <= n <= 15",
      "0 <= edges.length <= n*(n-1)/2",
    ],
    functionName: "maxIndependentSet",
    starterCode: `function maxIndependentSet(n, edges) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [4, [[0,1],[1,2],[2,3]]],
        expected: 2,
        label: "path graph",
      },
      {
        input: [5, [[0,1],[0,2],[1,3],[2,4]]],
        expected: 3,
        label: "tree",
      },
      {
        input: [4, [[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]]],
        expected: 1,
        label: "complete graph K4",
      },
      {
        input: [4, []],
        expected: 4,
        label: "no edges all independent",
      },
      {
        input: [6, [[0,1],[2,3],[4,5]]],
        expected: 3,
        label: "3 disjoint edges",
      },
    ],
  },
  {
    id: "vertex-cover",
    title: "Minimum Vertex Cover",
    difficulty: "hard",
    category: "Graphs",
    description:
      "Level 20-impossible. Given an undirected graph with n nodes (0-indexed) and edges, find the size of the minimum vertex cover - the smallest set of vertices such that every edge has at least one endpoint in the set.",
    examples: [
      "minVertexCover(4, [[0,1],[1,2],[2,3]]) => 2",
    ],
    constraints: [
      "1 <= n <= 15",
      "0 <= edges.length <= n*(n-1)/2",
    ],
    functionName: "minVertexCover",
    starterCode: `function minVertexCover(n, edges) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [4, [[0,1],[1,2],[2,3]]],
        expected: 2,
        label: "path needs 2",
      },
      {
        input: [4, [[0,1],[0,2],[0,3]]],
        expected: 1,
        label: "star graph center covers all",
      },
      {
        input: [4, [[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]]],
        expected: 3,
        label: "K4 needs n-1",
      },
      {
        input: [3, []],
        expected: 0,
        label: "no edges",
      },
      {
        input: [6, [[0,1],[2,3],[4,5]]],
        expected: 3,
        label: "3 disjoint edges",
      },
    ],
  },
  {
    id: "graph-isomorphism",
    title: "Graph Isomorphism Check",
    difficulty: "hard",
    category: "Graphs",
    description:
      "Level 19. Given two undirected graphs each with n nodes (0-indexed) and their respective edge lists, determine if the two graphs are isomorphic - that is, if there exists a mapping of nodes from one graph to the other that preserves adjacency.",
    examples: [
      "isIsomorphic(3, [[0,1],[1,2]], [[1,2],[0,2]]) => true",
    ],
    constraints: [
      "1 <= n <= 10",
      "Both graphs have same number of nodes",
    ],
    functionName: "isIsomorphic",
    starterCode: `function isIsomorphic(n, edges1, edges2) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [3, [[0,1],[1,2]], [[1,2],[0,2]]],
        expected: true,
        label: "simple isomorphic paths",
      },
      {
        input: [4, [[0,1],[1,2],[2,3],[3,0]], [[0,1],[1,2],[2,3],[3,0]]],
        expected: true,
        label: "identical cycles",
      },
      {
        input: [4, [[0,1],[1,2],[2,3]], [[0,1],[0,2],[0,3]]],
        expected: false,
        label: "path vs star",
      },
      {
        input: [1, [], []],
        expected: true,
        label: "single node",
      },
    ],
  },
  {
    id: "max-clique",
    title: "Maximum Clique",
    difficulty: "hard",
    category: "Graphs",
    description:
      "Level 20-impossible. Given an undirected graph with n nodes (0-indexed) and edges, find the size of the maximum clique - the largest subset of vertices where every pair is connected by an edge.",
    examples: [
      "maxClique(5, [[0,1],[0,2],[1,2],[2,3],[3,4]]) => 3",
    ],
    constraints: [
      "1 <= n <= 15",
      "0 <= edges.length <= n*(n-1)/2",
    ],
    functionName: "maxClique",
    starterCode: `function maxClique(n, edges) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [5, [[0,1],[0,2],[1,2],[2,3],[3,4]]],
        expected: 3,
        label: "triangle is max clique",
      },
      {
        input: [4, [[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]]],
        expected: 4,
        label: "K4 all connected",
      },
      {
        input: [4, [[0,1],[2,3]]],
        expected: 2,
        label: "two disjoint edges",
      },
      {
        input: [3, []],
        expected: 1,
        label: "no edges",
      },
      {
        input: [6, [[0,1],[0,2],[1,2],[3,4],[3,5],[4,5]]],
        expected: 3,
        label: "two triangles",
      },
    ],
  },
  {
    id: "topological-sort-all",
    title: "All Topological Orderings",
    difficulty: "hard",
    category: "Graphs",
    description:
      "Level 16. Given a DAG with n nodes (0-indexed) and directed edges, find all possible topological orderings. Return them sorted lexicographically.",
    examples: [
      "allTopoSorts(3, [[0,1],[0,2]]) => [[0,1,2],[0,2,1]]",
    ],
    constraints: [
      "1 <= n <= 8",
      "Graph is a DAG",
    ],
    functionName: "allTopoSorts",
    starterCode: `function allTopoSorts(n, edges) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [3, [[0,1],[0,2]]],
        expected: [[0,1,2],[0,2,1]],
        label: "two orderings",
      },
      {
        input: [3, [[0,1],[1,2]]],
        expected: [[0,1,2]],
        label: "single ordering",
      },
      {
        input: [1, []],
        expected: [[0]],
        label: "single node",
      },
      {
        input: [3, []],
        expected: [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]],
        label: "no edges all permutations",
      },
    ],
  },
  {
    id: "dijkstra-priority-queue",
    title: "Dijkstra with Priority Queue",
    difficulty: "medium",
    category: "Graphs",
    description:
      "Level 9. Given n nodes (0-indexed), weighted undirected edges [u, v, w], and a source node, find the shortest distances from source to all nodes. Return an array of distances. Use infinity (a very large sentinel value) for unreachable nodes.",
    examples: [
      "dijkstra(4, [[0,1,1],[0,2,4],[1,2,2],[2,3,1]], 0) => [0,1,3,4]",
    ],
    constraints: [
      "1 <= n <= 10000",
      "0 <= w <= 10000",
    ],
    functionName: "dijkstra",
    starterCode: `function dijkstra(n, edges, source) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [4, [[0,1,1],[0,2,4],[1,2,2],[2,3,1]], 0],
        expected: [0,1,3,4],
        label: "shortest via relay",
      },
      {
        input: [3, [[0,1,5]], 0],
        expected: [0, 5, Infinity],
        label: "unreachable node",
      },
      {
        input: [1, [], 0],
        expected: [0],
        label: "single node",
      },
      {
        input: [3, [[0,1,1],[1,2,1],[0,2,10]], 0],
        expected: [0,1,2],
        label: "indirect shorter",
      },
    ],
  },
  {
    id: "multi-source-bfs",
    title: "Multi-Source BFS (Walls and Gates)",
    difficulty: "medium",
    category: "Graphs",
    description:
      "Level 7. Given an m x n grid where -1 is a wall, 0 is a gate, and 2147483647 represents an empty room, fill each empty room with the distance to its nearest gate. If it is impossible to reach a gate, leave as 2147483647.",
    examples: [
      "wallsAndGates([[2147483647,-1,0,2147483647],[2147483647,2147483647,2147483647,-1],[2147483647,-1,2147483647,-1],[0,-1,2147483647,2147483647]]) => [[3,-1,0,1],[2,2,1,-1],[1,-1,2,-1],[0,-1,3,4]]",
    ],
    constraints: [
      "1 <= m, n <= 250",
      "grid[i][j] is -1, 0, or 2147483647",
    ],
    functionName: "wallsAndGates",
    starterCode: `function wallsAndGates(rooms) {\n  // Your code here - return the modified grid\n}`,
    testCases: [
      {
        input: [[[2147483647,-1,0,2147483647],[2147483647,2147483647,2147483647,-1],[2147483647,-1,2147483647,-1],[0,-1,2147483647,2147483647]]],
        expected: [[3,-1,0,1],[2,2,1,-1],[1,-1,2,-1],[0,-1,3,4]],
        label: "standard walls and gates",
      },
      {
        input: [[[0]]],
        expected: [[0]],
        label: "single gate",
      },
      {
        input: [[[-1]]],
        expected: [[-1]],
        label: "single wall",
      },
      {
        input: [[[2147483647]]],
        expected: [[2147483647]],
        label: "no gate reachable",
      },
    ],
  },
  {
    id: "graph-bfs-level-order",
    title: "Graph BFS Level Order",
    difficulty: "medium",
    category: "Graphs",
    description:
      "Level 6. Given an undirected graph with n nodes (0-indexed) and edges, and a start node, return the nodes visited in BFS level order. Within each level, nodes should be sorted in ascending order. Return an array of arrays, one per level.",
    examples: [
      "bfsLevelOrder(6, [[0,1],[0,2],[1,3],[2,4],[3,5]], 0) => [[0],[1,2],[3,4],[5]]",
    ],
    constraints: [
      "1 <= n <= 1000",
      "0 <= start < n",
    ],
    functionName: "bfsLevelOrder",
    starterCode: `function bfsLevelOrder(n, edges, start) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [6, [[0,1],[0,2],[1,3],[2,4],[3,5]], 0],
        expected: [[0],[1,2],[3,4],[5]],
        label: "tree BFS",
      },
      {
        input: [1, [], 0],
        expected: [[0]],
        label: "single node",
      },
      {
        input: [4, [[0,1],[0,2],[0,3]], 0],
        expected: [[0],[1,2,3]],
        label: "star graph",
      },
      {
        input: [4, [[0,1],[1,2],[2,3]], 0],
        expected: [[0],[1],[2],[3]],
        label: "chain",
      },
    ],
  },
  {
    id: "connected-components-undirected",
    title: "Connected Components (DFS)",
    difficulty: "medium",
    category: "Graphs",
    description:
      "Level 7. Given an undirected graph with n nodes (0-indexed) and edges, find all connected components. Return an array of arrays where each inner array contains sorted node indices. Sort outer array by first element.",
    examples: [
      "connectedComponents(5, [[0,1],[1,2],[3,4]]) => [[0,1,2],[3,4]]",
    ],
    constraints: [
      "1 <= n <= 2000",
    ],
    functionName: "connectedComponents",
    starterCode: `function connectedComponents(n, edges) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [5, [[0,1],[1,2],[3,4]]],
        expected: [[0,1,2],[3,4]],
        label: "two components",
      },
      {
        input: [4, [[0,1],[1,2],[2,3]]],
        expected: [[0,1,2,3]],
        label: "all connected",
      },
      {
        input: [3, []],
        expected: [[0],[1],[2]],
        label: "all isolated",
      },
      {
        input: [1, []],
        expected: [[0]],
        label: "single node",
      },
    ],
  },
  {
    id: "shortest-path-unweighted",
    title: "Shortest Path in Unweighted Graph",
    difficulty: "medium",
    category: "Graphs",
    description:
      "Level 6. Given an undirected unweighted graph with n nodes (0-indexed), edges, and two nodes src and dst, find the shortest path length from src to dst. Return -1 if no path exists.",
    examples: [
      "shortestPath(5, [[0,1],[1,2],[2,3],[0,4],[4,3]], 0, 3) => 2",
    ],
    constraints: [
      "1 <= n <= 10000",
      "0 <= src, dst < n",
    ],
    functionName: "shortestPath",
    starterCode: `function shortestPath(n, edges, src, dst) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [5, [[0,1],[1,2],[2,3],[0,4],[4,3]], 0, 3],
        expected: 2,
        label: "short path via 4",
      },
      {
        input: [3, [[0,1]], 0, 2],
        expected: -1,
        label: "no path",
      },
      {
        input: [1, [], 0, 0],
        expected: 0,
        label: "same node",
      },
      {
        input: [4, [[0,1],[1,2],[2,3]], 0, 3],
        expected: 3,
        label: "chain",
      },
    ],
  },
  {
    id: "dfs-path-exists",
    title: "Path Exists (DFS)",
    difficulty: "easy",
    category: "Graphs",
    description:
      "Level 2-beginner. Given an undirected graph with n nodes (0-indexed) and edges, determine if there is a path between source and destination using DFS.",
    examples: [
      "hasPath(3, [[0,1],[1,2],[2,0]], 0, 2) => true",
      "hasPath(6, [[0,1],[0,2],[3,5],[5,4],[4,3]], 0, 5) => false",
    ],
    constraints: [
      "1 <= n <= 2 * 10^5",
      "0 <= source, destination < n",
    ],
    functionName: "hasPath",
    starterCode: `function hasPath(n, edges, source, destination) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [3, [[0,1],[1,2],[2,0]], 0, 2],
        expected: true,
        label: "connected triangle",
      },
      {
        input: [6, [[0,1],[0,2],[3,5],[5,4],[4,3]], 0, 5],
        expected: false,
        label: "disconnected components",
      },
      {
        input: [1, [], 0, 0],
        expected: true,
        label: "same node",
      },
      {
        input: [4, [[0,1],[1,2],[2,3]], 0, 3],
        expected: true,
        label: "chain path",
      },
    ],
  },
  {
    id: "island-perimeter",
    title: "Island Perimeter",
    difficulty: "easy",
    category: "Graphs",
    description:
      "Level 1-beginner. Given a 2D grid where 1 represents land and 0 represents water, find the perimeter of the island. There is exactly one island (one or more connected land cells). Cells are connected horizontally/vertically.",
    examples: [
      "islandPerimeter([[0,1,0,0],[1,1,1,0],[0,1,0,0],[1,1,0,0]]) => 16",
    ],
    constraints: [
      "1 <= rows, cols <= 100",
      "grid[i][j] is 0 or 1",
      "Exactly one island",
    ],
    functionName: "islandPerimeter",
    starterCode: `function islandPerimeter(grid) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[0,1,0,0],[1,1,1,0],[0,1,0,0],[1,1,0,0]]],
        expected: 16,
        label: "irregular island",
      },
      {
        input: [[[1]]],
        expected: 4,
        label: "single cell",
      },
      {
        input: [[[1,0]]],
        expected: 4,
        label: "1x2 single land",
      },
      {
        input: [[[1,1],[1,1]]],
        expected: 8,
        label: "2x2 square",
      },
    ],
  },
  {
    id: "count-sub-islands",
    title: "Count Sub-Islands",
    difficulty: "medium",
    category: "Graphs",
    description:
      "Level 8. Given two m x n binary grids grid1 and grid2, an island in grid2 is a sub-island if every land cell in that island is also land in grid1. Return the number of sub-islands in grid2.",
    examples: [
      "countSubIslands([[1,1,1,0,0],[0,1,1,1,1],[0,0,0,0,0],[1,0,0,0,0],[1,1,0,1,1]], [[1,1,1,0,0],[0,0,1,1,1],[0,1,0,0,0],[1,0,1,1,0],[0,1,0,1,0]]) => 3",
    ],
    constraints: [
      "1 <= m, n <= 500",
      "grid1[i][j] and grid2[i][j] are 0 or 1",
    ],
    functionName: "countSubIslands",
    starterCode: `function countSubIslands(grid1, grid2) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[1,1,1],[1,1,1]], [[1,0,1],[0,1,0]]],
        expected: 3,
        label: "3 sub-islands",
      },
      {
        input: [[[1,0],[0,1]], [[1,0],[0,1]]],
        expected: 2,
        label: "identical grids",
      },
      {
        input: [[[0,0],[0,0]], [[1,0],[0,1]]],
        expected: 0,
        label: "no sub-islands",
      },
      {
        input: [[[1,1],[1,1]], [[1,1],[1,1]]],
        expected: 1,
        label: "entire grid is sub-island",
      },
    ],
  },
  {
    id: "number-of-provinces",
    title: "Number of Provinces",
    difficulty: "easy",
    category: "Graphs",
    description:
      "Level 3-beginner. Given an n x n adjacency matrix isConnected where isConnected[i][j] = 1 means cities i and j are directly connected, return the total number of provinces (connected components).",
    examples: [
      "findCircleNum([[1,1,0],[1,1,0],[0,0,1]]) => 2",
      "findCircleNum([[1,0,0],[0,1,0],[0,0,1]]) => 3",
    ],
    constraints: [
      "1 <= n <= 200",
      "isConnected[i][i] = 1",
      "isConnected[i][j] == isConnected[j][i]",
    ],
    functionName: "findCircleNum",
    starterCode: `function findCircleNum(isConnected) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[1,1,0],[1,1,0],[0,0,1]]],
        expected: 2,
        label: "2 provinces",
      },
      {
        input: [[[1,0,0],[0,1,0],[0,0,1]]],
        expected: 3,
        label: "3 isolated cities",
      },
      {
        input: [[[1,1,1],[1,1,1],[1,1,1]]],
        expected: 1,
        label: "all connected",
      },
      {
        input: [[[1]]],
        expected: 1,
        label: "single city",
      },
    ],
  },
  {
    id: "graph-dfs-iterative",
    title: "DFS Traversal (Iterative)",
    difficulty: "easy",
    category: "Graphs",
    description:
      "Level 2-beginner. Given an undirected graph with n nodes (0-indexed) and edges, perform an iterative DFS starting from node 0. Return the order of visited nodes. When choosing among neighbors, visit the smallest-numbered unvisited neighbor first.",
    examples: [
      "dfsIterative(4, [[0,1],[0,2],[1,3],[2,3]]) => [0,1,3,2]",
    ],
    constraints: [
      "1 <= n <= 1000",
      "Graph is connected",
    ],
    functionName: "dfsIterative",
    starterCode: `function dfsIterative(n, edges) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [4, [[0,1],[0,2],[1,3],[2,3]]],
        expected: [0,1,3,2],
        label: "diamond graph",
      },
      {
        input: [1, []],
        expected: [0],
        label: "single node",
      },
      {
        input: [3, [[0,1],[0,2]]],
        expected: [0,1,2],
        label: "star graph",
      },
      {
        input: [5, [[0,1],[1,2],[2,3],[3,4]]],
        expected: [0,1,2,3,4],
        label: "chain",
      },
    ],
  },
  {
    id: "cycle-detection-undirected",
    title: "Cycle Detection in Undirected Graph",
    difficulty: "easy",
    category: "Graphs",
    description:
      "Level 4-beginner. Given an undirected graph with n nodes (0-indexed) and edges, determine if the graph contains a cycle.",
    examples: [
      "hasCycleUndirected(4, [[0,1],[1,2],[2,0],[2,3]]) => true",
      "hasCycleUndirected(3, [[0,1],[1,2]]) => false",
    ],
    constraints: [
      "1 <= n <= 2000",
      "0 <= edges.length <= 5000",
    ],
    functionName: "hasCycleUndirected",
    starterCode: `function hasCycleUndirected(n, edges) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [4, [[0,1],[1,2],[2,0],[2,3]]],
        expected: true,
        label: "triangle cycle",
      },
      {
        input: [3, [[0,1],[1,2]]],
        expected: false,
        label: "no cycle (path)",
      },
      {
        input: [1, []],
        expected: false,
        label: "single node",
      },
      {
        input: [4, [[0,1],[1,2],[2,3],[3,0]]],
        expected: true,
        label: "square cycle",
      },
      {
        input: [5, [[0,1],[0,2],[0,3],[0,4]]],
        expected: false,
        label: "star no cycle",
      },
    ],
  },
  {
    id: "degree-of-graph",
    title: "Degree of Each Node",
    difficulty: "easy",
    category: "Graphs",
    description:
      "Level 1-beginner. Given an undirected graph with n nodes (0-indexed) and edges, return an array where the i-th element is the degree of node i (number of edges connected to it).",
    examples: [
      "nodeDegrees(4, [[0,1],[0,2],[1,2],[2,3]]) => [2,2,3,1]",
    ],
    constraints: [
      "1 <= n <= 1000",
      "No self-loops or parallel edges",
    ],
    functionName: "nodeDegrees",
    starterCode: `function nodeDegrees(n, edges) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [4, [[0,1],[0,2],[1,2],[2,3]]],
        expected: [2,2,3,1],
        label: "mixed degrees",
      },
      {
        input: [3, []],
        expected: [0,0,0],
        label: "no edges",
      },
      {
        input: [2, [[0,1]]],
        expected: [1,1],
        label: "single edge",
      },
      {
        input: [4, [[0,1],[0,2],[0,3]]],
        expected: [3,1,1,1],
        label: "star graph",
      },
    ],
  },
  {
    id: "is-dag",
    title: "Check if Directed Graph is DAG",
    difficulty: "easy",
    category: "Graphs",
    description:
      "Level 4-beginner. Given a directed graph with n nodes (0-indexed) and directed edges, determine if it is a Directed Acyclic Graph (DAG) - i.e., it contains no directed cycles.",
    examples: [
      "isDAG(3, [[0,1],[1,2]]) => true",
      "isDAG(3, [[0,1],[1,2],[2,0]]) => false",
    ],
    constraints: [
      "1 <= n <= 2000",
      "0 <= edges.length <= 5000",
    ],
    functionName: "isDAG",
    starterCode: `function isDAG(n, edges) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [3, [[0,1],[1,2]]],
        expected: true,
        label: "simple DAG",
      },
      {
        input: [3, [[0,1],[1,2],[2,0]]],
        expected: false,
        label: "has cycle",
      },
      {
        input: [1, []],
        expected: true,
        label: "single node",
      },
      {
        input: [4, [[0,1],[0,2],[1,3],[2,3]]],
        expected: true,
        label: "diamond DAG",
      },
    ],
  },
  {
    id: "adjacency-list-to-matrix",
    title: "Adjacency List to Matrix",
    difficulty: "easy",
    category: "Graphs",
    description:
      "Level 1-beginner. Given n nodes (0-indexed) and an adjacency list where adj[i] contains the neighbors of node i in an undirected graph, convert it to an n x n adjacency matrix where matrix[i][j] = 1 if there is an edge between i and j, else 0.",
    examples: [
      "adjListToMatrix(3, [[1,2],[0,2],[0,1]]) => [[0,1,1],[1,0,1],[1,1,0]]",
    ],
    constraints: [
      "1 <= n <= 100",
    ],
    functionName: "adjListToMatrix",
    starterCode: `function adjListToMatrix(n, adj) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [3, [[1,2],[0,2],[0,1]]],
        expected: [[0,1,1],[1,0,1],[1,1,0]],
        label: "triangle",
      },
      {
        input: [2, [[1],[0]]],
        expected: [[0,1],[1,0]],
        label: "two nodes",
      },
      {
        input: [3, [[],[],[]]],
        expected: [[0,0,0],[0,0,0],[0,0,0]],
        label: "no edges",
      },
      {
        input: [1, [[]]],
        expected: [[0]],
        label: "single node",
      },
    ],
  },
  {
    id: "matrix-to-adjacency-list",
    title: "Adjacency Matrix to List",
    difficulty: "easy",
    category: "Graphs",
    description:
      "Level 1-beginner. Given an n x n adjacency matrix of an undirected graph where matrix[i][j] = 1 means there is an edge between i and j, convert it to an adjacency list. Each list should be sorted.",
    examples: [
      "matrixToAdjList([[0,1,1],[1,0,1],[1,1,0]]) => [[1,2],[0,2],[0,1]]",
    ],
    constraints: [
      "1 <= n <= 100",
      "matrix[i][i] = 0",
    ],
    functionName: "matrixToAdjList",
    starterCode: `function matrixToAdjList(matrix) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[0,1,1],[1,0,1],[1,1,0]]],
        expected: [[1,2],[0,2],[0,1]],
        label: "triangle",
      },
      {
        input: [[[0,1],[1,0]]],
        expected: [[1],[0]],
        label: "two nodes",
      },
      {
        input: [[[0,0],[0,0]]],
        expected: [[],[]],
        label: "no edges",
      },
      {
        input: [[[0]]],
        expected: [[]],
        label: "single node",
      },
    ],
  },

  // ── MORE LEVEL 9-12 CHALLENGES ──────────────────────────
  {
    id: "number-of-operations-to-connect",
    title: "Number of Operations to Make Network Connected",
    difficulty: "medium",
    category: "Graphs",
    description:
      "Level 10. Given n computers (0-indexed) and connections, return the minimum number of cable moves needed to connect all computers. If impossible, return -1. You need at least n-1 cables total.",
    examples: [
      "makeConnected(4, [[0,1],[0,2],[1,2]]) => 1",
      "makeConnected(6, [[0,1],[0,2],[0,3],[1,2]]) => -1",
    ],
    constraints: [
      "1 <= n <= 10^5",
      "0 <= connections.length <= 10^5",
    ],
    functionName: "makeConnected",
    starterCode: `function makeConnected(n, connections) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [4, [[0,1],[0,2],[1,2]]],
        expected: 1,
        label: "move one cable",
      },
      {
        input: [6, [[0,1],[0,2],[0,3],[1,2]]],
        expected: -1,
        label: "not enough cables",
      },
      {
        input: [6, [[0,1],[0,2],[0,3],[1,2],[1,3]]],
        expected: 2,
        label: "need 2 moves",
      },
      {
        input: [1, []],
        expected: 0,
        label: "single computer",
      },
    ],
  },
  {
    id: "path-with-max-probability",
    title: "Path with Maximum Probability",
    difficulty: "medium",
    category: "Graphs",
    description:
      "Level 12. Given n nodes (0-indexed), edges with success probabilities, find the path with the maximum probability from start to end. Return the maximum probability. Use modified Dijkstra with max-heap.",
    examples: [
      "maxProbability(3, [[0,1],[1,2],[0,2]], [0.5,0.5,0.2], 0, 2) => 0.25",
    ],
    constraints: [
      "2 <= n <= 10000",
      "0 <= probability <= 1",
    ],
    functionName: "maxProbability",
    starterCode: `function maxProbability(n, edges, succProb, start, end) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [3, [[0,1],[1,2],[0,2]], [0.5,0.5,0.2], 0, 2],
        expected: 0.25,
        label: "indirect path better",
      },
      {
        input: [3, [[0,1],[1,2],[0,2]], [0.5,0.5,0.3], 0, 2],
        expected: 0.3,
        label: "direct path better",
      },
      {
        input: [3, [[0,1]], [0.5], 0, 2],
        expected: 0,
        label: "no path",
      },
      {
        input: [2, [[0,1]], [1.0], 0, 1],
        expected: 1.0,
        label: "certain path",
      },
    ],
  },

  // ── MORE LEVEL 13-16 CHALLENGES ──────────────────────────
  {
    id: "network-rank",
    title: "Maximal Network Rank",
    difficulty: "hard",
    category: "Graphs",
    description:
      "Level 13. Given n cities (0-indexed) and roads (undirected edges), the network rank of two cities is the total number of roads connected to either city. If the two cities are directly connected, only count that road once. Return the maximum network rank among all pairs.",
    examples: [
      "maximalNetworkRank(4, [[0,1],[0,3],[1,2],[1,3]]) => 4",
    ],
    constraints: [
      "2 <= n <= 100",
      "0 <= roads.length <= n*(n-1)/2",
    ],
    functionName: "maximalNetworkRank",
    starterCode: `function maximalNetworkRank(n, roads) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [4, [[0,1],[0,3],[1,2],[1,3]]],
        expected: 4,
        label: "nodes 0 and 1",
      },
      {
        input: [5, [[0,1],[0,3],[1,2],[1,3],[2,3],[2,4]]],
        expected: 5,
        label: "5 cities",
      },
      {
        input: [2, []],
        expected: 0,
        label: "no roads",
      },
      {
        input: [3, [[0,1],[1,2]]],
        expected: 2,
        label: "chain max rank 2",
      },
    ],
  },
  {
    id: "k-highest-ranked-items",
    title: "K Highest Ranked Items BFS",
    difficulty: "hard",
    category: "Graphs",
    description:
      "Level 14. Given an m x n grid where 0 = wall, 1 = empty, and values > 1 are items with that price, a start position [row, col], and pricing range [low, high], find the k closest items within the price range. Rank by: distance (BFS), then price, then row, then column. Return their coordinates.",
    examples: [
      "highestRankedKItems([[1,2,0,1],[1,3,0,1],[0,2,5,1]], [0,0,1], [2,5], 3) => [[0,1],[1,1],[2,1]]",
    ],
    constraints: [
      "1 <= m, n <= 100",
      "1 <= k <= m*n",
    ],
    functionName: "highestRankedKItems",
    starterCode: `function highestRankedKItems(grid, start, pricing, k) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[1,2,0,1],[1,3,0,1],[0,2,5,1]], [0,0], [2,5], 3],
        expected: [[0,1],[1,1],[2,1]],
        label: "3 items ranked",
      },
      {
        input: [[[1,2,0,1],[1,3,0,1],[0,2,5,1]], [2,2], [2,3], 2],
        expected: [[2,1],[1,1]],
        label: "start near items",
      },
      {
        input: [[[1,1,1],[1,1,1]], [0,0], [2,5], 3],
        expected: [],
        label: "no items in range",
      },
      {
        input: [[[2]], [0,0], [2,2], 1],
        expected: [[0,0]],
        label: "start is item",
      },
    ],
  },

  // ── MORE LEVEL 17-20 CHALLENGES ──────────────────────────
  {
    id: "min-cost-flow",
    title: "Minimum Cost Maximum Flow",
    difficulty: "hard",
    category: "Graphs",
    description:
      "Level 18. Given n nodes (0-indexed), edges with capacity and cost [u, v, capacity, cost], source s, and sink t, find the minimum cost to push maximum flow. Return [maxFlow, minCost].",
    examples: [
      "minCostMaxFlow(4, [[0,1,2,1],[0,2,1,4],[1,2,1,1],[1,3,1,2],[2,3,2,3]], 0, 3) => [2, 8]",
    ],
    constraints: [
      "2 <= n <= 50",
      "1 <= capacity, cost <= 100",
    ],
    functionName: "minCostMaxFlow",
    starterCode: `function minCostMaxFlow(n, edges, source, sink) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [4, [[0,1,2,1],[0,2,1,4],[1,2,1,1],[1,3,1,2],[2,3,2,3]], 0, 3],
        expected: [2, 8],
        label: "min cost max flow",
      },
      {
        input: [2, [[0,1,3,2]], 0, 1],
        expected: [3, 6],
        label: "single edge",
      },
      {
        input: [3, [[0,1,1,1],[0,2,1,5],[1,2,1,1]], 0, 2],
        expected: [2, 7],
        label: "two paths",
      },
      {
        input: [3, [[0,1,2,3],[1,2,2,4]], 0, 2],
        expected: [2, 14],
        label: "chain",
      },
    ],
  },
  {
    id: "hamiltonian-cycle",
    title: "Hamiltonian Cycle",
    difficulty: "hard",
    category: "Graphs",
    description:
      "Level 20-impossible. Given an undirected graph with n nodes (0-indexed) and edges, determine if a Hamiltonian cycle exists - a cycle that visits every node exactly once and returns to the start. Return true if such a cycle exists.",
    examples: [
      "hasHamiltonianCycle(4, [[0,1],[1,2],[2,3],[3,0],[0,2]]) => true",
      "hasHamiltonianCycle(4, [[0,1],[1,2],[2,3]]) => false",
    ],
    constraints: [
      "1 <= n <= 12",
      "0 <= edges.length <= n*(n-1)/2",
    ],
    functionName: "hasHamiltonianCycle",
    starterCode: `function hasHamiltonianCycle(n, edges) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [4, [[0,1],[1,2],[2,3],[3,0],[0,2]]],
        expected: true,
        label: "square with diagonal",
      },
      {
        input: [4, [[0,1],[1,2],[2,3]]],
        expected: false,
        label: "path no cycle",
      },
      {
        input: [3, [[0,1],[1,2],[2,0]]],
        expected: true,
        label: "triangle",
      },
      {
        input: [5, [[0,1],[1,2],[2,3],[3,4],[4,0]]],
        expected: true,
        label: "pentagon",
      },
      {
        input: [4, [[0,1],[0,2],[0,3]]],
        expected: false,
        label: "star no cycle",
      },
    ],
  },
];
