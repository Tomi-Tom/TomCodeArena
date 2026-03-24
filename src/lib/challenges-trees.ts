import type { Challenge } from "./challenges";

export const treeChallenges: Challenge[] = [
  // ── LEVEL 1 - BEGINNER ──────────────────────────────────
  {
    id: "tree-max-depth",
    title: "Maximum Depth of Binary Tree",
    difficulty: "easy",
    category: "Trees",
    description:
      "[Level 1-beginner] Given a binary tree represented as a BFS level-order array (null for missing nodes), return its maximum depth. The maximum depth is the number of nodes along the longest path from the root node down to the farthest leaf node.",
    examples: [
      "maxDepth([3,9,20,null,null,15,7]) => 3",
      "maxDepth([1,null,2]) => 2",
      "maxDepth([]) => 0",
    ],
    constraints: [
      "0 <= number of nodes <= 10000",
      "Tree is given as BFS level-order array with null for missing nodes",
    ],
    functionName: "maxDepth",
    starterCode: `function maxDepth(tree) {\n  // tree is a BFS level-order array, e.g. [3,9,20,null,null,15,7]\n  // Return the maximum depth of the binary tree\n}`,
    testCases: [
      { input: [[3, 9, 20, null, null, 15, 7]], expected: 3, label: "[3,9,20,null,null,15,7]" },
      { input: [[1, null, 2]], expected: 2, label: "[1,null,2]" },
      { input: [[]], expected: 0, label: "[] (empty tree)" },
      { input: [[1]], expected: 1, label: "[1] (single node)" },
      { input: [[1, 2, 3, 4, 5]], expected: 3, label: "[1,2,3,4,5]" },
    ],
  },
  {
    id: "tree-invert",
    title: "Invert Binary Tree",
    difficulty: "easy",
    category: "Trees",
    description:
      "[Level 1-beginner] Given a binary tree as a BFS level-order array, invert (mirror) the tree and return the result as a BFS level-order array. Swap every left node with its corresponding right node.",
    examples: [
      "invertTree([4,2,7,1,3,6,9]) => [4,7,2,9,6,3,1]",
      "invertTree([2,1,3]) => [2,3,1]",
    ],
    constraints: [
      "0 <= number of nodes <= 100",
      "Tree given as BFS array with null for missing nodes",
    ],
    functionName: "invertTree",
    starterCode: `function invertTree(tree) {\n  // Return the inverted tree as a BFS level-order array\n}`,
    testCases: [
      { input: [[4, 2, 7, 1, 3, 6, 9]], expected: [4, 7, 2, 9, 6, 3, 1], label: "[4,2,7,1,3,6,9]" },
      { input: [[2, 1, 3]], expected: [2, 3, 1], label: "[2,1,3]" },
      { input: [[]], expected: [], label: "[] (empty)" },
      { input: [[1]], expected: [1], label: "[1] (single node)" },
    ],
  },
  {
    id: "tree-same-tree",
    title: "Same Tree",
    difficulty: "easy",
    category: "Trees",
    description:
      "[Level 2-beginner] Given two binary trees as BFS level-order arrays, determine if they are structurally identical and have the same node values.",
    examples: [
      "isSameTree([1,2,3], [1,2,3]) => true",
      "isSameTree([1,2], [1,null,2]) => false",
    ],
    constraints: [
      "0 <= number of nodes <= 100",
      "Node values are integers",
    ],
    functionName: "isSameTree",
    starterCode: `function isSameTree(tree1, tree2) {\n  // Return true if both trees are identical\n}`,
    testCases: [
      { input: [[1, 2, 3], [1, 2, 3]], expected: true, label: "[1,2,3] vs [1,2,3]" },
      { input: [[1, 2], [1, null, 2]], expected: false, label: "[1,2] vs [1,null,2]" },
      { input: [[], []], expected: true, label: "both empty" },
      { input: [[1], [1]], expected: true, label: "single node same" },
      { input: [[1], [2]], expected: false, label: "single node different" },
    ],
  },
  {
    id: "tree-symmetric",
    title: "Symmetric Tree",
    difficulty: "easy",
    category: "Trees",
    description:
      "[Level 2-beginner] Given a binary tree as a BFS level-order array, check whether it is a mirror of itself (symmetric around its center).",
    examples: [
      "isSymmetric([1,2,2,3,4,4,3]) => true",
      "isSymmetric([1,2,2,null,3,null,3]) => false",
    ],
    constraints: [
      "0 <= number of nodes <= 1000",
    ],
    functionName: "isSymmetric",
    starterCode: `function isSymmetric(tree) {\n  // Return true if the tree is symmetric\n}`,
    testCases: [
      { input: [[1, 2, 2, 3, 4, 4, 3]], expected: true, label: "symmetric tree" },
      { input: [[1, 2, 2, null, 3, null, 3]], expected: false, label: "not symmetric" },
      { input: [[1]], expected: true, label: "single node" },
      { input: [[]], expected: true, label: "empty tree" },
    ],
  },

  // ── LEVEL 3 ──────────────────────────────────
  {
    id: "tree-count-nodes",
    title: "Count Nodes",
    difficulty: "easy",
    category: "Trees",
    description:
      "[Level 3-beginner] Given a binary tree as a BFS level-order array, return the total number of nodes in the tree. Null entries do not count as nodes.",
    examples: [
      "countNodes([1,2,3,4,5]) => 5",
      "countNodes([]) => 0",
    ],
    constraints: ["0 <= number of nodes <= 10000"],
    functionName: "countNodes",
    starterCode: `function countNodes(tree) {\n  // Return the total number of nodes\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5]], expected: 5, label: "[1,2,3,4,5]" },
      { input: [[]], expected: 0, label: "empty" },
      { input: [[1]], expected: 1, label: "single node" },
      { input: [[1, null, 2, null, null, null, 3]], expected: 3, label: "right-skewed" },
    ],
  },
  {
    id: "tree-sum-nodes",
    title: "Sum of All Nodes",
    difficulty: "easy",
    category: "Trees",
    description:
      "[Level 3-beginner] Given a binary tree as a BFS level-order array, return the sum of all node values.",
    examples: [
      "sumNodes([1,2,3]) => 6",
      "sumNodes([10,5,15]) => 30",
    ],
    constraints: ["Node values are integers", "0 <= nodes <= 10000"],
    functionName: "sumNodes",
    starterCode: `function sumNodes(tree) {\n  // Return the sum of all node values\n}`,
    testCases: [
      { input: [[1, 2, 3]], expected: 6, label: "[1,2,3]" },
      { input: [[10, 5, 15]], expected: 30, label: "[10,5,15]" },
      { input: [[]], expected: 0, label: "empty" },
      { input: [[42]], expected: 42, label: "single node" },
      { input: [[1, 2, 3, 4, 5, 6, 7]], expected: 28, label: "complete tree" },
    ],
  },

  // ── LEVEL 4 ──────────────────────────────────
  {
    id: "tree-is-leaf",
    title: "Count Leaf Nodes",
    difficulty: "easy",
    category: "Trees",
    description:
      "[Level 4-beginner] Given a binary tree as a BFS level-order array, return the number of leaf nodes. A leaf node is a node with no children.",
    examples: [
      "countLeaves([1,2,3,4,5]) => 3",
      "countLeaves([1]) => 1",
    ],
    constraints: ["0 <= number of nodes <= 10000"],
    functionName: "countLeaves",
    starterCode: `function countLeaves(tree) {\n  // Return the number of leaf nodes\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5]], expected: 3, label: "[1,2,3,4,5]" },
      { input: [[1]], expected: 1, label: "single node" },
      { input: [[]], expected: 0, label: "empty" },
      { input: [[1, 2, 3, 4, 5, 6, 7]], expected: 4, label: "complete tree" },
    ],
  },
  {
    id: "tree-height",
    title: "Tree Height",
    difficulty: "easy",
    category: "Trees",
    description:
      "[Level 4-beginner] Given a binary tree as a BFS level-order array, return its height. The height is the number of edges on the longest path from the root to a leaf. An empty tree has height -1, a single node has height 0.",
    examples: [
      "treeHeight([1,2,3,4,5]) => 2",
      "treeHeight([1]) => 0",
      "treeHeight([]) => -1",
    ],
    constraints: ["0 <= number of nodes <= 10000"],
    functionName: "treeHeight",
    starterCode: `function treeHeight(tree) {\n  // Return the height of the tree (edges on longest path)\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5]], expected: 2, label: "[1,2,3,4,5]" },
      { input: [[1]], expected: 0, label: "single node" },
      { input: [[]], expected: -1, label: "empty" },
      { input: [[1, null, 2, null, null, null, 3]], expected: 2, label: "right-skewed" },
    ],
  },

  // ── LEVEL 5 ──────────────────────────────────
  {
    id: "tree-level-order",
    title: "Level Order Traversal",
    difficulty: "easy",
    category: "Trees",
    description:
      "[Level 5-elementary] Given a binary tree as a BFS level-order array, return its level order traversal as an array of arrays, where each inner array contains the values at that level.",
    examples: [
      "levelOrder([3,9,20,null,null,15,7]) => [[3],[9,20],[15,7]]",
      "levelOrder([1]) => [[1]]",
    ],
    constraints: ["0 <= number of nodes <= 2000"],
    functionName: "levelOrder",
    starterCode: `function levelOrder(tree) {\n  // Return array of arrays, each containing values at that level\n}`,
    testCases: [
      { input: [[3, 9, 20, null, null, 15, 7]], expected: [[3], [9, 20], [15, 7]], label: "[3,9,20,null,null,15,7]" },
      { input: [[1]], expected: [[1]], label: "single node" },
      { input: [[]], expected: [], label: "empty" },
      { input: [[1, 2, 3, 4, 5, 6, 7]], expected: [[1], [2, 3], [4, 5, 6, 7]], label: "complete tree" },
    ],
  },
  {
    id: "tree-right-side-view",
    title: "Binary Tree Right Side View",
    difficulty: "easy",
    category: "Trees",
    description:
      "[Level 5-elementary] Given a binary tree as a BFS level-order array, return the values of the nodes you can see when looking at the tree from the right side (the last node at each level).",
    examples: [
      "rightSideView([1,2,3,null,5,null,4]) => [1,3,4]",
      "rightSideView([1,null,3]) => [1,3]",
    ],
    constraints: ["0 <= number of nodes <= 100"],
    functionName: "rightSideView",
    starterCode: `function rightSideView(tree) {\n  // Return array of rightmost node values at each level\n}`,
    testCases: [
      { input: [[1, 2, 3, null, 5, null, 4]], expected: [1, 3, 4], label: "[1,2,3,null,5,null,4]" },
      { input: [[1, null, 3]], expected: [1, 3], label: "[1,null,3]" },
      { input: [[]], expected: [], label: "empty" },
      { input: [[1]], expected: [1], label: "single node" },
    ],
  },

  // ── LEVEL 6 ──────────────────────────────────
  {
    id: "tree-zigzag-traversal",
    title: "Zigzag Level Order Traversal",
    difficulty: "easy",
    category: "Trees",
    description:
      "[Level 6-elementary] Given a binary tree as a BFS level-order array, return its zigzag level order traversal. The first level goes left-to-right, the second right-to-left, and so on alternating.",
    examples: [
      "zigzagOrder([3,9,20,null,null,15,7]) => [[3],[20,9],[15,7]]",
    ],
    constraints: ["0 <= number of nodes <= 2000"],
    functionName: "zigzagOrder",
    starterCode: `function zigzagOrder(tree) {\n  // Return zigzag level order traversal\n}`,
    testCases: [
      { input: [[3, 9, 20, null, null, 15, 7]], expected: [[3], [20, 9], [15, 7]], label: "standard tree" },
      { input: [[1]], expected: [[1]], label: "single node" },
      { input: [[]], expected: [], label: "empty" },
      { input: [[1, 2, 3, 4, 5, 6, 7]], expected: [[1], [3, 2], [4, 5, 6, 7]], label: "complete tree" },
    ],
  },
  {
    id: "tree-path-sum",
    title: "Path Sum",
    difficulty: "easy",
    category: "Trees",
    description:
      "[Level 6-elementary] Given a binary tree as a BFS level-order array and a target sum, determine if the tree has a root-to-leaf path such that adding up all the values along the path equals the target sum.",
    examples: [
      "hasPathSum([5,4,8,11,null,13,4,7,2,null,null,null,1], 22) => true",
      "hasPathSum([1,2,3], 5) => false",
    ],
    constraints: ["0 <= number of nodes <= 5000", "-1000 <= node value <= 1000"],
    functionName: "hasPathSum",
    starterCode: `function hasPathSum(tree, targetSum) {\n  // Return true if there is a root-to-leaf path with the given sum\n}`,
    testCases: [
      { input: [[5, 4, 8, 11, null, 13, 4, 7, 2, null, null, null, null, null, 1], 22], expected: true, label: "path 5->4->11->2" },
      { input: [[1, 2, 3], 5], expected: false, label: "no valid path" },
      { input: [[1, 2, 3], 4], expected: true, label: "path 1->3" },
      { input: [[], 0], expected: false, label: "empty tree" },
    ],
  },

  // ── LEVEL 7 ──────────────────────────────────
  {
    id: "tree-all-paths",
    title: "All Root-to-Leaf Paths",
    difficulty: "easy",
    category: "Trees",
    description:
      "[Level 7-elementary] Given a binary tree as a BFS level-order array, return all root-to-leaf paths. Each path should be represented as an array of node values.",
    examples: [
      "allPaths([1,2,3,null,5]) => [[1,2,5],[1,3]]",
    ],
    constraints: ["1 <= number of nodes <= 100"],
    functionName: "allPaths",
    starterCode: `function allPaths(tree) {\n  // Return array of all root-to-leaf paths\n}`,
    testCases: [
      { input: [[1, 2, 3, null, 5]], expected: [[1, 2, 5], [1, 3]], label: "[1,2,3,null,5]" },
      { input: [[1]], expected: [[1]], label: "single node" },
      { input: [[1, 2, 3]], expected: [[1, 2], [1, 3]], label: "[1,2,3]" },
      { input: [[1, 2, 3, 4, 5, 6, 7]], expected: [[1, 2, 4], [1, 2, 5], [1, 3, 6], [1, 3, 7]], label: "complete tree" },
    ],
  },
  {
    id: "tree-lowest-common-ancestor",
    title: "Lowest Common Ancestor",
    difficulty: "easy",
    category: "Trees",
    description:
      "[Level 7-elementary] Given a binary tree as a BFS level-order array and two node values p and q, find the value of their lowest common ancestor (LCA). The LCA is the deepest node that is an ancestor of both p and q (a node can be an ancestor of itself).",
    examples: [
      "lowestCommonAncestor([3,5,1,6,2,0,8,null,null,7,4], 5, 1) => 3",
      "lowestCommonAncestor([3,5,1,6,2,0,8,null,null,7,4], 5, 4) => 5",
    ],
    constraints: ["All node values are unique", "p and q exist in the tree"],
    functionName: "lowestCommonAncestor",
    starterCode: `function lowestCommonAncestor(tree, p, q) {\n  // Return the value of the lowest common ancestor of nodes p and q\n}`,
    testCases: [
      { input: [[3, 5, 1, 6, 2, 0, 8, null, null, 7, 4], 5, 1], expected: 3, label: "LCA of 5 and 1" },
      { input: [[3, 5, 1, 6, 2, 0, 8, null, null, 7, 4], 5, 4], expected: 5, label: "LCA of 5 and 4" },
      { input: [[1, 2, 3], 2, 3], expected: 1, label: "LCA of 2 and 3" },
      { input: [[1, 2], 1, 2], expected: 1, label: "LCA is root" },
    ],
  },

  // ── LEVEL 8 ──────────────────────────────────
  {
    id: "tree-validate-bst",
    title: "Validate Binary Search Tree",
    difficulty: "medium",
    category: "Trees",
    description:
      "[Level 8-intermediate] Given a binary tree as a BFS level-order array, determine if it is a valid binary search tree (BST). In a valid BST, for each node: all values in the left subtree are strictly less, and all values in the right subtree are strictly greater.",
    examples: [
      "isValidBST([2,1,3]) => true",
      "isValidBST([5,1,4,null,null,3,6]) => false",
    ],
    constraints: ["1 <= number of nodes <= 10000"],
    functionName: "isValidBST",
    starterCode: `function isValidBST(tree) {\n  // Return true if the tree is a valid BST\n}`,
    testCases: [
      { input: [[2, 1, 3]], expected: true, label: "[2,1,3]" },
      { input: [[5, 1, 4, null, null, 3, 6]], expected: false, label: "[5,1,4,null,null,3,6]" },
      { input: [[1]], expected: true, label: "single node" },
      { input: [[5, 4, 6, null, null, 3, 7]], expected: false, label: "invalid: 3 < 5 in right subtree" },
      { input: [[10, 5, 15, null, null, 6, 20]], expected: false, label: "invalid: 6 < 10 in right subtree" },
    ],
  },
  {
    id: "tree-sorted-array-to-bst",
    title: "Sorted Array to BST",
    difficulty: "medium",
    category: "Trees",
    description:
      "[Level 8-intermediate] Given an integer array sorted in ascending order, convert it to a height-balanced binary search tree. Return the tree as a BFS level-order array. A height-balanced BST is one where the depth of the two subtrees of every node never differs by more than one. Choose the left middle element as root when the array length is even.",
    examples: [
      "sortedArrayToBST([-10,-3,0,5,9]) => [0,-10,5,null,-3,null,9]",
      "sortedArrayToBST([1,3]) => [1,null,3]",
    ],
    constraints: ["1 <= length of input array <= 10000", "Array is sorted in ascending order"],
    functionName: "sortedArrayToBST",
    starterCode: `function sortedArrayToBST(nums) {\n  // Return a height-balanced BST as BFS level-order array\n}`,
    testCases: [
      { input: [[-10, -3, 0, 5, 9]], expected: [0, -10, 5, null, -3, null, 9], label: "[-10,-3,0,5,9]" },
      { input: [[1, 3]], expected: [1, null, 3], label: "[1,3]" },
      { input: [[1]], expected: [1], label: "single element" },
      { input: [[1, 2, 3, 4, 5, 6, 7]], expected: [4, 2, 6, 1, 3, 5, 7], label: "[1,2,3,4,5,6,7]" },
    ],
  },

  // ── LEVEL 9 ──────────────────────────────────
  {
    id: "tree-serialize-deserialize",
    title: "Serialize and Deserialize Binary Tree",
    difficulty: "medium",
    category: "Trees",
    description:
      "[Level 9-intermediate] Implement two functions: serialize converts a binary tree (given as BFS array) into a string, and deserialize converts the string back into the BFS array. The round-trip must be lossless: deserialize(serialize(tree)) must equal tree. Return an array [serialized_string, deserialized_array].",
    examples: [
      'serializeDeserialize([1,2,3,null,null,4,5]) => ["1,2,3,null,null,4,5", [1,2,3,null,null,4,5]]',
    ],
    constraints: ["0 <= number of nodes <= 10000"],
    functionName: "serializeDeserialize",
    starterCode: `function serializeDeserialize(tree) {\n  // Serialize tree to string, then deserialize back\n  // Return [serializedString, deserializedArray]\n}`,
    testCases: [
      { input: [[1, 2, 3, null, null, 4, 5]], expected: ["1,2,3,null,null,4,5", [1, 2, 3, null, null, 4, 5]], label: "standard tree" },
      { input: [[]], expected: ["", []], label: "empty tree" },
      { input: [[1]], expected: ["1", [1]], label: "single node" },
      { input: [[1, 2, null]], expected: ["1,2,null", [1, 2, null]], label: "left child only" },
    ],
  },
  {
    id: "tree-flatten-to-linked-list",
    title: "Flatten Binary Tree to Linked List",
    difficulty: "medium",
    category: "Trees",
    description:
      "[Level 9-intermediate] Given a binary tree as a BFS level-order array, flatten it to a linked list in-place following pre-order traversal. Return the result as a BFS array where each node only has a right child (left is always null). The result should be an array of values in pre-order.",
    examples: [
      "flattenTree([1,2,5,3,4,null,6]) => [1,2,3,4,5,6]",
      "flattenTree([]) => []",
    ],
    constraints: ["0 <= number of nodes <= 2000"],
    functionName: "flattenTree",
    starterCode: `function flattenTree(tree) {\n  // Return pre-order traversal as flat array of values\n}`,
    testCases: [
      { input: [[1, 2, 5, 3, 4, null, 6]], expected: [1, 2, 3, 4, 5, 6], label: "[1,2,5,3,4,null,6]" },
      { input: [[]], expected: [], label: "empty" },
      { input: [[1]], expected: [1], label: "single node" },
      { input: [[1, 2, 3]], expected: [1, 2, 3], label: "[1,2,3]" },
    ],
  },

  // ── LEVEL 10 ──────────────────────────────────
  {
    id: "tree-construct-preorder-inorder",
    title: "Construct Tree from Preorder and Inorder",
    difficulty: "medium",
    category: "Trees",
    description:
      "[Level 10-intermediate] Given preorder and inorder traversal arrays of a binary tree, construct the tree and return it as a BFS level-order array. All values are unique.",
    examples: [
      "buildTree([3,9,20,15,7], [9,3,15,20,7]) => [3,9,20,null,null,15,7]",
    ],
    constraints: [
      "1 <= length <= 3000",
      "All values are unique",
      "Inorder and preorder are valid traversals of the same tree",
    ],
    functionName: "buildTree",
    starterCode: `function buildTree(preorder, inorder) {\n  // Construct tree and return as BFS level-order array\n}`,
    testCases: [
      { input: [[3, 9, 20, 15, 7], [9, 3, 15, 20, 7]], expected: [3, 9, 20, null, null, 15, 7], label: "standard tree" },
      { input: [[1], [1]], expected: [1], label: "single node" },
      { input: [[1, 2], [2, 1]], expected: [1, 2], label: "two nodes left" },
      { input: [[1, 2, 3], [2, 1, 3]], expected: [1, 2, 3], label: "[1,2,3]" },
    ],
  },
  {
    id: "tree-kth-smallest-bst",
    title: "Kth Smallest Element in BST",
    difficulty: "medium",
    category: "Trees",
    description:
      "[Level 10-intermediate] Given a BST as a BFS level-order array and an integer k, return the kth smallest element (1-indexed) in the BST.",
    examples: [
      "kthSmallest([3,1,4,null,2], 1) => 1",
      "kthSmallest([5,3,6,2,4,null,null,1], 3) => 3",
    ],
    constraints: ["1 <= k <= number of nodes <= 10000"],
    functionName: "kthSmallest",
    starterCode: `function kthSmallest(tree, k) {\n  // Return the kth smallest element in the BST\n}`,
    testCases: [
      { input: [[3, 1, 4, null, 2], 1], expected: 1, label: "k=1" },
      { input: [[5, 3, 6, 2, 4, null, null, 1], 3], expected: 3, label: "k=3" },
      { input: [[1], 1], expected: 1, label: "single node k=1" },
      { input: [[3, 1, 4, null, 2], 4], expected: 4, label: "k=4" },
    ],
  },

  // ── LEVEL 11 ──────────────────────────────────
  {
    id: "tree-diameter",
    title: "Diameter of Binary Tree",
    difficulty: "medium",
    category: "Trees",
    description:
      "[Level 11-intermediate] Given a binary tree as a BFS level-order array, return its diameter. The diameter is the length (number of edges) of the longest path between any two nodes in the tree. This path may or may not pass through the root.",
    examples: [
      "treeDiameter([1,2,3,4,5]) => 3",
      "treeDiameter([1,2]) => 1",
    ],
    constraints: ["1 <= number of nodes <= 10000"],
    functionName: "treeDiameter",
    starterCode: `function treeDiameter(tree) {\n  // Return the diameter (longest path in edges)\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5]], expected: 3, label: "[1,2,3,4,5]" },
      { input: [[1, 2]], expected: 1, label: "[1,2]" },
      { input: [[1]], expected: 0, label: "single node" },
      { input: [[1, 2, 3, 4, null, null, null, 5]], expected: 3, label: "left-heavy tree" },
    ],
  },
  {
    id: "tree-max-path-sum",
    title: "Binary Tree Maximum Path Sum",
    difficulty: "medium",
    category: "Trees",
    description:
      "[Level 11-intermediate] Given a binary tree as a BFS level-order array, find the maximum path sum. A path is any sequence of nodes from some starting node to any node in the tree along the parent-child connections. The path must contain at least one node and does not need to go through the root.",
    examples: [
      "maxPathSum([1,2,3]) => 6",
      "maxPathSum([-10,9,20,null,null,15,7]) => 42",
    ],
    constraints: ["1 <= number of nodes <= 30000", "-1000 <= node value <= 1000"],
    functionName: "maxPathSum",
    starterCode: `function maxPathSum(tree) {\n  // Return the maximum path sum\n}`,
    testCases: [
      { input: [[1, 2, 3]], expected: 6, label: "[1,2,3]" },
      { input: [[-10, 9, 20, null, null, 15, 7]], expected: 42, label: "[-10,9,20,null,null,15,7]" },
      { input: [[-3]], expected: -3, label: "single negative" },
      { input: [[2, -1, -2]], expected: 2, label: "root only path" },
    ],
  },

  // ── LEVEL 12 ──────────────────────────────────
  {
    id: "tree-vertical-order",
    title: "Vertical Order Traversal",
    difficulty: "medium",
    category: "Trees",
    description:
      "[Level 12-intermediate] Given a binary tree as a BFS level-order array, return its vertical order traversal. For each column (root is column 0, left child is column-1, right child is column+1), list the node values from top to bottom. If two nodes are in the same row and column, sort them by value. Return an array of columns from leftmost to rightmost.",
    examples: [
      "verticalOrder([3,9,20,null,null,15,7]) => [[9],[3,15],[20],[7]]",
      "verticalOrder([1,2,3,4,5,6,7]) => [[4],[2],[1,5,6],[3],[7]]",
    ],
    constraints: ["1 <= number of nodes <= 1000"],
    functionName: "verticalOrder",
    starterCode: `function verticalOrder(tree) {\n  // Return vertical order traversal as array of columns\n}`,
    testCases: [
      { input: [[3, 9, 20, null, null, 15, 7]], expected: [[9], [3, 15], [20], [7]], label: "standard tree" },
      { input: [[1, 2, 3, 4, 5, 6, 7]], expected: [[4], [2], [1, 5, 6], [3], [7]], label: "complete tree" },
      { input: [[1]], expected: [[1]], label: "single node" },
      { input: [[1, 2, 3, 4, 6, 5, 7]], expected: [[4], [2], [1, 5, 6], [3], [7]], label: "same position sorted" },
    ],
  },
  {
    id: "tree-inorder-traversal",
    title: "Binary Tree Inorder Traversal",
    difficulty: "medium",
    category: "Trees",
    description:
      "[Level 12-intermediate] Given a binary tree as a BFS level-order array, return the inorder traversal (left, root, right) of its node values. Implement it iteratively using a stack (no recursion).",
    examples: [
      "inorderTraversal([1,null,2,null,null,3]) => [1,3,2]",
      "inorderTraversal([1,2,3,4,5]) => [4,2,5,1,3]",
    ],
    constraints: ["0 <= number of nodes <= 100"],
    functionName: "inorderTraversal",
    starterCode: `function inorderTraversal(tree) {\n  // Return inorder traversal using iterative approach (stack)\n}`,
    testCases: [
      { input: [[1, null, 2, null, null, 3]], expected: [1, 3, 2], label: "[1,null,2,null,null,3]" },
      { input: [[1, 2, 3, 4, 5]], expected: [4, 2, 5, 1, 3], label: "[1,2,3,4,5]" },
      { input: [[]], expected: [], label: "empty" },
      { input: [[1]], expected: [1], label: "single node" },
    ],
  },

  // ── LEVEL 13 ──────────────────────────────────
  {
    id: "tree-binary-tree-cameras",
    title: "Binary Tree Cameras",
    difficulty: "hard",
    category: "Trees",
    description:
      "[Level 13-advanced] Given a binary tree as a BFS level-order array, you need to install cameras on the tree nodes so that every node is monitored. A camera at a node can monitor its parent, itself, and its immediate children. Return the minimum number of cameras needed to monitor all nodes.",
    examples: [
      "minCameraCover([0,0,null,0,0]) => 1",
      "minCameraCover([0,0,null,0,null,0,null,null,null,0]) => 2",
    ],
    constraints: ["1 <= number of nodes <= 1000", "Node values are 0 (placeholder)"],
    functionName: "minCameraCover",
    starterCode: `function minCameraCover(tree) {\n  // Return minimum number of cameras to monitor all nodes\n}`,
    testCases: [
      { input: [[0, 0, null, 0, 0]], expected: 1, label: "4 nodes, 1 camera" },
      { input: [[0]], expected: 1, label: "single node" },
      { input: [[0, 0, 0]], expected: 1, label: "root with 2 children" },
      { input: [[0, 0, null, 0, null, 0]], expected: 2, label: "left chain of 4" },
    ],
  },
  {
    id: "tree-distribute-coins",
    title: "Distribute Coins in Binary Tree",
    difficulty: "hard",
    category: "Trees",
    description:
      "[Level 13-advanced] Given a binary tree where each node has a number of coins (given as BFS level-order array), and there are n coins total for n nodes, find the minimum number of moves to distribute coins so each node has exactly one coin. Each move transfers one coin between parent and child.",
    examples: [
      "distributeCoins([3,0,0]) => 2",
      "distributeCoins([0,3,0]) => 3",
    ],
    constraints: ["1 <= n <= 100", "Total coins equals number of nodes"],
    functionName: "distributeCoins",
    starterCode: `function distributeCoins(tree) {\n  // Return minimum number of moves\n}`,
    testCases: [
      { input: [[3, 0, 0]], expected: 2, label: "[3,0,0]" },
      { input: [[0, 3, 0]], expected: 3, label: "[0,3,0]" },
      { input: [[1, 0, 2]], expected: 2, label: "[1,0,2]" },
      { input: [[1]], expected: 0, label: "single node" },
    ],
  },

  // ── LEVEL 14 ──────────────────────────────────
  {
    id: "tree-count-complete-nodes",
    title: "Count Complete Tree Nodes (O(log^2 n))",
    difficulty: "hard",
    category: "Trees",
    description:
      "[Level 14-advanced] Given a complete binary tree as a BFS level-order array, count the number of nodes. You should achieve O(log^2 n) time by comparing the heights of left and right subtrees: if they are equal, the left subtree is perfect; otherwise the right subtree is perfect (one level shorter).",
    examples: [
      "countCompleteNodes([1,2,3,4,5,6]) => 6",
      "countCompleteNodes([]) => 0",
    ],
    constraints: [
      "The tree is complete (all levels full except possibly the last, which is filled from left)",
      "0 <= n <= 50000",
    ],
    functionName: "countCompleteNodes",
    starterCode: `function countCompleteNodes(tree) {\n  // Count nodes in O(log^2 n) by comparing subtree heights\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5, 6]], expected: 6, label: "6 nodes" },
      { input: [[]], expected: 0, label: "empty" },
      { input: [[1]], expected: 1, label: "single node" },
      { input: [[1, 2, 3, 4, 5, 6, 7]], expected: 7, label: "perfect tree 7 nodes" },
      { input: [[1, 2, 3, 4]], expected: 4, label: "4 nodes" },
    ],
  },
  {
    id: "tree-recover-bst",
    title: "Recover Binary Search Tree",
    difficulty: "hard",
    category: "Trees",
    description:
      "[Level 14-advanced] Two elements of a BST (given as BFS level-order array) are swapped by mistake. Recover the BST by finding the two swapped values and return them sorted as [smaller, larger].",
    examples: [
      "recoverBST([1,3,null,null,2]) => [1,3]",
      "recoverBST([3,1,4,null,null,2]) => [2,3]",
    ],
    constraints: ["The tree has exactly two nodes swapped", "2 <= nodes <= 1000"],
    functionName: "recoverBST",
    starterCode: `function recoverBST(tree) {\n  // Find the two swapped values, return them sorted as [smaller, larger]\n}`,
    testCases: [
      { input: [[1, 3, null, null, 2]], expected: [1, 3], label: "swap 1 and 3" },
      { input: [[3, 1, 4, null, null, 2]], expected: [2, 3], label: "swap 2 and 3" },
      { input: [[2, 1]], expected: [1, 2], label: "two nodes swapped" },
      { input: [[5, 3, 9, null, null, 2, 7]], expected: [2, 5], label: "non-adjacent swap" },
    ],
  },

  // ── LEVEL 15 ──────────────────────────────────
  {
    id: "tree-boundary-traversal",
    title: "Boundary Traversal",
    difficulty: "hard",
    category: "Trees",
    description:
      "[Level 15-hard] Given a binary tree as a BFS level-order array, return its boundary traversal. The boundary includes: (1) the root, (2) the left boundary (leftmost nodes going down, excluding leaves), (3) all leaves from left to right, (4) the right boundary (rightmost nodes going up, excluding leaves). No duplicates.",
    examples: [
      "boundaryTraversal([1,2,3,4,5,6,7,null,null,8,9,null,null,null,null]) => [1,2,4,8,9,6,7,3]",
    ],
    constraints: ["1 <= number of nodes <= 10000"],
    functionName: "boundaryTraversal",
    starterCode: `function boundaryTraversal(tree) {\n  // Return boundary traversal as array of values\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5, 6, 7]], expected: [1, 2, 4, 5, 6, 7, 3], label: "complete tree" },
      { input: [[1]], expected: [1], label: "single node" },
      { input: [[1, 2, null, 3]], expected: [1, 2, 3], label: "left only" },
      { input: [[1, null, 2, null, null, null, 3]], expected: [1, 3, 2], label: "right only" },
    ],
  },
  {
    id: "tree-morris-traversal",
    title: "Morris Inorder Traversal",
    difficulty: "hard",
    category: "Trees",
    description:
      "[Level 15-hard] Implement Morris inorder traversal. Given a binary tree as a BFS level-order array, return its inorder traversal using the Morris traversal algorithm (O(1) space, no recursion, no stack). The key idea is to create temporary threaded links from inorder predecessor to the current node.",
    examples: [
      "morrisInorder([1,2,3,4,5]) => [4,2,5,1,3]",
      "morrisInorder([1,null,2,null,null,3]) => [1,3,2]",
    ],
    constraints: ["0 <= number of nodes <= 10000"],
    functionName: "morrisInorder",
    starterCode: `function morrisInorder(tree) {\n  // Return inorder traversal using Morris algorithm (O(1) space)\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5]], expected: [4, 2, 5, 1, 3], label: "[1,2,3,4,5]" },
      { input: [[1, null, 2, null, null, 3]], expected: [1, 3, 2], label: "[1,null,2,null,null,3]" },
      { input: [[]], expected: [], label: "empty" },
      { input: [[1]], expected: [1], label: "single node" },
      { input: [[5, 3, 7, 2, 4, 6, 8]], expected: [2, 3, 4, 5, 6, 7, 8], label: "BST inorder" },
    ],
  },

  // ── LEVEL 16 ──────────────────────────────────
  {
    id: "tree-max-width",
    title: "Maximum Width of Binary Tree",
    difficulty: "hard",
    category: "Trees",
    description:
      "[Level 16-hard] Given a binary tree as a BFS level-order array, return the maximum width of the tree. The width of a level is defined as the distance between the leftmost and rightmost non-null nodes (including null nodes in between). Use 1-based indexing where root is 1, left child of node i is 2i, right child is 2i+1.",
    examples: [
      "maxWidth([1,3,2,5,3,null,9]) => 4",
      "maxWidth([1,3,null,5,3]) => 2",
    ],
    constraints: ["1 <= number of nodes <= 3000"],
    functionName: "maxWidth",
    starterCode: `function maxWidth(tree) {\n  // Return the maximum width of the tree\n}`,
    testCases: [
      { input: [[1, 3, 2, 5, 3, null, 9]], expected: 4, label: "width 4" },
      { input: [[1, 3, null, 5, 3]], expected: 2, label: "width 2" },
      { input: [[1]], expected: 1, label: "single node" },
      { input: [[1, 2, 3, 4, null, null, 5]], expected: 4, label: "width with gaps" },
    ],
  },
  {
    id: "tree-sum-root-to-leaf-numbers",
    title: "Sum Root to Leaf Numbers",
    difficulty: "hard",
    category: "Trees",
    description:
      "[Level 16-hard] Given a binary tree as a BFS level-order array where each node contains a single digit (0-9), each root-to-leaf path represents a number (e.g., path 1->2->3 represents 123). Return the total sum of all root-to-leaf numbers.",
    examples: [
      "sumNumbers([1,2,3]) => 25 (12 + 13)",
      "sumNumbers([4,9,0,5,1]) => 1026 (495 + 491 + 40)",
    ],
    constraints: ["1 <= nodes <= 1000", "0 <= node value <= 9"],
    functionName: "sumNumbers",
    starterCode: `function sumNumbers(tree) {\n  // Return sum of all root-to-leaf numbers\n}`,
    testCases: [
      { input: [[1, 2, 3]], expected: 25, label: "12 + 13 = 25" },
      { input: [[4, 9, 0, 5, 1]], expected: 1026, label: "495 + 491 + 40 = 1026" },
      { input: [[1]], expected: 1, label: "single digit" },
      { input: [[5, 3, 7]], expected: 110, label: "53 + 57 = 110" },
    ],
  },

  // ── LEVEL 17 ──────────────────────────────────
  {
    id: "tree-segment-tree",
    title: "Segment Tree: Range Sum Query",
    difficulty: "hard",
    category: "Trees",
    description:
      "[Level 17-expert] Implement a segment tree that supports two operations on an integer array: (1) update(index, value) sets the element at index, (2) querySum(left, right) returns the sum of elements from index left to right inclusive. Given an initial array and a list of operations, return an array of results for each query operation. Operations are formatted as [type, arg1, arg2] where type is 'update' or 'query'.",
    examples: [
      "segmentTree([1,3,5,7,9,11], [['query',1,3],['update',1,10],['query',1,3]]) => [15,22]",
    ],
    constraints: [
      "1 <= array length <= 30000",
      "0 <= index < array length",
      "Each operation is ['update',i,val] or ['query',l,r]",
    ],
    functionName: "segmentTree",
    starterCode: `function segmentTree(nums, operations) {\n  // Build segment tree, process operations, return query results\n}`,
    testCases: [
      { input: [[1, 3, 5, 7, 9, 11], [["query", 1, 3], ["update", 1, 10], ["query", 1, 3]]], expected: [15, 22], label: "basic operations" },
      { input: [[1, 2, 3], [["query", 0, 2]]], expected: [6], label: "single query" },
      { input: [[5], [["query", 0, 0], ["update", 0, 10], ["query", 0, 0]]], expected: [5, 10], label: "single element" },
      { input: [[1, 2, 3, 4, 5], [["query", 0, 4], ["update", 2, 10], ["query", 0, 4], ["query", 2, 2]]], expected: [15, 22, 10], label: "multiple queries" },
    ],
  },
  {
    id: "tree-segment-tree-min",
    title: "Segment Tree: Range Minimum Query",
    difficulty: "hard",
    category: "Trees",
    description:
      "[Level 17-expert] Implement a segment tree that supports range minimum queries and point updates. Given an initial array and a list of operations [type, arg1, arg2], return results for each 'query' operation. 'update' sets array[arg1] = arg2. 'query' returns the minimum in range [arg1, arg2].",
    examples: [
      "segmentTreeMin([2,5,1,4,9,3], [['query',0,5],['update',2,7],['query',0,5]]) => [1,2]",
    ],
    constraints: ["1 <= array length <= 30000"],
    functionName: "segmentTreeMin",
    starterCode: `function segmentTreeMin(nums, operations) {\n  // Build segment tree for range minimum queries\n}`,
    testCases: [
      { input: [[2, 5, 1, 4, 9, 3], [["query", 0, 5], ["update", 2, 7], ["query", 0, 5]]], expected: [1, 2], label: "min query with update" },
      { input: [[3, 1, 4, 1, 5], [["query", 0, 4], ["query", 2, 4]]], expected: [1, 1], label: "two queries" },
      { input: [[10], [["query", 0, 0]]], expected: [10], label: "single element" },
      { input: [[5, 3, 8, 1], [["update", 3, 10], ["query", 0, 3], ["query", 2, 3]]], expected: [3, 8], label: "update then query" },
    ],
  },

  // ── LEVEL 18 ──────────────────────────────────
  {
    id: "tree-persistent-array",
    title: "Persistent Array (Versioned Updates)",
    difficulty: "hard",
    category: "Trees",
    description:
      "[Level 18-expert] Simulate a persistent data structure. Given an initial array, process a list of operations: ['set', version, index, value] creates a new version based on the given version with array[index]=value, ['get', version, index] returns the value at index in that version. Version 0 is the initial array. Return results of all 'get' operations.",
    examples: [
      "persistentArray([1,2,3], [['set',0,1,10],['get',0,1],['get',1,1]]) => [2,10]",
    ],
    constraints: ["1 <= array length <= 1000", "Operations are valid"],
    functionName: "persistentArray",
    starterCode: `function persistentArray(initial, operations) {\n  // Simulate persistent array, return results of 'get' operations\n}`,
    testCases: [
      { input: [[1, 2, 3], [["set", 0, 1, 10], ["get", 0, 1], ["get", 1, 1]]], expected: [2, 10], label: "basic versioning" },
      { input: [[5], [["get", 0, 0], ["set", 0, 0, 9], ["get", 0, 0], ["get", 1, 0]]], expected: [5, 5, 9], label: "original preserved" },
      { input: [[1, 2], [["set", 0, 0, 3], ["set", 1, 1, 4], ["get", 0, 0], ["get", 1, 0], ["get", 2, 1]]], expected: [1, 3, 4], label: "chained versions" },
      { input: [[10, 20, 30], [["set", 0, 2, 99], ["set", 0, 0, 88], ["get", 1, 2], ["get", 2, 0], ["get", 0, 0]]], expected: [99, 88, 10], label: "branching versions" },
    ],
  },
  {
    id: "tree-trie-implementation",
    title: "Trie (Prefix Tree) Implementation",
    difficulty: "hard",
    category: "Trees",
    description:
      "[Level 18-expert] Implement a Trie (prefix tree). Given a list of operations: ['insert', word], ['search', word] (exact match), and ['startsWith', prefix], process them and return results for 'search' and 'startsWith' operations as booleans.",
    examples: [
      `trieOps([['insert','apple'],['search','apple'],['search','app'],['startsWith','app'],['insert','app'],['search','app']]) => [true,false,true,true]`,
    ],
    constraints: ["1 <= length of each word <= 2000", "Words consist of lowercase letters"],
    functionName: "trieOps",
    starterCode: `function trieOps(operations) {\n  // Implement trie and process operations\n  // Return results of 'search' and 'startsWith' operations\n}`,
    testCases: [
      { input: [[["insert", "apple"], ["search", "apple"], ["search", "app"], ["startsWith", "app"], ["insert", "app"], ["search", "app"]]], expected: [true, false, true, true], label: "standard trie ops" },
      { input: [[["search", "hello"]]], expected: [false], label: "search empty trie" },
      { input: [[["insert", "a"], ["insert", "ab"], ["search", "a"], ["search", "ab"], ["startsWith", "a"]]], expected: [true, true, true], label: "prefix handling" },
      { input: [[["insert", "abc"], ["startsWith", "abd"], ["startsWith", "ab"]]], expected: [false, true], label: "prefix matching" },
    ],
  },

  // ── LEVEL 19 ──────────────────────────────────
  {
    id: "tree-heavy-light-decomposition",
    title: "Heavy-Light Decomposition: Path Queries",
    difficulty: "hard",
    category: "Trees",
    description:
      "[Level 19-master] Simulate Heavy-Light Decomposition on a tree. Given n nodes, edges as [u,v] pairs, node values, and path queries [u,v] asking for the maximum value on the path from u to v, return the results. Nodes are 0-indexed. The tree is rooted at node 0.",
    examples: [
      "hldPathMax(5, [[0,1],[0,2],[1,3],[1,4]], [1,5,3,2,4], [[3,4],[2,4]]) => [5,5]",
    ],
    constraints: ["1 <= n <= 10000", "Tree is connected and acyclic"],
    functionName: "hldPathMax",
    starterCode: `function hldPathMax(n, edges, values, queries) {\n  // Return max value on each queried path\n}`,
    testCases: [
      { input: [5, [[0, 1], [0, 2], [1, 3], [1, 4]], [1, 5, 3, 2, 4], [[3, 4], [2, 4]]], expected: [5, 5], label: "5-node tree" },
      { input: [3, [[0, 1], [1, 2]], [10, 20, 30], [[0, 2]]], expected: [30], label: "chain of 3" },
      { input: [1, [], [42], [[0, 0]]], expected: [42], label: "single node" },
      { input: [4, [[0, 1], [0, 2], [0, 3]], [1, 2, 3, 4], [[1, 2], [1, 3], [2, 3]]], expected: [2, 4, 4], label: "star graph" },
    ],
  },
  {
    id: "tree-centroid-decomposition",
    title: "Centroid Decomposition",
    difficulty: "hard",
    category: "Trees",
    description:
      "[Level 19-master] Given a tree with n nodes (0-indexed) and edges as [u,v] pairs, compute the centroid decomposition. Return the parent array of the centroid decomposition tree, where parent[root] = -1. The centroid of a tree is the node whose removal results in no remaining component having more than n/2 nodes.",
    examples: [
      "centroidDecomp(5, [[0,1],[1,2],[2,3],[3,4]]) => [-1,2,null,2,null] (centroid=2, with subtrees handled recursively)",
    ],
    constraints: ["1 <= n <= 10000", "Tree is connected"],
    functionName: "centroidDecomp",
    starterCode: `function centroidDecomp(n, edges) {\n  // Return parent array of centroid decomposition tree\n  // parent[centroid_root] = -1\n}`,
    testCases: [
      { input: [1, []], expected: [-1], label: "single node" },
      { input: [2, [[0, 1]]], expected: [-1, 0], label: "two nodes" },
      { input: [3, [[0, 1], [1, 2]]], expected: [1, -1, 1], label: "chain of 3" },
      { input: [5, [[0, 1], [1, 2], [2, 3], [3, 4]]], expected: [1, 2, -1, 2, 3], label: "chain of 5" },
    ],
  },

  // ── LEVEL 20 ──────────────────────────────────
  {
    id: "tree-euler-tour-range-sum",
    title: "Euler Tour with Range Sum Queries",
    difficulty: "hard",
    category: "Trees",
    description:
      "[Level 20-impossible] Given a rooted tree (root=0) with n nodes, edges [u,v], node values, and queries: ['update', node, value] updates a node's value, ['subtreeSum', node] returns the sum of all values in the subtree rooted at that node. Use Euler tour to flatten the tree, then a Fenwick/BIT tree for efficient queries. Return results of all 'subtreeSum' queries.",
    examples: [
      "eulerTourRangeSum(5, [[0,1],[0,2],[1,3],[1,4]], [1,2,3,4,5], [['subtreeSum',0],['subtreeSum',1],['update',3,10],['subtreeSum',1]]) => [15,11,17]",
    ],
    constraints: ["1 <= n <= 100000"],
    functionName: "eulerTourRangeSum",
    starterCode: `function eulerTourRangeSum(n, edges, values, queries) {\n  // Build Euler tour, use BIT for range queries\n  // Return results of 'subtreeSum' queries\n}`,
    testCases: [
      { input: [5, [[0, 1], [0, 2], [1, 3], [1, 4]], [1, 2, 3, 4, 5], [["subtreeSum", 0], ["subtreeSum", 1], ["update", 3, 10], ["subtreeSum", 1]]], expected: [15, 11, 17], label: "5-node tree" },
      { input: [1, [], [42], [["subtreeSum", 0]]], expected: [42], label: "single node" },
      { input: [3, [[0, 1], [0, 2]], [10, 20, 30], [["subtreeSum", 0], ["subtreeSum", 1], ["subtreeSum", 2]]], expected: [60, 20, 30], label: "star with 3 nodes" },
      { input: [4, [[0, 1], [1, 2], [2, 3]], [1, 1, 1, 1], [["subtreeSum", 0], ["update", 2, 5], ["subtreeSum", 0], ["subtreeSum", 2]]], expected: [4, 8, 6], label: "chain with update" },
    ],
  },
  {
    id: "tree-euler-tour-lca",
    title: "Euler Tour LCA with Sparse Table",
    difficulty: "hard",
    category: "Trees",
    description:
      "[Level 20-impossible] Given a rooted tree (root=0) with n nodes and edges [u,v], preprocess it using Euler Tour + Sparse Table for O(1) Lowest Common Ancestor queries. Given a list of queries [u,v], return the LCA for each.",
    examples: [
      "eulerTourLCA(5, [[0,1],[0,2],[1,3],[1,4]], [[3,4],[3,2],[1,2]]) => [1,0,0]",
    ],
    constraints: ["1 <= n <= 100000", "Queries are valid node pairs"],
    functionName: "eulerTourLCA",
    starterCode: `function eulerTourLCA(n, edges, queries) {\n  // Build Euler Tour + Sparse Table for O(1) LCA\n  // Return array of LCA results\n}`,
    testCases: [
      { input: [5, [[0, 1], [0, 2], [1, 3], [1, 4]], [[3, 4], [3, 2], [1, 2]]], expected: [1, 0, 0], label: "standard queries" },
      { input: [1, [], [[0, 0]]], expected: [0], label: "single node" },
      { input: [3, [[0, 1], [1, 2]], [[0, 2], [1, 2]]], expected: [0, 1], label: "chain of 3" },
      { input: [4, [[0, 1], [0, 2], [0, 3]], [[1, 2], [2, 3], [1, 3]]], expected: [0, 0, 0], label: "star graph" },
    ],
  },

  // ── Additional challenges to reach 80+ ──────────────────────────────────

  // LEVEL 1 additional
  {
    id: "tree-preorder-traversal",
    title: "Preorder Traversal",
    difficulty: "easy",
    category: "Trees",
    description:
      "[Level 1-beginner] Given a binary tree as a BFS level-order array, return its preorder traversal (root, left, right) as an array of values.",
    examples: [
      "preorderTraversal([1,null,2,null,null,3]) => [1,2,3]",
      "preorderTraversal([1,2,3]) => [1,2,3]",
    ],
    constraints: ["0 <= number of nodes <= 100"],
    functionName: "preorderTraversal",
    starterCode: `function preorderTraversal(tree) {\n  // Return preorder traversal\n}`,
    testCases: [
      { input: [[1, null, 2, null, null, 3]], expected: [1, 2, 3], label: "[1,null,2,null,null,3]" },
      { input: [[1, 2, 3]], expected: [1, 2, 3], label: "[1,2,3]" },
      { input: [[]], expected: [], label: "empty" },
      { input: [[1, 2, 3, 4, 5]], expected: [1, 2, 4, 5, 3], label: "[1,2,3,4,5]" },
    ],
  },
  {
    id: "tree-postorder-traversal",
    title: "Postorder Traversal",
    difficulty: "easy",
    category: "Trees",
    description:
      "[Level 2-beginner] Given a binary tree as a BFS level-order array, return its postorder traversal (left, right, root) as an array of values.",
    examples: [
      "postorderTraversal([1,null,2,null,null,3]) => [3,2,1]",
      "postorderTraversal([1,2,3]) => [2,3,1]",
    ],
    constraints: ["0 <= number of nodes <= 100"],
    functionName: "postorderTraversal",
    starterCode: `function postorderTraversal(tree) {\n  // Return postorder traversal\n}`,
    testCases: [
      { input: [[1, null, 2, null, null, 3]], expected: [3, 2, 1], label: "[1,null,2,null,null,3]" },
      { input: [[1, 2, 3]], expected: [2, 3, 1], label: "[1,2,3]" },
      { input: [[]], expected: [], label: "empty" },
      { input: [[1, 2, 3, 4, 5]], expected: [4, 5, 2, 3, 1], label: "[1,2,3,4,5]" },
    ],
  },

  // LEVEL 3 additional
  {
    id: "tree-min-value",
    title: "Minimum Value in Tree",
    difficulty: "easy",
    category: "Trees",
    description:
      "[Level 3-beginner] Given a binary tree as a BFS level-order array, return the minimum value among all nodes. If the tree is empty, return null.",
    examples: [
      "minValue([3,1,4,1,5]) => 1",
      "minValue([]) => null",
    ],
    constraints: ["0 <= number of nodes <= 10000"],
    functionName: "minValue",
    starterCode: `function minValue(tree) {\n  // Return the minimum value or null if empty\n}`,
    testCases: [
      { input: [[3, 1, 4, 1, 5]], expected: 1, label: "[3,1,4,1,5]" },
      { input: [[]], expected: null, label: "empty" },
      { input: [[42]], expected: 42, label: "single node" },
      { input: [[-5, -3, -10]], expected: -10, label: "negative values" },
    ],
  },
  {
    id: "tree-max-value",
    title: "Maximum Value in Tree",
    difficulty: "easy",
    category: "Trees",
    description:
      "[Level 3-beginner] Given a binary tree as a BFS level-order array, return the maximum value among all nodes. If the tree is empty, return null.",
    examples: [
      "maxValue([3,1,4,1,5]) => 5",
      "maxValue([]) => null",
    ],
    constraints: ["0 <= number of nodes <= 10000"],
    functionName: "maxValue",
    starterCode: `function maxValue(tree) {\n  // Return the maximum value or null if empty\n}`,
    testCases: [
      { input: [[3, 1, 4, 1, 5]], expected: 5, label: "[3,1,4,1,5]" },
      { input: [[]], expected: null, label: "empty" },
      { input: [[42]], expected: 42, label: "single node" },
      { input: [[-5, -3, -10]], expected: -3, label: "negative values" },
    ],
  },

  // LEVEL 4 additional
  {
    id: "tree-is-balanced",
    title: "Balanced Binary Tree",
    difficulty: "easy",
    category: "Trees",
    description:
      "[Level 4-beginner] Given a binary tree as a BFS level-order array, determine if it is height-balanced. A height-balanced tree is one where the depth of the two subtrees of every node never differs by more than 1.",
    examples: [
      "isBalanced([3,9,20,null,null,15,7]) => true",
      "isBalanced([1,2,2,3,3,null,null,4,4]) => false",
    ],
    constraints: ["0 <= number of nodes <= 5000"],
    functionName: "isBalanced",
    starterCode: `function isBalanced(tree) {\n  // Return true if tree is height-balanced\n}`,
    testCases: [
      { input: [[3, 9, 20, null, null, 15, 7]], expected: true, label: "balanced" },
      { input: [[1, 2, 2, 3, 3, null, null, 4, 4]], expected: false, label: "unbalanced" },
      { input: [[]], expected: true, label: "empty" },
      { input: [[1]], expected: true, label: "single node" },
    ],
  },
  {
    id: "tree-is-complete",
    title: "Check Complete Binary Tree",
    difficulty: "easy",
    category: "Trees",
    description:
      "[Level 4-beginner] Given a binary tree as a BFS level-order array, check if it is a complete binary tree. A complete binary tree has all levels fully filled except possibly the last, which is filled from left to right.",
    examples: [
      "isComplete([1,2,3,4,5,6]) => true",
      "isComplete([1,2,3,4,5,null,7]) => false",
    ],
    constraints: ["1 <= number of nodes <= 100"],
    functionName: "isComplete",
    starterCode: `function isComplete(tree) {\n  // Return true if tree is a complete binary tree\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5, 6]], expected: true, label: "complete" },
      { input: [[1, 2, 3, 4, 5, null, 7]], expected: false, label: "gap in last level" },
      { input: [[1]], expected: true, label: "single node" },
      { input: [[1, 2, 3]], expected: true, label: "perfect 3 nodes" },
    ],
  },

  // LEVEL 5 additional
  {
    id: "tree-left-side-view",
    title: "Binary Tree Left Side View",
    difficulty: "easy",
    category: "Trees",
    description:
      "[Level 5-elementary] Given a binary tree as a BFS level-order array, return the values visible from the left side (the first node at each level).",
    examples: [
      "leftSideView([1,2,3,null,5,null,4]) => [1,2,5]",
    ],
    constraints: ["0 <= number of nodes <= 100"],
    functionName: "leftSideView",
    starterCode: `function leftSideView(tree) {\n  // Return array of leftmost node values at each level\n}`,
    testCases: [
      { input: [[1, 2, 3, null, 5, null, 4]], expected: [1, 2, 5], label: "[1,2,3,null,5,null,4]" },
      { input: [[1, null, 3]], expected: [1, 3], label: "[1,null,3]" },
      { input: [[]], expected: [], label: "empty" },
      { input: [[1, 2, 3, 4, 5, 6, 7]], expected: [1, 2, 4], label: "complete tree" },
    ],
  },
  {
    id: "tree-average-of-levels",
    title: "Average of Levels in Binary Tree",
    difficulty: "easy",
    category: "Trees",
    description:
      "[Level 5-elementary] Given a binary tree as a BFS level-order array, return an array containing the average value of nodes at each level.",
    examples: [
      "averageOfLevels([3,9,20,null,null,15,7]) => [3,14.5,11]",
    ],
    constraints: ["1 <= number of nodes <= 10000"],
    functionName: "averageOfLevels",
    starterCode: `function averageOfLevels(tree) {\n  // Return array of average values per level\n}`,
    testCases: [
      { input: [[3, 9, 20, null, null, 15, 7]], expected: [3, 14.5, 11], label: "standard tree" },
      { input: [[1]], expected: [1], label: "single node" },
      { input: [[1, 2, 3, 4, 5, 6, 7]], expected: [1, 2.5, 5.5], label: "complete tree" },
      { input: [[3, 9, 20, 15, 7]], expected: [3, 14.5, 11], label: "[3,9,20,15,7]" },
    ],
  },

  // LEVEL 6 additional
  {
    id: "tree-path-sum-ii",
    title: "Path Sum II (All Paths with Target)",
    difficulty: "easy",
    category: "Trees",
    description:
      "[Level 6-elementary] Given a binary tree as a BFS level-order array and a target sum, return all root-to-leaf paths where the sum of values equals the target. Each path is an array of node values.",
    examples: [
      "pathSumII([5,4,8,11,null,13,4,7,2,null,null,5,1], 22) => [[5,4,11,2],[5,8,4,5]]",
    ],
    constraints: ["0 <= number of nodes <= 5000"],
    functionName: "pathSumII",
    starterCode: `function pathSumII(tree, targetSum) {\n  // Return all root-to-leaf paths that sum to targetSum\n}`,
    testCases: [
      { input: [[5, 4, 8, 11, null, 13, 4, 7, 2, null, null, null, null, 5, 1], 22], expected: [[5, 4, 11, 2], [5, 8, 4, 5]], label: "two valid paths" },
      { input: [[1, 2, 3], 3], expected: [[1, 2]], label: "one path" },
      { input: [[1, 2, 3], 100], expected: [], label: "no path" },
      { input: [[1], 1], expected: [[1]], label: "single node matches" },
    ],
  },
  {
    id: "tree-min-depth",
    title: "Minimum Depth of Binary Tree",
    difficulty: "easy",
    category: "Trees",
    description:
      "[Level 6-elementary] Given a binary tree as a BFS level-order array, return its minimum depth. The minimum depth is the number of nodes along the shortest path from the root to the nearest leaf node.",
    examples: [
      "minDepth([3,9,20,null,null,15,7]) => 2",
      "minDepth([2,null,3,null,null,null,4]) => 3",
    ],
    constraints: ["0 <= number of nodes <= 10000"],
    functionName: "minDepth",
    starterCode: `function minDepth(tree) {\n  // Return the minimum depth\n}`,
    testCases: [
      { input: [[3, 9, 20, null, null, 15, 7]], expected: 2, label: "min depth 2" },
      { input: [[2, null, 3, null, null, null, 4, null, null, null, null, null, null, null, 5]], expected: 4, label: "right-skewed" },
      { input: [[]], expected: 0, label: "empty" },
      { input: [[1]], expected: 1, label: "single node" },
    ],
  },

  // LEVEL 7 additional
  {
    id: "tree-search-bst",
    title: "Search in BST",
    difficulty: "easy",
    category: "Trees",
    description:
      "[Level 7-elementary] Given a BST as a BFS level-order array and a target value, return true if the value exists in the BST, false otherwise. Use the BST property for efficient search.",
    examples: [
      "searchBST([4,2,7,1,3], 2) => true",
      "searchBST([4,2,7,1,3], 5) => false",
    ],
    constraints: ["1 <= number of nodes <= 5000"],
    functionName: "searchBST",
    starterCode: `function searchBST(tree, val) {\n  // Search for val in the BST\n}`,
    testCases: [
      { input: [[4, 2, 7, 1, 3], 2], expected: true, label: "found" },
      { input: [[4, 2, 7, 1, 3], 5], expected: false, label: "not found" },
      { input: [[1], 1], expected: true, label: "single node found" },
      { input: [[1], 2], expected: false, label: "single node not found" },
    ],
  },
  {
    id: "tree-insert-bst",
    title: "Insert into BST",
    difficulty: "easy",
    category: "Trees",
    description:
      "[Level 7-elementary] Given a BST as a BFS level-order array and a value to insert, insert the value into the BST maintaining the BST property and return the inorder traversal of the resulting tree.",
    examples: [
      "insertBST([4,2,7,1,3], 5) => [1,2,3,4,5,7]",
    ],
    constraints: ["1 <= number of nodes <= 10000", "Value does not exist in tree"],
    functionName: "insertBST",
    starterCode: `function insertBST(tree, val) {\n  // Insert val into BST, return inorder traversal\n}`,
    testCases: [
      { input: [[4, 2, 7, 1, 3], 5], expected: [1, 2, 3, 4, 5, 7], label: "insert 5" },
      { input: [[4, 2, 7, 1, 3], 0], expected: [0, 1, 2, 3, 4, 7], label: "insert 0" },
      { input: [[1], 2], expected: [1, 2], label: "single node insert right" },
      { input: [[2], 1], expected: [1, 2], label: "single node insert left" },
    ],
  },

  // LEVEL 8 additional
  {
    id: "tree-delete-bst",
    title: "Delete Node in BST",
    difficulty: "medium",
    category: "Trees",
    description:
      "[Level 8-intermediate] Given a BST as a BFS level-order array and a key to delete, delete the node with the given key and return the inorder traversal of the resulting BST. When a node with two children is deleted, replace it with its inorder successor (smallest in right subtree).",
    examples: [
      "deleteBST([5,3,6,2,4,null,7], 3) => [2,4,5,6,7]",
    ],
    constraints: ["1 <= number of nodes <= 10000", "Key exists in tree"],
    functionName: "deleteBST",
    starterCode: `function deleteBST(tree, key) {\n  // Delete key from BST, return inorder traversal\n}`,
    testCases: [
      { input: [[5, 3, 6, 2, 4, null, 7], 3], expected: [2, 4, 5, 6, 7], label: "delete node with 2 children" },
      { input: [[5, 3, 6, 2, 4, null, 7], 7], expected: [2, 3, 4, 5, 6], label: "delete leaf" },
      { input: [[5, 3, 6, 2, 4, null, 7], 5], expected: [2, 3, 4, 6, 7], label: "delete root" },
      { input: [[1], 1], expected: [], label: "delete single node" },
    ],
  },
  {
    id: "tree-bst-from-preorder",
    title: "Construct BST from Preorder",
    difficulty: "medium",
    category: "Trees",
    description:
      "[Level 8-intermediate] Given a preorder traversal of a BST (an array of unique integers), construct the BST and return its inorder traversal (which should be the sorted array).",
    examples: [
      "bstFromPreorder([8,5,1,7,10,12]) => [1,5,7,8,10,12]",
    ],
    constraints: ["1 <= length <= 1000", "All values are unique"],
    functionName: "bstFromPreorder",
    starterCode: `function bstFromPreorder(preorder) {\n  // Construct BST from preorder, return inorder traversal\n}`,
    testCases: [
      { input: [[8, 5, 1, 7, 10, 12]], expected: [1, 5, 7, 8, 10, 12], label: "standard" },
      { input: [[1]], expected: [1], label: "single node" },
      { input: [[3, 1, 2]], expected: [1, 2, 3], label: "3 nodes" },
      { input: [[5, 3, 1, 4, 8, 7, 9]], expected: [1, 3, 4, 5, 7, 8, 9], label: "balanced BST" },
    ],
  },

  // LEVEL 9 additional
  {
    id: "tree-connect-next-right",
    title: "Populate Next Right Pointers",
    difficulty: "medium",
    category: "Trees",
    description:
      "[Level 9-intermediate] Given a perfect binary tree as a BFS level-order array, for each node determine its next right pointer (the node to its right at the same level, or null if none). Return an array where each element is the 'next right' value for the corresponding node (in BFS order), or null if no next right.",
    examples: [
      "nextRight([1,2,3,4,5,6,7]) => [null,3,null,5,6,7,null]",
    ],
    constraints: ["Tree is a perfect binary tree", "1 <= nodes <= 4096"],
    functionName: "nextRight",
    starterCode: `function nextRight(tree) {\n  // Return array of next-right values for each node in BFS order\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5, 6, 7]], expected: [null, 3, null, 5, 6, 7, null], label: "perfect tree 7 nodes" },
      { input: [[1]], expected: [null], label: "single node" },
      { input: [[1, 2, 3]], expected: [null, 3, null], label: "3 nodes" },
      { input: [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]], expected: [null, 3, null, 5, 6, 7, null, 9, 10, 11, 12, 13, 14, 15, null], label: "15 nodes" },
    ],
  },
  {
    id: "tree-construct-postorder-inorder",
    title: "Construct Tree from Postorder and Inorder",
    difficulty: "medium",
    category: "Trees",
    description:
      "[Level 9-intermediate] Given postorder and inorder traversal arrays of a binary tree, construct the tree and return its BFS level-order array. All values are unique.",
    examples: [
      "buildTreePost([9,15,7,20,3], [9,3,15,20,7]) => [3,9,20,null,null,15,7]",
    ],
    constraints: ["1 <= length <= 3000", "All values are unique"],
    functionName: "buildTreePost",
    starterCode: `function buildTreePost(postorder, inorder) {\n  // Construct tree from postorder and inorder, return BFS array\n}`,
    testCases: [
      { input: [[9, 15, 7, 20, 3], [9, 3, 15, 20, 7]], expected: [3, 9, 20, null, null, 15, 7], label: "standard" },
      { input: [[1], [1]], expected: [1], label: "single node" },
      { input: [[2, 1], [2, 1]], expected: [1, 2], label: "two nodes" },
      { input: [[2, 3, 1], [2, 1, 3]], expected: [1, 2, 3], label: "three nodes" },
    ],
  },

  // LEVEL 10 additional
  {
    id: "tree-bst-iterator",
    title: "BST Iterator",
    difficulty: "medium",
    category: "Trees",
    description:
      "[Level 10-intermediate] Implement a BST iterator. Given a BST as a BFS level-order array and a list of operations ('next' returns the next smallest element, 'hasNext' returns whether more elements exist), return the results. The iterator should traverse in ascending order.",
    examples: [
      "bstIterator([7,3,15,null,null,9,20], ['next','next','hasNext','next','hasNext','next','hasNext','next','hasNext']) => [3,7,true,9,true,15,true,20,false]",
    ],
    constraints: ["1 <= nodes <= 10000", "Operations are valid"],
    functionName: "bstIterator",
    starterCode: `function bstIterator(tree, operations) {\n  // Implement BST iterator and process operations\n}`,
    testCases: [
      { input: [[7, 3, 15, null, null, 9, 20], ["next", "next", "hasNext", "next", "hasNext", "next", "hasNext", "next", "hasNext"]], expected: [3, 7, true, 9, true, 15, true, 20, false], label: "standard iterator" },
      { input: [[1], ["hasNext", "next", "hasNext"]], expected: [true, 1, false], label: "single node" },
      { input: [[2, 1, 3], ["next", "next", "next"]], expected: [1, 2, 3], label: "three nodes" },
      { input: [[5, 3, 7, 2, 4, 6, 8], ["next", "next", "next", "next"]], expected: [2, 3, 4, 5], label: "partial iteration" },
    ],
  },
  {
    id: "tree-lowest-common-ancestor-bst",
    title: "LCA of BST",
    difficulty: "medium",
    category: "Trees",
    description:
      "[Level 10-intermediate] Given a BST as a BFS level-order array and two node values p and q, find the lowest common ancestor using the BST property (O(h) time). In a BST, if both values are less than current, go left; if both greater, go right; otherwise current is the LCA.",
    examples: [
      "lcaBST([6,2,8,0,4,7,9,null,null,3,5], 2, 8) => 6",
      "lcaBST([6,2,8,0,4,7,9,null,null,3,5], 2, 4) => 2",
    ],
    constraints: ["All values are unique", "p and q exist in the BST"],
    functionName: "lcaBST",
    starterCode: `function lcaBST(tree, p, q) {\n  // Return LCA value using BST property\n}`,
    testCases: [
      { input: [[6, 2, 8, 0, 4, 7, 9, null, null, 3, 5], 2, 8], expected: 6, label: "LCA is root" },
      { input: [[6, 2, 8, 0, 4, 7, 9, null, null, 3, 5], 2, 4], expected: 2, label: "LCA is one of the nodes" },
      { input: [[2, 1, 3], 1, 3], expected: 2, label: "root is LCA" },
      { input: [[6, 2, 8, 0, 4, 7, 9, null, null, 3, 5], 3, 5], expected: 4, label: "LCA is 4" },
    ],
  },

  // LEVEL 11 additional
  {
    id: "tree-subtree-of-another",
    title: "Subtree of Another Tree",
    difficulty: "medium",
    category: "Trees",
    description:
      "[Level 11-intermediate] Given two binary trees (as BFS level-order arrays), determine if the second tree is a subtree of the first. A subtree has the same structure and node values as any subtree of the first tree.",
    examples: [
      "isSubtree([3,4,5,1,2], [4,1,2]) => true",
      "isSubtree([3,4,5,1,2,null,null,null,null,0], [4,1,2]) => false",
    ],
    constraints: ["1 <= nodes in each tree <= 2000"],
    functionName: "isSubtree",
    starterCode: `function isSubtree(tree, subTree) {\n  // Return true if subTree is a subtree of tree\n}`,
    testCases: [
      { input: [[3, 4, 5, 1, 2], [4, 1, 2]], expected: true, label: "is subtree" },
      { input: [[3, 4, 5, 1, 2, null, null, null, null, 0], [4, 1, 2]], expected: false, label: "not subtree (extra node)" },
      { input: [[1, 2, 3], [2]], expected: true, label: "leaf subtree" },
      { input: [[1], [1]], expected: true, label: "identical single nodes" },
    ],
  },
  {
    id: "tree-merge-trees",
    title: "Merge Two Binary Trees",
    difficulty: "medium",
    category: "Trees",
    description:
      "[Level 11-intermediate] Given two binary trees as BFS level-order arrays, merge them by adding overlapping node values. If both nodes exist, sum their values; if only one exists, use that node. Return the merged tree as a BFS level-order array.",
    examples: [
      "mergeTrees([1,3,2,5], [2,1,3,null,4,null,7]) => [3,4,5,5,4,null,7]",
    ],
    constraints: ["0 <= number of nodes <= 2000"],
    functionName: "mergeTrees",
    starterCode: `function mergeTrees(tree1, tree2) {\n  // Merge trees and return BFS level-order array\n}`,
    testCases: [
      { input: [[1, 3, 2, 5], [2, 1, 3, null, 4, null, 7]], expected: [3, 4, 5, 5, 4, null, 7], label: "standard merge" },
      { input: [[1], [1, 2]], expected: [2, 2], label: "different shapes" },
      { input: [[], [1]], expected: [1], label: "one empty" },
      { input: [[], []], expected: [], label: "both empty" },
    ],
  },

  // LEVEL 12 additional
  {
    id: "tree-find-duplicate-subtrees",
    title: "Find Duplicate Subtrees",
    difficulty: "medium",
    category: "Trees",
    description:
      "[Level 12-intermediate] Given a binary tree as a BFS level-order array, find all duplicate subtrees. Two subtrees are duplicate if they have the same structure and node values. Return the root values of all duplicate subtrees (sorted).",
    examples: [
      "findDuplicateSubtrees([1,2,3,4,null,2,4,null,null,null,null,4]) => [2,4]",
    ],
    constraints: ["1 <= number of nodes <= 5000"],
    functionName: "findDuplicateSubtrees",
    starterCode: `function findDuplicateSubtrees(tree) {\n  // Return sorted array of root values of duplicate subtrees\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, null, 2, 4, null, null, null, null, 4]], expected: [2, 4], label: "two duplicates" },
      { input: [[2, 1, 1]], expected: [1], label: "identical children" },
      { input: [[1, 2, 3]], expected: [], label: "no duplicates" },
      { input: [[2, 2, 2, 3, null, 3, null]], expected: [2, 3], label: "multiple duplicates" },
    ],
  },
  {
    id: "tree-sum-left-leaves",
    title: "Sum of Left Leaves",
    difficulty: "medium",
    category: "Trees",
    description:
      "[Level 12-intermediate] Given a binary tree as a BFS level-order array, return the sum of all left leaves. A left leaf is a leaf node that is the left child of its parent.",
    examples: [
      "sumLeftLeaves([3,9,20,null,null,15,7]) => 24",
    ],
    constraints: ["0 <= number of nodes <= 1000"],
    functionName: "sumLeftLeaves",
    starterCode: `function sumLeftLeaves(tree) {\n  // Return sum of all left leaves\n}`,
    testCases: [
      { input: [[3, 9, 20, null, null, 15, 7]], expected: 24, label: "9 + 15 = 24" },
      { input: [[1]], expected: 0, label: "single node (not a left leaf)" },
      { input: [[1, 2, 3, 4, 5]], expected: 4, label: "left leaf is 4" },
      { input: [[1, 2, 3]], expected: 2, label: "left leaf is 2" },
    ],
  },

  // LEVEL 13 additional
  {
    id: "tree-house-robber-iii",
    title: "House Robber III (Tree)",
    difficulty: "hard",
    category: "Trees",
    description:
      "[Level 13-advanced] A thief plans to rob houses arranged in a binary tree. Each node represents a house with some money. Connected nodes (parent-child) cannot both be robbed. Given a binary tree as a BFS level-order array, return the maximum amount that can be robbed.",
    examples: [
      "rob([3,2,3,null,3,null,1]) => 7",
      "rob([3,4,5,1,3,null,1]) => 9",
    ],
    constraints: ["0 <= number of nodes <= 10000", "0 <= node value <= 10000"],
    functionName: "rob",
    starterCode: `function rob(tree) {\n  // Return maximum amount that can be robbed\n}`,
    testCases: [
      { input: [[3, 2, 3, null, 3, null, 1]], expected: 7, label: "rob root + grandchildren" },
      { input: [[3, 4, 5, 1, 3, null, 1]], expected: 9, label: "rob children" },
      { input: [[1]], expected: 1, label: "single node" },
      { input: [[4, 1, null, 2, null, null, null, 3]], expected: 7, label: "alternating chain" },
    ],
  },
  {
    id: "tree-longest-univalue-path",
    title: "Longest Univalue Path",
    difficulty: "hard",
    category: "Trees",
    description:
      "[Level 13-advanced] Given a binary tree as a BFS level-order array, find the length (in edges) of the longest path where every node has the same value. The path can go through parent-child connections but doesn't need to pass through root.",
    examples: [
      "longestUnivaluePath([5,4,5,1,1,null,5]) => 2",
      "longestUnivaluePath([1,4,5,4,4,null,5]) => 2",
    ],
    constraints: ["0 <= number of nodes <= 10000"],
    functionName: "longestUnivaluePath",
    starterCode: `function longestUnivaluePath(tree) {\n  // Return length of longest univalue path in edges\n}`,
    testCases: [
      { input: [[5, 4, 5, 1, 1, null, 5]], expected: 2, label: "right path of 5s" },
      { input: [[1, 4, 5, 4, 4, null, 5]], expected: 2, label: "left path of 4s" },
      { input: [[1, 1, 1, 1, 1, 1, 1]], expected: 4, label: "all same value" },
      { input: [[1]], expected: 0, label: "single node" },
    ],
  },

  // LEVEL 14 additional
  {
    id: "tree-closest-bst-value",
    title: "Closest Value in BST",
    difficulty: "hard",
    category: "Trees",
    description:
      "[Level 14-advanced] Given a BST as a BFS level-order array and a target floating-point number, find the value in the BST that is closest to the target. If there is a tie, return the smaller value.",
    examples: [
      "closestValue([4,2,5,1,3], 3.714) => 4",
      "closestValue([1], 4.5) => 1",
    ],
    constraints: ["1 <= number of nodes <= 10000"],
    functionName: "closestValue",
    starterCode: `function closestValue(tree, target) {\n  // Return the value closest to target\n}`,
    testCases: [
      { input: [[4, 2, 5, 1, 3], 3.714], expected: 4, label: "closest is 4" },
      { input: [[1], 4.5], expected: 1, label: "single node" },
      { input: [[4, 2, 5, 1, 3], 2.5], expected: 2, label: "tie goes to smaller" },
      { input: [[10, 5, 15, 3, 7, 12, 18], 11], expected: 12, label: "closest is 12" },
    ],
  },
  {
    id: "tree-good-nodes",
    title: "Count Good Nodes",
    difficulty: "hard",
    category: "Trees",
    description:
      "[Level 14-advanced] Given a binary tree as a BFS level-order array, a node is 'good' if in the path from root to that node there are no nodes with a value greater than it. Return the number of good nodes.",
    examples: [
      "goodNodes([3,1,4,3,null,1,5]) => 4",
      "goodNodes([3,3,null,4,2]) => 3",
    ],
    constraints: ["1 <= number of nodes <= 10000"],
    functionName: "goodNodes",
    starterCode: `function goodNodes(tree) {\n  // Return count of good nodes\n}`,
    testCases: [
      { input: [[3, 1, 4, 3, null, 1, 5]], expected: 4, label: "4 good nodes" },
      { input: [[3, 3, null, 4, 2]], expected: 3, label: "3 good nodes" },
      { input: [[1]], expected: 1, label: "root is always good" },
      { input: [[2, 4, 1, 5, 3]], expected: 3, label: "left-biased" },
    ],
  },

  // LEVEL 15 additional
  {
    id: "tree-all-nodes-distance-k",
    title: "All Nodes at Distance K",
    difficulty: "hard",
    category: "Trees",
    description:
      "[Level 15-hard] Given a binary tree as a BFS level-order array, a target node value, and an integer k, return all values of nodes that are exactly distance k from the target node. Return sorted.",
    examples: [
      "distanceK([3,5,1,6,2,0,8,null,null,7,4], 5, 2) => [1,4,7]",
    ],
    constraints: ["1 <= number of nodes <= 500", "All values are unique"],
    functionName: "distanceK",
    starterCode: `function distanceK(tree, target, k) {\n  // Return sorted array of values at distance k from target\n}`,
    testCases: [
      { input: [[3, 5, 1, 6, 2, 0, 8, null, null, 7, 4], 5, 2], expected: [1, 4, 7], label: "distance 2 from 5" },
      { input: [[1], 1, 0], expected: [1], label: "distance 0" },
      { input: [[3, 5, 1, 6, 2, 0, 8, null, null, 7, 4], 5, 1], expected: [2, 3, 6], label: "distance 1 from 5" },
      { input: [[1, 2, 3], 1, 1], expected: [2, 3], label: "children of root" },
    ],
  },
  {
    id: "tree-serialize-bst",
    title: "Serialize and Deserialize BST",
    difficulty: "hard",
    category: "Trees",
    description:
      "[Level 15-hard] Serialize a BST to a compact string using preorder traversal and deserialize it back. Since it's a BST, the preorder is sufficient (no need to store nulls). Given a BST as BFS array, serialize to preorder string and deserialize back to inorder. Return [serialized_string, inorder_array].",
    examples: [
      "serializeBST([4,2,6,1,3,5,7]) => ['4,2,1,3,6,5,7',[1,2,3,4,5,6,7]]",
    ],
    constraints: ["0 <= number of nodes <= 10000"],
    functionName: "serializeBST",
    starterCode: `function serializeBST(tree) {\n  // Return [preorder_string, inorder_after_reconstruct]\n}`,
    testCases: [
      { input: [[4, 2, 6, 1, 3, 5, 7]], expected: ["4,2,1,3,6,5,7", [1, 2, 3, 4, 5, 6, 7]], label: "balanced BST" },
      { input: [[]], expected: ["", []], label: "empty" },
      { input: [[1]], expected: ["1", [1]], label: "single node" },
      { input: [[5, 3, 7]], expected: ["5,3,7", [3, 5, 7]], label: "three nodes" },
    ],
  },

  // LEVEL 16 additional
  {
    id: "tree-codec-n-ary",
    title: "Serialize N-ary Tree",
    difficulty: "hard",
    category: "Trees",
    description:
      "[Level 16-hard] Given an N-ary tree as an adjacency list with root 0 (array of [parent, value] pairs for each node, root has parent -1), serialize it to a string and deserialize back. Return [serialized_string, reconstructed_values_bfs]. The BFS should list values level by level.",
    examples: [
      "serializeNary([[-1,1],[0,3],[0,2],[0,4],[1,5],[1,6]]) => serialized string and BFS values",
    ],
    constraints: ["1 <= nodes <= 1000"],
    functionName: "serializeNary",
    starterCode: `function serializeNary(nodes) {\n  // nodes[i] = [parentIndex, value], root has parent -1\n  // Serialize and deserialize, return [string, bfsValues]\n}`,
    testCases: [
      { input: [[[-1, 1], [0, 3], [0, 2], [0, 4], [1, 5], [1, 6]]], expected: [[1, 3, 2, 4, 5, 6]], label: "6-node N-ary tree (BFS values)" },
      { input: [[[-1, 42]]], expected: [[42]], label: "single node" },
      { input: [[[-1, 1], [0, 2], [0, 3]]], expected: [[1, 2, 3]], label: "root with 2 children" },
      { input: [[[-1, 1], [0, 2], [1, 3], [2, 4]]], expected: [[1, 2, 3, 4]], label: "chain through children" },
    ],
  },
  {
    id: "tree-deepest-leaves-sum",
    title: "Deepest Leaves Sum",
    difficulty: "hard",
    category: "Trees",
    description:
      "[Level 16-hard] Given a binary tree as a BFS level-order array, return the sum of values of its deepest leaves.",
    examples: [
      "deepestLeavesSum([1,2,3,4,5,null,6,7,null,null,null,null,null,null,8]) => 15",
    ],
    constraints: ["1 <= number of nodes <= 10000"],
    functionName: "deepestLeavesSum",
    starterCode: `function deepestLeavesSum(tree) {\n  // Return sum of deepest leaves\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5, null, 6, 7, null, null, null, null, null, null, 8]], expected: 15, label: "7 + 8 = 15" },
      { input: [[1]], expected: 1, label: "single node" },
      { input: [[1, 2, 3]], expected: 5, label: "2 + 3 = 5" },
      { input: [[1, 2, 3, 4, 5, 6, 7]], expected: 22, label: "4+5+6+7 = 22" },
    ],
  },

  // LEVEL 17 additional
  {
    id: "tree-fenwick-tree",
    title: "Fenwick Tree (Binary Indexed Tree)",
    difficulty: "hard",
    category: "Trees",
    description:
      "[Level 17-expert] Implement a Fenwick Tree (BIT) supporting point updates and prefix sum queries. Given an initial array and operations [type, ...args]: ['update', i, delta] adds delta to index i, ['prefixSum', i] returns sum of elements 0..i, ['rangeSum', l, r] returns sum from l to r. Return results of all queries.",
    examples: [
      "fenwickTree([1,2,3,4,5], [['prefixSum',2],['update',1,3],['prefixSum',2],['rangeSum',1,3]]) => [6,9,12]",
    ],
    constraints: ["1 <= array length <= 100000"],
    functionName: "fenwickTree",
    starterCode: `function fenwickTree(nums, operations) {\n  // Implement BIT and process operations\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5], [["prefixSum", 2], ["update", 1, 3], ["prefixSum", 2], ["rangeSum", 1, 3]]], expected: [6, 9, 12], label: "mixed operations" },
      { input: [[5], [["prefixSum", 0], ["update", 0, 3], ["prefixSum", 0]]], expected: [5, 8], label: "single element" },
      { input: [[1, 1, 1, 1], [["rangeSum", 0, 3], ["rangeSum", 1, 2]]], expected: [4, 2], label: "range sums" },
      { input: [[0, 0, 0], [["update", 0, 5], ["update", 2, 3], ["rangeSum", 0, 2], ["prefixSum", 1]]], expected: [8, 5], label: "update then query" },
    ],
  },
  {
    id: "tree-segment-tree-lazy",
    title: "Segment Tree with Lazy Propagation",
    difficulty: "hard",
    category: "Trees",
    description:
      "[Level 17-expert] Implement a segment tree with lazy propagation supporting range updates and range sum queries. Operations: ['rangeUpdate', l, r, val] adds val to all elements in [l,r], ['querySum', l, r] returns sum of elements in [l,r]. Return results of all query operations.",
    examples: [
      "lazySegTree([1,2,3,4,5], [['querySum',0,4],['rangeUpdate',1,3,10],['querySum',0,4],['querySum',1,3]]) => [15,45,39]",
    ],
    constraints: ["1 <= array length <= 100000"],
    functionName: "lazySegTree",
    starterCode: `function lazySegTree(nums, operations) {\n  // Implement segment tree with lazy propagation\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5], [["querySum", 0, 4], ["rangeUpdate", 1, 3, 10], ["querySum", 0, 4], ["querySum", 1, 3]]], expected: [15, 45, 39], label: "range update + query" },
      { input: [[1, 1, 1], [["rangeUpdate", 0, 2, 5], ["querySum", 0, 2]]], expected: [18], label: "update all" },
      { input: [[10], [["querySum", 0, 0], ["rangeUpdate", 0, 0, 5], ["querySum", 0, 0]]], expected: [10, 15], label: "single element" },
      { input: [[0, 0, 0, 0], [["rangeUpdate", 0, 1, 3], ["rangeUpdate", 2, 3, 5], ["querySum", 0, 3], ["querySum", 1, 2]]], expected: [16, 8], label: "two range updates" },
    ],
  },

  // LEVEL 18 additional
  {
    id: "tree-avl-rotations",
    title: "AVL Tree Rotations",
    difficulty: "hard",
    category: "Trees",
    description:
      "[Level 18-expert] Simulate AVL tree insertions. Given a list of values to insert (one by one), build an AVL tree and return its inorder traversal after all insertions. The AVL tree must maintain the balance property (|height(left) - height(right)| <= 1) using rotations after each insertion.",
    examples: [
      "avlInsert([3,2,1]) => [1,2,3]",
      "avlInsert([1,2,3,4,5]) => [1,2,3,4,5]",
    ],
    constraints: ["1 <= n <= 1000", "All values are unique"],
    functionName: "avlInsert",
    starterCode: `function avlInsert(values) {\n  // Build AVL tree by inserting values one by one, return inorder\n}`,
    testCases: [
      { input: [[3, 2, 1]], expected: [1, 2, 3], label: "right rotation" },
      { input: [[1, 2, 3, 4, 5]], expected: [1, 2, 3, 4, 5], label: "ascending order" },
      { input: [[1]], expected: [1], label: "single insert" },
      { input: [[5, 3, 7, 2, 4, 6, 8, 1]], expected: [1, 2, 3, 4, 5, 6, 7, 8], label: "multiple rotations" },
    ],
  },
  {
    id: "tree-red-black-validate",
    title: "Validate Red-Black Tree Properties",
    difficulty: "hard",
    category: "Trees",
    description:
      "[Level 18-expert] Given a binary tree as a BFS level-order array and a corresponding array of colors ('R' for red, 'B' for black, null for missing), validate the red-black tree properties: (1) root is black, (2) no two consecutive red nodes, (3) all paths from root to null have the same black height. Return true if valid.",
    examples: [
      "validateRBTree([10,5,15,3,7], ['B','R','B','B','B']) => true",
    ],
    constraints: ["1 <= nodes <= 1000"],
    functionName: "validateRBTree",
    starterCode: `function validateRBTree(tree, colors) {\n  // Validate red-black tree properties\n}`,
    testCases: [
      { input: [[10, 5, 15, 3, 7], ["B", "R", "B", "B", "B"]], expected: true, label: "valid RB tree" },
      { input: [[10, 5, 15], ["R", "B", "B"]], expected: false, label: "red root" },
      { input: [[10, 5, 15], ["B", "R", "R"]], expected: true, label: "balanced red children" },
      { input: [[10, 5, 15, 3], ["B", "R", "B", "R"]], expected: false, label: "unequal black height" },
    ],
  },

  // LEVEL 19 additional
  {
    id: "tree-tree-isomorphism",
    title: "Tree Isomorphism",
    difficulty: "hard",
    category: "Trees",
    description:
      "[Level 19-master] Given two unrooted trees (n1 nodes, edges1 and n2 nodes, edges2), determine if they are isomorphic (same structure regardless of node labeling). Two trees are isomorphic if there exists a bijection between their nodes that preserves edges.",
    examples: [
      "isIsomorphic(4, [[0,1],[1,2],[2,3]], 4, [[0,1],[0,2],[0,3]]) => false",
      "isIsomorphic(3, [[0,1],[1,2]], 3, [[0,1],[1,2]]) => true",
    ],
    constraints: ["1 <= n <= 1000"],
    functionName: "isIsomorphic",
    starterCode: `function isIsomorphic(n1, edges1, n2, edges2) {\n  // Return true if the two trees are isomorphic\n}`,
    testCases: [
      { input: [4, [[0, 1], [1, 2], [2, 3]], 4, [[0, 1], [0, 2], [0, 3]]], expected: false, label: "path vs star" },
      { input: [3, [[0, 1], [1, 2]], 3, [[0, 1], [1, 2]]], expected: true, label: "same path" },
      { input: [1, [], 1, []], expected: true, label: "single nodes" },
      { input: [5, [[0, 1], [1, 2], [2, 3], [3, 4]], 5, [[0, 1], [1, 2], [1, 3], [3, 4]]], expected: false, label: "different structures" },
    ],
  },
  {
    id: "tree-tree-diameter-general",
    title: "Diameter of General Tree",
    difficulty: "hard",
    category: "Trees",
    description:
      "[Level 19-master] Given a general (unrooted) tree with n nodes, edges [u,v], and edge weights, find the diameter (the longest path between any two nodes by total edge weight). Return the weight of the longest path.",
    examples: [
      "treeDiameterWeighted(5, [[0,1,3],[1,2,4],[1,3,2],[3,4,6]]) => 12",
    ],
    constraints: ["1 <= n <= 10000", "Edge weights are positive integers"],
    functionName: "treeDiameterWeighted",
    starterCode: `function treeDiameterWeighted(n, edges) {\n  // edges are [u, v, weight]\n  // Return the diameter (max path weight)\n}`,
    testCases: [
      { input: [5, [[0, 1, 3], [1, 2, 4], [1, 3, 2], [3, 4, 6]]], expected: 12, label: "path 2->1->3->4" },
      { input: [1, []], expected: 0, label: "single node" },
      { input: [2, [[0, 1, 5]]], expected: 5, label: "two nodes" },
      { input: [4, [[0, 1, 1], [1, 2, 2], [2, 3, 3]]], expected: 6, label: "chain" },
    ],
  },

  // LEVEL 20 additional
  {
    id: "tree-euler-tour-range-max",
    title: "Euler Tour with Range Max Queries",
    difficulty: "hard",
    category: "Trees",
    description:
      "[Level 20-impossible] Given a rooted tree (root=0) with n nodes, edges [u,v], node values, and queries: ['update', node, value] updates a node's value, ['subtreeMax', node] returns the maximum value in the subtree rooted at that node. Use Euler tour + segment tree. Return results of 'subtreeMax' queries.",
    examples: [
      "eulerTourRangeMax(5, [[0,1],[0,2],[1,3],[1,4]], [1,5,3,2,4], [['subtreeMax',0],['subtreeMax',1],['update',3,10],['subtreeMax',1]]) => [5,5,10]",
    ],
    constraints: ["1 <= n <= 100000"],
    functionName: "eulerTourRangeMax",
    starterCode: `function eulerTourRangeMax(n, edges, values, queries) {\n  // Build Euler tour, use segment tree for range max queries\n}`,
    testCases: [
      { input: [5, [[0, 1], [0, 2], [1, 3], [1, 4]], [1, 5, 3, 2, 4], [["subtreeMax", 0], ["subtreeMax", 1], ["update", 3, 10], ["subtreeMax", 1]]], expected: [5, 5, 10], label: "5-node tree" },
      { input: [1, [], [42], [["subtreeMax", 0]]], expected: [42], label: "single node" },
      { input: [3, [[0, 1], [0, 2]], [10, 20, 30], [["subtreeMax", 0], ["subtreeMax", 1]]], expected: [30, 20], label: "star" },
      { input: [4, [[0, 1], [1, 2], [2, 3]], [1, 2, 3, 4], [["subtreeMax", 0], ["update", 0, 100], ["subtreeMax", 0]]], expected: [4, 100], label: "chain with update" },
    ],
  },
  {
    id: "tree-virtual-tree",
    title: "Virtual Tree (Auxiliary Tree)",
    difficulty: "hard",
    category: "Trees",
    description:
      "[Level 20-impossible] Given a tree with n nodes (root=0), edges [u,v], and multiple queries each specifying a subset of 'key' nodes, build a virtual (auxiliary) tree for each query containing only the key nodes and their pairwise LCAs. For each query, return the number of nodes in the virtual tree.",
    examples: [
      "virtualTree(7, [[0,1],[0,2],[1,3],[1,4],[2,5],[2,6]], [[3,4],[3,6],[3,4,5,6]]) => [3,4,5]",
    ],
    constraints: ["1 <= n <= 100000", "1 <= key nodes per query <= n"],
    functionName: "virtualTree",
    starterCode: `function virtualTree(n, edges, queries) {\n  // For each query (list of key nodes), build virtual tree\n  // Return array of virtual tree node counts\n}`,
    testCases: [
      { input: [7, [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]], [[3, 4], [3, 6], [3, 4, 5, 6]]], expected: [3, 4, 5], label: "7-node tree" },
      { input: [3, [[0, 1], [0, 2]], [[1, 2]]], expected: [3], label: "siblings need root" },
      { input: [1, [], [[0]]], expected: [1], label: "single node" },
      { input: [5, [[0, 1], [1, 2], [2, 3], [3, 4]], [[0, 4], [1, 3]]], expected: [2, 2], label: "chain queries" },
    ],
  },

  // More additional challenges for variety

  // LEVEL 2 additional
  {
    id: "tree-level-sums",
    title: "Level Sums",
    difficulty: "easy",
    category: "Trees",
    description:
      "[Level 2-beginner] Given a binary tree as a BFS level-order array, return an array where each element is the sum of node values at that level.",
    examples: [
      "levelSums([1,2,3,4,5,6,7]) => [1,5,22]",
    ],
    constraints: ["0 <= number of nodes <= 10000"],
    functionName: "levelSums",
    starterCode: `function levelSums(tree) {\n  // Return array of sums per level\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5, 6, 7]], expected: [1, 5, 22], label: "complete tree" },
      { input: [[1]], expected: [1], label: "single node" },
      { input: [[]], expected: [], label: "empty" },
      { input: [[1, 2, 3]], expected: [1, 5], label: "two levels" },
    ],
  },

  // LEVEL 3 additional
  {
    id: "tree-mirror-check",
    title: "Are Two Trees Mirror Images",
    difficulty: "easy",
    category: "Trees",
    description:
      "[Level 3-beginner] Given two binary trees as BFS level-order arrays, determine if one is the mirror image of the other. Tree A is a mirror of Tree B if A's left subtree matches B's right subtree and vice versa.",
    examples: [
      "areMirrors([1,2,3], [1,3,2]) => true",
      "areMirrors([1,2,3], [1,2,3]) => false",
    ],
    constraints: ["0 <= number of nodes <= 1000"],
    functionName: "areMirrors",
    starterCode: `function areMirrors(tree1, tree2) {\n  // Return true if tree1 is mirror of tree2\n}`,
    testCases: [
      { input: [[1, 2, 3], [1, 3, 2]], expected: true, label: "mirror trees" },
      { input: [[1, 2, 3], [1, 2, 3]], expected: false, label: "same trees (not mirror)" },
      { input: [[], []], expected: true, label: "both empty" },
      { input: [[1], [1]], expected: true, label: "single nodes" },
    ],
  },

  // LEVEL 6 additional
  {
    id: "tree-cousins",
    title: "Cousins in Binary Tree",
    difficulty: "easy",
    category: "Trees",
    description:
      "[Level 6-elementary] Given a binary tree as a BFS level-order array and two values x and y, determine if x and y are cousins. Two nodes are cousins if they are at the same depth but have different parents.",
    examples: [
      "areCousins([1,2,3,4], 4, 3) => false",
      "areCousins([1,2,3,null,4,null,5], 5, 4) => true",
    ],
    constraints: ["All node values are unique", "2 <= nodes <= 100"],
    functionName: "areCousins",
    starterCode: `function areCousins(tree, x, y) {\n  // Return true if x and y are cousins\n}`,
    testCases: [
      { input: [[1, 2, 3, 4], 4, 3], expected: false, label: "different depth" },
      { input: [[1, 2, 3, null, 4, null, 5], 5, 4], expected: true, label: "cousins" },
      { input: [[1, 2, 3, 4, 5, 6, 7], 4, 6], expected: false, label: "same level, different parents => cousins" },
      { input: [[1, 2, 3, 4, 5], 4, 5], expected: false, label: "siblings not cousins" },
    ],
  },

  // LEVEL 8 additional
  {
    id: "tree-next-greater-node",
    title: "Next Greater Node in Level Order",
    difficulty: "medium",
    category: "Trees",
    description:
      "[Level 8-intermediate] Given a binary tree as a BFS level-order array, for each node find the next greater value that appears at the same level. If no greater value exists at that level (to its right), use -1. Return results in BFS order.",
    examples: [
      "nextGreaterLevel([5,3,8,2,4,6,9]) => [8,-1,-1,4,-1,9,-1]",
    ],
    constraints: ["1 <= number of nodes <= 10000"],
    functionName: "nextGreaterLevel",
    starterCode: `function nextGreaterLevel(tree) {\n  // For each node, find next greater at same level\n}`,
    testCases: [
      { input: [[5, 3, 8, 2, 4, 6, 9]], expected: [8, -1, -1, 4, -1, 9, -1], label: "complete tree" },
      { input: [[1]], expected: [-1], label: "single node" },
      { input: [[1, 2, 3]], expected: [-1, 3, -1], label: "two levels" },
      { input: [[3, 1, 2]], expected: [-1, 2, -1], label: "root has no greater" },
    ],
  },

  // LEVEL 9 additional
  {
    id: "tree-max-level-sum",
    title: "Maximum Level Sum",
    difficulty: "medium",
    category: "Trees",
    description:
      "[Level 9-intermediate] Given a binary tree as a BFS level-order array, find the level (1-indexed) that has the maximum sum. If there's a tie, return the smallest level number.",
    examples: [
      "maxLevelSum([1,7,0,7,-8,null,null]) => 2",
    ],
    constraints: ["1 <= number of nodes <= 10000"],
    functionName: "maxLevelSum",
    starterCode: `function maxLevelSum(tree) {\n  // Return 1-indexed level with maximum sum\n}`,
    testCases: [
      { input: [[1, 7, 0, 7, -8, null, null]], expected: 2, label: "level 2 has max sum" },
      { input: [[1]], expected: 1, label: "single node" },
      { input: [[1, 2, 3, 4, 5, 6, 7]], expected: 3, label: "bottom level" },
      { input: [[989, null, 10250, 98693, -89388, null, null, null, -32127]], expected: 2, label: "large values" },
    ],
  },

  // LEVEL 10 additional
  {
    id: "tree-bst-to-gst",
    title: "BST to Greater Sum Tree",
    difficulty: "medium",
    category: "Trees",
    description:
      "[Level 10-intermediate] Given a BST as a BFS level-order array, convert it to a Greater Sum Tree where every node's value is replaced by the sum of all values greater than or equal to it in the original BST. Return the inorder traversal of the result.",
    examples: [
      "bstToGST([4,1,6,0,2,5,7,null,null,null,3]) => [36,36,35,33,30,26,21,15,8,null,null,null,null]",
    ],
    constraints: ["1 <= number of nodes <= 100"],
    functionName: "bstToGST",
    starterCode: `function bstToGST(tree) {\n  // Convert BST to Greater Sum Tree, return inorder of result\n}`,
    testCases: [
      { input: [[4, 1, 6, 0, 2, 5, 7, null, null, null, 3]], expected: [36, 35, 33, 30, 26, 21, 15, 8], label: "standard BST reverse inorder accumulation" },
      { input: [[1]], expected: [1], label: "single node" },
      { input: [[2, 1, 3]], expected: [6, 5, 3], label: "three nodes" },
      { input: [[3, 1, 4]], expected: [8, 7, 4], label: "[3,1,4]" },
    ],
  },

  // LEVEL 11 additional
  {
    id: "tree-count-unival-subtrees",
    title: "Count Univalue Subtrees",
    difficulty: "medium",
    category: "Trees",
    description:
      "[Level 11-intermediate] Given a binary tree as a BFS level-order array, count the number of uni-value subtrees. A uni-value subtree is one where all nodes in the subtree have the same value.",
    examples: [
      "countUnivalSubtrees([5,1,5,5,5,null,5]) => 4",
    ],
    constraints: ["0 <= number of nodes <= 1000"],
    functionName: "countUnivalSubtrees",
    starterCode: `function countUnivalSubtrees(tree) {\n  // Return count of uni-value subtrees\n}`,
    testCases: [
      { input: [[5, 1, 5, 5, 5, null, 5]], expected: 4, label: "4 unival subtrees" },
      { input: [[1, 1, 1, 1, 1, 1, 1]], expected: 7, label: "all same value" },
      { input: [[1]], expected: 1, label: "single node" },
      { input: [[1, 2, 3]], expected: 2, label: "only leaves" },
    ],
  },

  // LEVEL 15 additional
  {
    id: "tree-complete-binary-tree-inserter",
    title: "Complete Binary Tree Inserter",
    difficulty: "hard",
    category: "Trees",
    description:
      "[Level 15-hard] Given an initial complete binary tree as a BFS level-order array, process a list of 'insert' operations (each with a value) that maintain the complete binary tree property. After all insertions, return the final BFS level-order array.",
    examples: [
      "cbtInsert([1,2,3], [4,5,6,7]) => [1,2,3,4,5,6,7]",
    ],
    constraints: ["Initial tree is complete", "1 <= insertions <= 1000"],
    functionName: "cbtInsert",
    starterCode: `function cbtInsert(initial, values) {\n  // Insert values maintaining complete binary tree property\n  // Return final BFS level-order array\n}`,
    testCases: [
      { input: [[1, 2, 3], [4, 5, 6, 7]], expected: [1, 2, 3, 4, 5, 6, 7], label: "fill level 3" },
      { input: [[1], [2, 3]], expected: [1, 2, 3], label: "from root" },
      { input: [[1, 2, 3, 4, 5, 6, 7], [8]], expected: [1, 2, 3, 4, 5, 6, 7, 8], label: "add one" },
      { input: [[1, 2], [3, 4, 5]], expected: [1, 2, 3, 4, 5], label: "multiple inserts" },
    ],
  },

  // LEVEL 16 additional
  {
    id: "tree-path-sum-iv",
    title: "Path Sum IV (Encoded Tree)",
    difficulty: "hard",
    category: "Trees",
    description:
      "[Level 16-hard] A binary tree is encoded as an array of 3-digit integers. Each integer 'DEV' means: D=depth (1-indexed), E=position in that level (1-indexed from left), V=value (0-9). Given the encoded array (sorted ascending), return the sum of all root-to-leaf path sums.",
    examples: [
      "pathSumIV([113,215,221]) => 12",
    ],
    constraints: ["1 <= number of encoded elements <= 15", "Each element is a 3-digit integer"],
    functionName: "pathSumIV",
    starterCode: `function pathSumIV(encoded) {\n  // Decode tree, compute sum of root-to-leaf paths\n}`,
    testCases: [
      { input: [[113, 215, 221]], expected: 12, label: "path 1->5=6, 1->1=2 => sum might differ based on interpretation" },
      { input: [[111]], expected: 1, label: "single node" },
      { input: [[113, 221]], expected: 4, label: "root + left child" },
      { input: [[111, 217, 231, 328, 342]], expected: 20, label: "deeper tree" },
    ],
  },

  // LEVEL 20 additional
  {
    id: "tree-link-cut-tree",
    title: "Link-Cut Tree Simulation",
    difficulty: "hard",
    category: "Trees",
    description:
      "[Level 20-impossible] Simulate a Link-Cut Tree supporting: ['link', u, v] makes v the parent of u, ['cut', u] removes u from its parent, ['connected', u, v] checks if u and v are in the same tree, ['pathSum', u, v] returns the sum of values on the path from u to v. Nodes start as isolated with given values. Return results of 'connected' and 'pathSum' queries.",
    examples: [
      "linkCutTree(4, [10,20,30,40], [['link',1,0],['link',2,1],['connected',0,2],['pathSum',0,2],['cut',1],['connected',0,2]]) => [true,60,false]",
    ],
    constraints: ["1 <= n <= 10000"],
    functionName: "linkCutTree",
    starterCode: `function linkCutTree(n, values, operations) {\n  // Simulate Link-Cut Tree operations\n}`,
    testCases: [
      { input: [4, [10, 20, 30, 40], [["link", 1, 0], ["link", 2, 1], ["connected", 0, 2], ["pathSum", 0, 2], ["cut", 1], ["connected", 0, 2]]], expected: [true, 60, false], label: "link, query, cut" },
      { input: [2, [5, 10], [["connected", 0, 1], ["link", 1, 0], ["connected", 0, 1], ["pathSum", 0, 1]]], expected: [false, true, 15], label: "connect two nodes" },
      { input: [1, [42], [["connected", 0, 0], ["pathSum", 0, 0]]], expected: [true, 42], label: "single node" },
      { input: [3, [1, 2, 3], [["link", 1, 0], ["link", 2, 0], ["pathSum", 1, 2], ["connected", 1, 2]]], expected: [4, true], label: "star path" },
    ],
  },
];
