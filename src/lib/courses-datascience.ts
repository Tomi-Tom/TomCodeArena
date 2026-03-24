import type { Challenge } from "./challenges";

export const datascienceChallenges: Challenge[] = [
  // ═══════════════════════════════════════════════════════
  // LEVEL 1-2: BEGINNER — Basic Statistics
  // ═══════════════════════════════════════════════════════

  // 1 ── Mean
  {
    id: "ds-mean",
    title: "Arithmetic Mean",
    difficulty: "1-beginner",
    category: "Data Science",
    description:
      "Level 1-beginner. Compute the arithmetic mean (average) of an array of numbers. Return the result as a number (not rounded).",
    examples: ["mean([1, 2, 3]) => 2", "mean([10, 20, 30, 40]) => 25"],
    constraints: ["1 <= arr.length <= 10^5", "Array contains finite numbers"],
    functionName: "mean",
    starterCode: `function mean(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3]], expected: 2, label: "mean([1,2,3])" },
      { input: [[10, 20, 30, 40]], expected: 25, label: "mean([10,20,30,40])" },
      { input: [[5]], expected: 5, label: "mean([5])" },
      { input: [[1, 1, 1, 1]], expected: 1, label: "mean([1,1,1,1])" },
      { input: [[-2, 0, 2]], expected: 0, label: "mean([-2,0,2])" },
    ],
  },

  // 2 ── Median
  {
    id: "ds-median",
    title: "Median",
    difficulty: "1-beginner",
    category: "Data Science",
    description:
      "Level 1-beginner. Compute the median of an array of numbers. For even-length arrays, return the average of the two middle values.",
    examples: ["median([3, 1, 2]) => 2", "median([1, 2, 3, 4]) => 2.5"],
    constraints: ["1 <= arr.length <= 10^5"],
    functionName: "median",
    starterCode: `function median(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[3, 1, 2]], expected: 2, label: "median([3,1,2])" },
      { input: [[1, 2, 3, 4]], expected: 2.5, label: "median([1,2,3,4])" },
      { input: [[5]], expected: 5, label: "median([5])" },
      { input: [[7, 1, 3, 5]], expected: 4, label: "median([7,1,3,5])" },
      { input: [[10, 20]], expected: 15, label: "median([10,20])" },
    ],
  },

  // 3 ── Mode
  {
    id: "ds-mode",
    title: "Mode",
    difficulty: "1-beginner",
    category: "Data Science",
    description:
      "Level 1-beginner. Find the mode(s) of an array of numbers. Return an array of modes sorted in ascending order. If all values appear equally often, return all values sorted.",
    examples: ["mode([1, 2, 2, 3]) => [2]", "mode([1, 1, 2, 2]) => [1, 2]"],
    constraints: ["1 <= arr.length <= 10^5"],
    functionName: "mode",
    starterCode: `function mode(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 2, 3]], expected: [2], label: "mode([1,2,2,3])" },
      { input: [[1, 1, 2, 2]], expected: [1, 2], label: "mode([1,1,2,2])" },
      { input: [[5]], expected: [5], label: "mode([5])" },
      { input: [[3, 3, 3, 1, 2]], expected: [3], label: "mode([3,3,3,1,2])" },
      { input: [[1, 2, 3]], expected: [1, 2, 3], label: "mode([1,2,3])" },
    ],
  },

  // 4 ── Variance
  {
    id: "ds-variance",
    title: "Population Variance",
    difficulty: "2-novice",
    category: "Data Science",
    description:
      "Level 2-novice. Compute the population variance of an array of numbers. Variance = average of squared deviations from the mean. Round to 4 decimal places.",
    examples: ["variance([2, 4, 4, 4, 5, 5, 7, 9]) => 4"],
    constraints: ["1 <= arr.length <= 10^5"],
    functionName: "variance",
    starterCode: `function variance(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[2, 4, 4, 4, 5, 5, 7, 9]], expected: 4, label: "variance([2,4,4,4,5,5,7,9])" },
      { input: [[1, 1, 1, 1]], expected: 0, label: "variance([1,1,1,1])" },
      { input: [[1, 2, 3, 4, 5]], expected: 2, label: "variance([1,2,3,4,5])" },
      { input: [[10]], expected: 0, label: "variance([10])" },
      { input: [[0, 10]], expected: 25, label: "variance([0,10])" },
    ],
  },

  // 5 ── Standard Deviation
  {
    id: "ds-stddev",
    title: "Standard Deviation",
    difficulty: "2-novice",
    category: "Data Science",
    description:
      "Level 2-novice. Compute the population standard deviation of an array. This is the square root of the population variance. Round to 4 decimal places.",
    examples: ["stddev([2, 4, 4, 4, 5, 5, 7, 9]) => 2"],
    constraints: ["1 <= arr.length <= 10^5"],
    functionName: "stddev",
    starterCode: `function stddev(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[2, 4, 4, 4, 5, 5, 7, 9]], expected: 2, label: "stddev([2,4,4,4,5,5,7,9])" },
      { input: [[1, 1, 1]], expected: 0, label: "stddev([1,1,1])" },
      { input: [[0, 10]], expected: 5, label: "stddev([0,10])" },
      { input: [[1, 2, 3, 4, 5]], expected: 1.4142, label: "stddev([1,2,3,4,5])" },
      { input: [[10, 10, 10]], expected: 0, label: "stddev([10,10,10])" },
    ],
  },

  // 6 ── Percentile
  {
    id: "ds-percentile",
    title: "Percentile",
    difficulty: "2-novice",
    category: "Data Science",
    description:
      "Level 2-novice. Given an array of numbers and a percentile p (0-100), compute the p-th percentile using linear interpolation. Sort the data, compute index = (p/100)*(n-1), and interpolate between the two surrounding values. Round to 4 decimal places.",
    examples: ["percentile([15, 20, 35, 40, 50], 40) => 27"],
    constraints: ["1 <= arr.length <= 10^5", "0 <= p <= 100"],
    functionName: "percentile",
    starterCode: `function percentile(arr, p) {\n  // Your code here\n}`,
    testCases: [
      { input: [[15, 20, 35, 40, 50], 40], expected: 29, label: "percentile([15,20,35,40,50], 40)" },
      { input: [[1, 2, 3, 4, 5], 0], expected: 1, label: "percentile([1..5], 0)" },
      { input: [[1, 2, 3, 4, 5], 100], expected: 5, label: "percentile([1..5], 100)" },
      { input: [[1, 2, 3, 4, 5], 50], expected: 3, label: "percentile([1..5], 50)" },
      { input: [[10, 20, 30, 40], 25], expected: 17.5, label: "percentile([10,20,30,40], 25)" },
    ],
  },

  // 7 ── Range
  {
    id: "ds-range",
    title: "Range",
    difficulty: "1-beginner",
    category: "Data Science",
    description:
      "Level 1-beginner. Compute the range of an array of numbers (max - min).",
    examples: ["range([1, 5, 3, 9, 2]) => 8"],
    constraints: ["1 <= arr.length <= 10^5"],
    functionName: "range",
    starterCode: `function range(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 5, 3, 9, 2]], expected: 8, label: "range([1,5,3,9,2])" },
      { input: [[5, 5, 5]], expected: 0, label: "range([5,5,5])" },
      { input: [[-3, 7]], expected: 10, label: "range([-3,7])" },
      { input: [[42]], expected: 0, label: "range([42])" },
      { input: [[0, 100, 50]], expected: 100, label: "range([0,100,50])" },
    ],
  },

  // 8 ── Weighted Mean
  {
    id: "ds-weighted-mean",
    title: "Weighted Mean",
    difficulty: "2-novice",
    category: "Data Science",
    description:
      "Level 2-novice. Compute the weighted mean given arrays of values and weights. weighted_mean = sum(values[i]*weights[i]) / sum(weights). Round to 4 decimal places.",
    examples: ["weightedMean([3, 5, 7], [1, 2, 1]) => 5"],
    constraints: ["values.length === weights.length", "All weights are positive"],
    functionName: "weightedMean",
    starterCode: `function weightedMean(values, weights) {\n  // Your code here\n}`,
    testCases: [
      { input: [[3, 5, 7], [1, 2, 1]], expected: 5, label: "weightedMean([3,5,7],[1,2,1])" },
      { input: [[10, 20], [1, 1]], expected: 15, label: "weightedMean([10,20],[1,1])" },
      { input: [[10, 20], [3, 1]], expected: 12.5, label: "weightedMean([10,20],[3,1])" },
      { input: [[5], [2]], expected: 5, label: "weightedMean([5],[2])" },
      { input: [[0, 100], [1, 1]], expected: 50, label: "weightedMean([0,100],[1,1])" },
    ],
  },

  // ═══════════════════════════════════════════════════════
  // LEVEL 3-4: BASIC — Data Preprocessing
  // ═══════════════════════════════════════════════════════

  // 9 ── Min-Max Normalization
  {
    id: "ds-normalize",
    title: "Min-Max Normalization",
    difficulty: "3-basic",
    category: "Data Science",
    description:
      "Level 3-basic. Normalize an array of numbers to the range [0, 1] using min-max normalization: (x - min) / (max - min). If all values are equal, return an array of 0s. Round each value to 4 decimal places.",
    examples: ["normalize([1, 2, 3, 4, 5]) => [0, 0.25, 0.5, 0.75, 1]"],
    constraints: ["1 <= arr.length <= 10^5"],
    functionName: "normalize",
    starterCode: `function normalize(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5]], expected: [0, 0.25, 0.5, 0.75, 1], label: "normalize([1..5])" },
      { input: [[0, 10]], expected: [0, 1], label: "normalize([0,10])" },
      { input: [[5, 5, 5]], expected: [0, 0, 0], label: "normalize([5,5,5])" },
      { input: [[10, 20, 30]], expected: [0, 0.5, 1], label: "normalize([10,20,30])" },
      { input: [[-5, 0, 5]], expected: [0, 0.5, 1], label: "normalize([-5,0,5])" },
    ],
  },

  // 10 ── Z-Score Standardization
  {
    id: "ds-standardize",
    title: "Z-Score Standardization",
    difficulty: "3-basic",
    category: "Data Science",
    description:
      "Level 3-basic. Standardize an array using z-score: (x - mean) / stddev. If stddev is 0, return an array of 0s. Round each value to 4 decimal places.",
    examples: ["standardize([2, 4, 4, 4, 5, 5, 7, 9]) => [-1.5, -0.5, -0.5, -0.5, 0, 0, 1, 2]"],
    constraints: ["1 <= arr.length <= 10^5"],
    functionName: "standardize",
    starterCode: `function standardize(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[2, 4, 4, 4, 5, 5, 7, 9]], expected: [-1.5, -0.5, -0.5, -0.5, 0, 0, 1, 2], label: "standardize basic" },
      { input: [[5, 5, 5]], expected: [0, 0, 0], label: "standardize equal values" },
      { input: [[0, 10]], expected: [-1, 1], label: "standardize([0,10])" },
      { input: [[1, 2, 3]], expected: [-1.2247, 0, 1.2247], label: "standardize([1,2,3])" },
      { input: [[100]], expected: [0], label: "standardize single value" },
    ],
  },

  // 11 ── Outlier Detection (IQR)
  {
    id: "ds-outliers-iqr",
    title: "Outlier Detection (IQR)",
    difficulty: "4-easy",
    category: "Data Science",
    description:
      "Level 4-easy. Detect outliers using the IQR method. Q1 is the 25th percentile, Q3 is the 75th percentile, IQR = Q3 - Q1. A value is an outlier if it is below Q1 - 1.5*IQR or above Q3 + 1.5*IQR. Return the outliers sorted ascending. Use linear interpolation for percentiles.",
    examples: ["outliersIQR([1, 2, 3, 4, 5, 100]) => [100]"],
    constraints: ["3 <= arr.length <= 10^5"],
    functionName: "outliersIQR",
    starterCode: `function outliersIQR(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5, 100]], expected: [100], label: "outliersIQR with 100" },
      { input: [[1, 2, 3, 4, 5]], expected: [], label: "outliersIQR no outliers" },
      { input: [[-100, 1, 2, 3, 4, 5]], expected: [-100], label: "outliersIQR negative outlier" },
      { input: [[10, 10, 10, 10, 10]], expected: [], label: "outliersIQR all same" },
      { input: [[-50, 1, 2, 3, 4, 5, 50]], expected: [-50, 50], label: "outliersIQR both sides" },
    ],
  },

  // 12 ── Outlier Detection (Z-Score)
  {
    id: "ds-outliers-zscore",
    title: "Outlier Detection (Z-Score)",
    difficulty: "4-easy",
    category: "Data Science",
    description:
      "Level 4-easy. Detect outliers using z-score. A value is an outlier if its absolute z-score exceeds a given threshold (default 2). Return outliers sorted ascending.",
    examples: ["outliersZScore([1, 2, 3, 4, 5, 100], 2) => [100]"],
    constraints: ["1 <= arr.length <= 10^5", "threshold > 0"],
    functionName: "outliersZScore",
    starterCode: `function outliersZScore(arr, threshold) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5, 100], 2], expected: [100], label: "outliersZScore with 100" },
      { input: [[1, 2, 3, 4, 5], 2], expected: [], label: "outliersZScore no outliers" },
      { input: [[10, 10, 10, 10, 10], 2], expected: [], label: "outliersZScore all same" },
      { input: [[-100, 1, 2, 3, 4, 5, 100], 2], expected: [-100, 100], label: "outliersZScore both sides" },
      { input: [[1, 2, 3, 4, 100], 1.5], expected: [100], label: "outliersZScore threshold 1.5" },
    ],
  },

  // 13 ── Simple Moving Average
  {
    id: "ds-moving-average",
    title: "Simple Moving Average",
    difficulty: "3-basic",
    category: "Data Science",
    description:
      "Level 3-basic. Compute the simple moving average of an array with a given window size k. Return an array where each element is the average of the current and previous k-1 elements. The output array has length n - k + 1. Round each value to 4 decimal places.",
    examples: ["movingAverage([1, 2, 3, 4, 5], 3) => [2, 3, 4]"],
    constraints: ["1 <= k <= arr.length"],
    functionName: "movingAverage",
    starterCode: `function movingAverage(arr, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5], 3], expected: [2, 3, 4], label: "movingAverage k=3" },
      { input: [[1, 2, 3, 4, 5], 1], expected: [1, 2, 3, 4, 5], label: "movingAverage k=1" },
      { input: [[1, 2, 3, 4, 5], 5], expected: [3], label: "movingAverage k=5" },
      { input: [[10, 20, 30], 2], expected: [15, 25], label: "movingAverage k=2" },
      { input: [[4, 4, 4, 4], 2], expected: [4, 4, 4], label: "movingAverage constant" },
    ],
  },

  // 14 ── Exponential Moving Average
  {
    id: "ds-ema",
    title: "Exponential Moving Average",
    difficulty: "4-easy",
    category: "Data Science",
    description:
      "Level 4-easy. Compute the exponential moving average (EMA) of an array with smoothing factor alpha (0 < alpha <= 1). EMA[0] = arr[0], EMA[i] = alpha * arr[i] + (1-alpha) * EMA[i-1]. Return the array of EMA values, each rounded to 4 decimal places.",
    examples: ["ema([1, 2, 3, 4, 5], 0.5) => [1, 1.5, 2.25, 3.125, 4.0625]"],
    constraints: ["1 <= arr.length <= 10^5", "0 < alpha <= 1"],
    functionName: "ema",
    starterCode: `function ema(arr, alpha) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5], 0.5], expected: [1, 1.5, 2.25, 3.125, 4.0625], label: "ema alpha=0.5" },
      { input: [[1, 2, 3], 1], expected: [1, 2, 3], label: "ema alpha=1" },
      { input: [[10, 10, 10], 0.5], expected: [10, 10, 10], label: "ema constant" },
      { input: [[5, 10], 0.3], expected: [5, 6.5], label: "ema alpha=0.3" },
      { input: [[0, 100], 0.1], expected: [0, 10], label: "ema big jump" },
    ],
  },

  // 15 ── Cumulative Sum
  {
    id: "ds-cumsum",
    title: "Cumulative Sum",
    difficulty: "3-basic",
    category: "Data Science",
    description:
      "Level 3-basic. Compute the cumulative sum of an array. Return an array where element i is the sum of all elements from index 0 to i.",
    examples: ["cumsum([1, 2, 3, 4]) => [1, 3, 6, 10]"],
    constraints: ["1 <= arr.length <= 10^5"],
    functionName: "cumsum",
    starterCode: `function cumsum(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4]], expected: [1, 3, 6, 10], label: "cumsum([1,2,3,4])" },
      { input: [[5]], expected: [5], label: "cumsum([5])" },
      { input: [[1, -1, 1, -1]], expected: [1, 0, 1, 0], label: "cumsum alternating" },
      { input: [[0, 0, 0]], expected: [0, 0, 0], label: "cumsum zeros" },
      { input: [[10, 20, 30]], expected: [10, 30, 60], label: "cumsum([10,20,30])" },
    ],
  },

  // 16 ── Histogram / Frequency Binning
  {
    id: "ds-histogram",
    title: "Histogram Binning",
    difficulty: "4-easy",
    category: "Data Science",
    description:
      "Level 4-easy. Given an array of numbers and a number of bins, create a histogram. Divide the range [min, max] into equal-width bins and count how many values fall into each bin. Values on a bin boundary go into the lower bin (except the last bin which includes the max). Return an array of counts.",
    examples: ["histogram([1, 2, 3, 4, 5, 6], 3) => [2, 2, 2]"],
    constraints: ["1 <= arr.length <= 10^5", "1 <= numBins <= arr.length"],
    functionName: "histogram",
    starterCode: `function histogram(arr, numBins) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5, 6], 3], expected: [2, 2, 2], label: "histogram 3 bins" },
      { input: [[1, 2, 3, 4, 5, 6], 1], expected: [6], label: "histogram 1 bin" },
      { input: [[1, 1, 1, 1], 2], expected: [0, 4], label: "histogram all same" },
      { input: [[0, 5, 10], 2], expected: [2, 1], label: "histogram 2 bins" },
      { input: [[1, 2, 3, 4], 4], expected: [1, 1, 1, 1], label: "histogram 4 bins" },
    ],
  },

  // ═══════════════════════════════════════════════════════
  // LEVEL 5-6: INTERMEDIATE — Regression & Correlation
  // ═══════════════════════════════════════════════════════

  // 17 ── Covariance
  {
    id: "ds-covariance",
    title: "Covariance",
    difficulty: "5-elementary",
    category: "Data Science",
    description:
      "Level 5-elementary. Compute the population covariance between two arrays x and y. cov(x,y) = mean((x-mean_x)*(y-mean_y)). Round to 4 decimal places.",
    examples: ["covariance([1, 2, 3], [4, 5, 6]) => 0.6667"],
    constraints: ["x.length === y.length", "x.length >= 1"],
    functionName: "covariance",
    starterCode: `function covariance(x, y) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5], [2, 4, 6, 8, 10]], expected: 4, label: "covariance perfect positive" },
      { input: [[1, 2, 3, 4, 5], [10, 8, 6, 4, 2]], expected: -4, label: "covariance perfect negative" },
      { input: [[1, 2, 3], [4, 5, 6]], expected: 0.6667, label: "covariance([1,2,3],[4,5,6])" },
      { input: [[5, 5, 5], [1, 2, 3]], expected: 0, label: "covariance zero" },
      { input: [[1, 2], [3, 4]], expected: 0.25, label: "covariance 2 elements" },
    ],
  },

  // 18 ── Pearson Correlation
  {
    id: "ds-correlation",
    title: "Pearson Correlation Coefficient",
    difficulty: "5-elementary",
    category: "Data Science",
    description:
      "Level 5-elementary. Compute the Pearson correlation coefficient between two arrays. r = cov(x,y) / (stddev_x * stddev_y). If either stddev is 0, return 0. Round to 4 decimal places.",
    examples: ["correlation([1, 2, 3], [2, 4, 6]) => 1"],
    constraints: ["x.length === y.length >= 2"],
    functionName: "correlation",
    starterCode: `function correlation(x, y) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5], [2, 4, 6, 8, 10]], expected: 1, label: "correlation perfect positive" },
      { input: [[1, 2, 3, 4, 5], [10, 8, 6, 4, 2]], expected: -1, label: "correlation perfect negative" },
      { input: [[1, 2, 3], [1, 2, 3]], expected: 1, label: "correlation identical" },
      { input: [[5, 5, 5], [1, 2, 3]], expected: 0, label: "correlation zero variance" },
      { input: [[1, 2, 3, 4], [1, 3, 2, 4]], expected: 0.8, label: "correlation partial" },
    ],
  },

  // 19 ── Simple Linear Regression
  {
    id: "ds-linear-regression",
    title: "Simple Linear Regression",
    difficulty: "6-intermediate-low",
    category: "Data Science",
    description:
      "Level 6-intermediate-low. Fit a simple linear regression y = slope * x + intercept using the least-squares method. Return an object {slope, intercept} with values rounded to 4 decimal places.",
    examples: ['linearRegression([1,2,3,4,5], [2,4,6,8,10]) => {slope: 2, intercept: 0}'],
    constraints: ["x.length === y.length >= 2"],
    functionName: "linearRegression",
    starterCode: `function linearRegression(x, y) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5], [2, 4, 6, 8, 10]], expected: { slope: 2, intercept: 0 }, label: "perfect linear y=2x" },
      { input: [[1, 2, 3], [3, 5, 7]], expected: { slope: 2, intercept: 1 }, label: "y=2x+1" },
      { input: [[0, 1, 2], [1, 1, 1]], expected: { slope: 0, intercept: 1 }, label: "horizontal line" },
      { input: [[1, 2, 3, 4], [1, 3, 2, 4]], expected: { slope: 0.8, intercept: 0.5 }, label: "noisy data" },
      { input: [[0, 1], [0, 1]], expected: { slope: 1, intercept: 0 }, label: "y=x" },
    ],
  },

  // 20 ── R-Squared
  {
    id: "ds-r-squared",
    title: "R-Squared (Coefficient of Determination)",
    difficulty: "6-intermediate-low",
    category: "Data Science",
    description:
      "Level 6-intermediate-low. Compute R-squared for predictions vs actual values. R² = 1 - (SS_res / SS_tot) where SS_res = sum((actual-predicted)²) and SS_tot = sum((actual-mean_actual)²). If SS_tot is 0, return 1 if SS_res is 0, else 0. Round to 4 decimal places.",
    examples: ["rSquared([1,2,3], [1,2,3]) => 1"],
    constraints: ["actual.length === predicted.length >= 1"],
    functionName: "rSquared",
    starterCode: `function rSquared(actual, predicted) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3], [1, 2, 3]], expected: 1, label: "rSquared perfect" },
      { input: [[1, 2, 3], [2, 2, 2]], expected: 0, label: "rSquared mean prediction" },
      { input: [[1, 2, 3, 4], [1.1, 1.9, 3.1, 3.9]], expected: 0.9967, label: "rSquared close fit" },
      { input: [[5, 5, 5], [5, 5, 5]], expected: 1, label: "rSquared all same" },
      { input: [[1, 2, 3], [3, 2, 1]], expected: -3, label: "rSquared bad fit" },
    ],
  },

  // 21 ── Gradient Descent (1D)
  {
    id: "ds-gradient-descent",
    title: "Gradient Descent for Linear Regression",
    difficulty: "6-intermediate-low",
    category: "Data Science",
    description:
      "Level 6-intermediate-low. Implement gradient descent to find the slope and intercept for simple linear regression. Given x, y arrays, learning rate, and number of iterations, return {slope, intercept} rounded to 4 decimal places. Update rules: slope -= lr * dL/dSlope, intercept -= lr * dL/dIntercept where L = MSE.",
    examples: ['gradientDescent([1,2,3], [2,4,6], 0.01, 1000) => {slope: ~2, intercept: ~0}'],
    constraints: ["x.length === y.length >= 2", "lr > 0", "iterations >= 1"],
    functionName: "gradientDescent",
    starterCode: `function gradientDescent(x, y, lr, iterations) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5], [2, 4, 6, 8, 10], 0.01, 5000], expected: { slope: 2, intercept: 0 }, label: "GD y=2x" },
      { input: [[0, 1, 2], [1, 3, 5], 0.01, 5000], expected: { slope: 2, intercept: 1 }, label: "GD y=2x+1" },
      { input: [[1, 2, 3], [1, 2, 3], 0.01, 5000], expected: { slope: 1, intercept: 0 }, label: "GD y=x" },
      { input: [[0, 1], [0, 2], 0.1, 1000], expected: { slope: 2, intercept: 0 }, label: "GD 2 points" },
      { input: [[1, 2, 3, 4], [3, 5, 7, 9], 0.01, 5000], expected: { slope: 2, intercept: 1 }, label: "GD y=2x+1 v2" },
    ],
  },

  // 22 ── Predict with Linear Model
  {
    id: "ds-predict-linear",
    title: "Linear Model Prediction",
    difficulty: "5-elementary",
    category: "Data Science",
    description:
      "Level 5-elementary. Given slope, intercept, and an array of x values, return predictions y = slope * x + intercept. Round each to 4 decimal places.",
    examples: ["predictLinear(2, 1, [1, 2, 3]) => [3, 5, 7]"],
    constraints: ["x.length >= 1"],
    functionName: "predictLinear",
    starterCode: `function predictLinear(slope, intercept, x) {\n  // Your code here\n}`,
    testCases: [
      { input: [2, 1, [1, 2, 3]], expected: [3, 5, 7], label: "predict y=2x+1" },
      { input: [0, 5, [1, 2, 3]], expected: [5, 5, 5], label: "predict constant" },
      { input: [1, 0, [0, 1, 2]], expected: [0, 1, 2], label: "predict y=x" },
      { input: [-1, 10, [0, 5, 10]], expected: [10, 5, 0], label: "predict negative slope" },
      { input: [0.5, 0.5, [0, 2, 4]], expected: [0.5, 1.5, 2.5], label: "predict fractional" },
    ],
  },

  // 23 ── Mean Squared Error
  {
    id: "ds-mse",
    title: "Mean Squared Error",
    difficulty: "5-elementary",
    category: "Data Science",
    description:
      "Level 5-elementary. Compute the mean squared error between actual and predicted arrays. MSE = (1/n) * sum((actual[i] - predicted[i])²). Round to 4 decimal places.",
    examples: ["mse([1, 2, 3], [1, 2, 3]) => 0"],
    constraints: ["actual.length === predicted.length >= 1"],
    functionName: "mse",
    starterCode: `function mse(actual, predicted) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3], [1, 2, 3]], expected: 0, label: "mse perfect" },
      { input: [[1, 2, 3], [2, 3, 4]], expected: 1, label: "mse off by 1" },
      { input: [[0, 0], [1, 1]], expected: 1, label: "mse([0,0],[1,1])" },
      { input: [[1, 2, 3], [1.5, 2.5, 3.5]], expected: 0.25, label: "mse off by 0.5" },
      { input: [[10], [12]], expected: 4, label: "mse single value" },
    ],
  },

  // 24 ── Mean Absolute Error
  {
    id: "ds-mae",
    title: "Mean Absolute Error",
    difficulty: "5-elementary",
    category: "Data Science",
    description:
      "Level 5-elementary. Compute the mean absolute error between actual and predicted arrays. MAE = (1/n) * sum(|actual[i] - predicted[i]|). Round to 4 decimal places.",
    examples: ["mae([1, 2, 3], [2, 3, 4]) => 1"],
    constraints: ["actual.length === predicted.length >= 1"],
    functionName: "mae",
    starterCode: `function mae(actual, predicted) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3], [1, 2, 3]], expected: 0, label: "mae perfect" },
      { input: [[1, 2, 3], [2, 3, 4]], expected: 1, label: "mae off by 1" },
      { input: [[0, 0], [1, -1]], expected: 1, label: "mae([0,0],[1,-1])" },
      { input: [[10, 20], [12, 18]], expected: 2, label: "mae mixed" },
      { input: [[5], [8]], expected: 3, label: "mae single" },
    ],
  },

  // ═══════════════════════════════════════════════════════
  // LEVEL 7-8: INTERMEDIATE — Distance Metrics & Clustering
  // ═══════════════════════════════════════════════════════

  // 25 ── Euclidean Distance
  {
    id: "ds-euclidean",
    title: "Euclidean Distance",
    difficulty: "7-intermediate",
    category: "Data Science",
    description:
      "Level 7-intermediate. Compute the Euclidean distance between two n-dimensional points (arrays). Round to 4 decimal places.",
    examples: ["euclidean([0, 0], [3, 4]) => 5"],
    constraints: ["a.length === b.length >= 1"],
    functionName: "euclidean",
    starterCode: `function euclidean(a, b) {\n  // Your code here\n}`,
    testCases: [
      { input: [[0, 0], [3, 4]], expected: 5, label: "euclidean 3-4-5" },
      { input: [[1, 2, 3], [4, 6, 3]], expected: 5, label: "euclidean 3D" },
      { input: [[0], [5]], expected: 5, label: "euclidean 1D" },
      { input: [[1, 1], [1, 1]], expected: 0, label: "euclidean same point" },
      { input: [[0, 0, 0], [1, 1, 1]], expected: 1.7321, label: "euclidean unit cube" },
    ],
  },

  // 26 ── Manhattan Distance
  {
    id: "ds-manhattan",
    title: "Manhattan Distance",
    difficulty: "7-intermediate",
    category: "Data Science",
    description:
      "Level 7-intermediate. Compute the Manhattan (L1) distance between two n-dimensional points. Round to 4 decimal places.",
    examples: ["manhattan([0, 0], [3, 4]) => 7"],
    constraints: ["a.length === b.length >= 1"],
    functionName: "manhattan",
    starterCode: `function manhattan(a, b) {\n  // Your code here\n}`,
    testCases: [
      { input: [[0, 0], [3, 4]], expected: 7, label: "manhattan 2D" },
      { input: [[1, 2, 3], [4, 6, 3]], expected: 7, label: "manhattan 3D" },
      { input: [[0], [5]], expected: 5, label: "manhattan 1D" },
      { input: [[1, 1], [1, 1]], expected: 0, label: "manhattan same" },
      { input: [[-1, -2], [1, 2]], expected: 6, label: "manhattan negative" },
    ],
  },

  // 27 ── Cosine Similarity
  {
    id: "ds-cosine-similarity",
    title: "Cosine Similarity",
    difficulty: "7-intermediate",
    category: "Data Science",
    description:
      "Level 7-intermediate. Compute the cosine similarity between two vectors. cos_sim = dot(a,b) / (||a|| * ||b||). If either vector has zero magnitude, return 0. Round to 4 decimal places.",
    examples: ["cosineSimilarity([1, 0], [0, 1]) => 0"],
    constraints: ["a.length === b.length >= 1"],
    functionName: "cosineSimilarity",
    starterCode: `function cosineSimilarity(a, b) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 0], [0, 1]], expected: 0, label: "cosine orthogonal" },
      { input: [[1, 2, 3], [1, 2, 3]], expected: 1, label: "cosine identical" },
      { input: [[1, 0], [1, 0]], expected: 1, label: "cosine same direction" },
      { input: [[1, 0], [-1, 0]], expected: -1, label: "cosine opposite" },
      { input: [[3, 4], [4, 3]], expected: 0.96, label: "cosine similar" },
    ],
  },

  // 28 ── K-Nearest Neighbors
  {
    id: "ds-knn",
    title: "KNN Classification",
    difficulty: "8-intermediate-high",
    category: "Data Science",
    description:
      "Level 8-intermediate-high. Implement K-Nearest Neighbors classification. Given training data (array of {point, label}), a query point, and k, find the k nearest neighbors using Euclidean distance and return the majority label. Break ties by choosing the label that appears among the closest neighbor.",
    examples: ['knn([{point:[0,0],label:"A"},{point:[1,1],label:"B"}], [0,0.1], 1) => "A"'],
    constraints: ["1 <= k <= data.length"],
    functionName: "knn",
    starterCode: `function knn(data, query, k) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          [{ point: [0, 0], label: "A" }, { point: [1, 1], label: "B" }, { point: [0, 1], label: "A" }],
          [0, 0.5],
          1,
        ],
        expected: "A",
        label: "knn k=1 closest A",
      },
      {
        input: [
          [{ point: [0, 0], label: "A" }, { point: [1, 1], label: "B" }, { point: [2, 2], label: "B" }],
          [1.5, 1.5],
          2,
        ],
        expected: "B",
        label: "knn k=2 majority B",
      },
      {
        input: [
          [{ point: [0, 0], label: "X" }, { point: [10, 10], label: "Y" }],
          [1, 1],
          1,
        ],
        expected: "X",
        label: "knn k=1 near origin",
      },
      {
        input: [
          [{ point: [0, 0], label: "A" }, { point: [0, 1], label: "A" }, { point: [1, 0], label: "B" }, { point: [1, 1], label: "B" }],
          [0.4, 0.4],
          3,
        ],
        expected: "A",
        label: "knn k=3 majority A",
      },
      {
        input: [
          [{ point: [5], label: "C" }, { point: [10], label: "D" }, { point: [6], label: "C" }],
          [7],
          3,
        ],
        expected: "C",
        label: "knn 1D k=3",
      },
    ],
  },

  // 29 ── K-Means Clustering
  {
    id: "ds-kmeans",
    title: "K-Means Clustering",
    difficulty: "8-intermediate-high",
    category: "Data Science",
    description:
      "Level 8-intermediate-high. Implement K-Means clustering. Given data points, initial centroids, and max iterations, perform K-Means. Assign each point to the nearest centroid (Euclidean), then update centroids to be the mean of assigned points. Return the final cluster assignments as an array of centroid indices (0-based). If a centroid has no points, keep it unchanged.",
    examples: ["kmeans([[0,0],[1,1],[10,10],[11,11]], [[0,0],[10,10]], 10) => [0,0,1,1]"],
    constraints: ["points.length >= k", "centroids.length = k"],
    functionName: "kmeans",
    starterCode: `function kmeans(points, centroids, maxIter) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[0, 0], [1, 1], [10, 10], [11, 11]], [[0, 0], [10, 10]], 10],
        expected: [0, 0, 1, 1],
        label: "kmeans 2 clusters clear",
      },
      {
        input: [[[0], [1], [100], [101]], [[0], [100]], 10],
        expected: [0, 0, 1, 1],
        label: "kmeans 1D",
      },
      {
        input: [[[5, 5]], [[5, 5], [10, 10]], 10],
        expected: [0],
        label: "kmeans single point",
      },
      {
        input: [[[0, 0], [0, 1], [1, 0], [10, 10], [10, 11], [11, 10]], [[0, 0], [10, 10]], 20],
        expected: [0, 0, 0, 1, 1, 1],
        label: "kmeans 3+3",
      },
      {
        input: [[[1, 0], [0, 1], [-1, 0], [0, -1]], [[1, 0], [-1, 0]], 10],
        expected: [0, 0, 1, 1],
        label: "kmeans cardinal directions",
      },
    ],
  },

  // 30 ── Distance Matrix
  {
    id: "ds-distance-matrix",
    title: "Distance Matrix",
    difficulty: "7-intermediate",
    category: "Data Science",
    description:
      "Level 7-intermediate. Compute a distance matrix for a set of points using Euclidean distance. Return a 2D array where result[i][j] is the distance between points[i] and points[j]. Round each value to 4 decimal places.",
    examples: ["distanceMatrix([[0,0],[3,4]]) => [[0,5],[5,0]]"],
    constraints: ["1 <= points.length <= 100"],
    functionName: "distanceMatrix",
    starterCode: `function distanceMatrix(points) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[0, 0], [3, 4]]],
        expected: [[0, 5], [5, 0]],
        label: "distMatrix 2 points",
      },
      {
        input: [[[0, 0], [1, 0], [0, 1]]],
        expected: [[0, 1, 1], [1, 0, 1.4142], [1, 1.4142, 0]],
        label: "distMatrix 3 points",
      },
      {
        input: [[[0], [3], [7]]],
        expected: [[0, 3, 7], [3, 0, 4], [7, 4, 0]],
        label: "distMatrix 1D",
      },
      {
        input: [[[5, 5]]],
        expected: [[0]],
        label: "distMatrix single point",
      },
      {
        input: [[[0, 0], [0, 0]]],
        expected: [[0, 0], [0, 0]],
        label: "distMatrix same points",
      },
    ],
  },

  // 31 ── Silhouette Score (single point)
  {
    id: "ds-silhouette",
    title: "Silhouette Coefficient",
    difficulty: "8-intermediate-high",
    category: "Data Science",
    description:
      "Level 8-intermediate-high. Compute the mean silhouette coefficient for a clustering. For each point, a = mean distance to other points in the same cluster, b = min mean distance to points in any other cluster. silhouette = (b - a) / max(a, b). If a cluster has only one point, its silhouette is 0. Return the mean silhouette rounded to 4 decimal places.",
    examples: ["silhouette([[0,0],[1,0],[10,0],[11,0]], [0,0,1,1]) => close to 1"],
    constraints: ["points.length >= 2", "At least 2 clusters"],
    functionName: "silhouette",
    starterCode: `function silhouette(points, labels) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[0, 0], [1, 0], [10, 0], [11, 0]], [0, 0, 1, 1]],
        expected: 0.8909,
        label: "silhouette good clustering",
      },
      {
        input: [[[0], [1], [2], [3]], [0, 0, 1, 1]],
        expected: 0.5,
        label: "silhouette 1D",
      },
      {
        input: [[[0, 0], [10, 10]], [0, 1]],
        expected: 0,
        label: "silhouette singletons",
      },
      {
        input: [[[0], [1], [10], [11], [12]], [0, 0, 1, 1, 1]],
        expected: 0.8095,
        label: "silhouette uneven clusters",
      },
      {
        input: [[[0, 0], [0, 1], [1, 0], [1, 1]], [0, 1, 0, 1]],
        expected: -0.2929,
        label: "silhouette bad clustering",
      },
    ],
  },

  // 32 ── Minkowski Distance
  {
    id: "ds-minkowski",
    title: "Minkowski Distance",
    difficulty: "7-intermediate",
    category: "Data Science",
    description:
      "Level 7-intermediate. Compute the Minkowski distance of order p between two vectors. d = (sum(|a[i]-b[i]|^p))^(1/p). Round to 4 decimal places.",
    examples: ["minkowski([0, 0], [3, 4], 2) => 5"],
    constraints: ["a.length === b.length >= 1", "p >= 1"],
    functionName: "minkowski",
    starterCode: `function minkowski(a, b, p) {\n  // Your code here\n}`,
    testCases: [
      { input: [[0, 0], [3, 4], 2], expected: 5, label: "minkowski p=2 (euclidean)" },
      { input: [[0, 0], [3, 4], 1], expected: 7, label: "minkowski p=1 (manhattan)" },
      { input: [[1, 2, 3], [4, 6, 3], 2], expected: 5, label: "minkowski 3D p=2" },
      { input: [[0], [5], 3], expected: 5, label: "minkowski 1D p=3" },
      { input: [[0, 0], [1, 1], 3], expected: 1.2599, label: "minkowski p=3" },
    ],
  },

  // ═══════════════════════════════════════════════════════
  // LEVEL 9-10: ADVANCED — Decision Trees & Information Theory
  // ═══════════════════════════════════════════════════════

  // 33 ── Entropy
  {
    id: "ds-entropy",
    title: "Shannon Entropy",
    difficulty: "9-advanced-low",
    category: "Data Science",
    description:
      "Level 9-advanced-low. Compute the Shannon entropy of a list of labels. H = -sum(p_i * log2(p_i)) where p_i is the probability of each unique label. Round to 4 decimal places.",
    examples: ['entropy(["A","A","B","B"]) => 1'],
    constraints: ["labels.length >= 1"],
    functionName: "entropy",
    starterCode: `function entropy(labels) {\n  // Your code here\n}`,
    testCases: [
      { input: [["A", "A", "B", "B"]], expected: 1, label: "entropy 50/50" },
      { input: [["A", "A", "A"]], expected: 0, label: "entropy pure" },
      { input: [["A", "B", "C", "D"]], expected: 2, label: "entropy 4 equal" },
      { input: [["A", "A", "A", "B"]], expected: 0.8113, label: "entropy 3:1" },
      { input: [["X"]], expected: 0, label: "entropy single" },
    ],
  },

  // 34 ── Gini Impurity
  {
    id: "ds-gini",
    title: "Gini Impurity",
    difficulty: "9-advanced-low",
    category: "Data Science",
    description:
      "Level 9-advanced-low. Compute the Gini impurity of a list of labels. Gini = 1 - sum(p_i²). Round to 4 decimal places.",
    examples: ['gini(["A","A","B","B"]) => 0.5'],
    constraints: ["labels.length >= 1"],
    functionName: "gini",
    starterCode: `function gini(labels) {\n  // Your code here\n}`,
    testCases: [
      { input: [["A", "A", "B", "B"]], expected: 0.5, label: "gini 50/50" },
      { input: [["A", "A", "A"]], expected: 0, label: "gini pure" },
      { input: [["A", "B", "C"]], expected: 0.6667, label: "gini 3 equal" },
      { input: [["A", "A", "A", "B"]], expected: 0.375, label: "gini 3:1" },
      { input: [["X"]], expected: 0, label: "gini single" },
    ],
  },

  // 35 ── Information Gain
  {
    id: "ds-information-gain",
    title: "Information Gain",
    difficulty: "10-advanced",
    category: "Data Science",
    description:
      "Level 10-advanced. Compute the information gain of splitting a dataset by a given feature. IG = H(parent) - sum((|child_i|/|parent|) * H(child_i)). Takes parent labels and an array of child label arrays (the split). Round to 4 decimal places.",
    examples: ['infoGain(["A","A","B","B"], [["A","A"],["B","B"]]) => 1'],
    constraints: ["parent.length >= 1", "children arrays partition the parent"],
    functionName: "infoGain",
    starterCode: `function infoGain(parent, children) {\n  // Your code here\n}`,
    testCases: [
      { input: [["A", "A", "B", "B"], [["A", "A"], ["B", "B"]]], expected: 1, label: "infoGain perfect split" },
      { input: [["A", "A", "B", "B"], [["A", "B"], ["A", "B"]]], expected: 0, label: "infoGain no gain" },
      { input: [["A", "A", "A"], [["A"], ["A", "A"]]], expected: 0, label: "infoGain pure" },
      { input: [["A", "A", "B", "B"], [["A", "A", "B"], ["B"]]], expected: 0.3113, label: "infoGain partial" },
      { input: [["A", "B", "C", "D"], [["A", "B"], ["C", "D"]]], expected: 1, label: "infoGain 4-class" },
    ],
  },

  // 36 ── Decision Stump
  {
    id: "ds-decision-stump",
    title: "Decision Stump (Best Split)",
    difficulty: "10-advanced",
    category: "Data Science",
    description:
      "Level 10-advanced. Implement a decision stump: find the best single-feature threshold split for a 1D feature array with corresponding labels. Try all midpoints between consecutive sorted unique values. Return {threshold, infoGain} where threshold is the split point that maximizes information gain. Points <= threshold go left. Round values to 4 decimal places.",
    examples: ['decisionStump([1,2,3,4], ["A","A","B","B"]) => {threshold: 2.5, infoGain: 1}'],
    constraints: ["features.length === labels.length >= 2"],
    functionName: "decisionStump",
    starterCode: `function decisionStump(features, labels) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[1, 2, 3, 4], ["A", "A", "B", "B"]],
        expected: { threshold: 2.5, infoGain: 1 },
        label: "stump perfect split",
      },
      {
        input: [[1, 2, 3, 4], ["A", "B", "A", "B"]],
        expected: { threshold: 1.5, infoGain: 0.3113 },
        label: "stump alternating",
      },
      {
        input: [[10, 20, 30], ["X", "X", "Y"]],
        expected: { threshold: 25, infoGain: 0.9183 },
        label: "stump 2:1",
      },
      {
        input: [[1, 3, 5, 7], ["A", "A", "A", "B"]],
        expected: { threshold: 6, infoGain: 0.8113 },
        label: "stump 3:1",
      },
      {
        input: [[5, 10], ["P", "Q"]],
        expected: { threshold: 7.5, infoGain: 1 },
        label: "stump 2 points",
      },
    ],
  },

  // 37 ── Build Simple Decision Tree
  {
    id: "ds-decision-tree",
    title: "Simple Decision Tree Classifier",
    difficulty: "10-advanced",
    category: "Data Science",
    description:
      "Level 10-advanced. Build a simple decision tree for single-feature data. Given feature values, labels, and max depth, recursively split using the best threshold (max info gain). Return a nested object: leaf nodes are {label} and split nodes are {threshold, left, right}. Points <= threshold go left. Stop splitting when depth is reached or all labels are the same.",
    examples: ['buildTree([1,2,3,4], ["A","A","B","B"], 1) => {threshold:2.5, left:{label:"A"}, right:{label:"B"}}'],
    constraints: ["features.length === labels.length >= 1", "maxDepth >= 1"],
    functionName: "buildTree",
    starterCode: `function buildTree(features, labels, maxDepth) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[1, 2, 3, 4], ["A", "A", "B", "B"], 1],
        expected: { threshold: 2.5, left: { label: "A" }, right: { label: "B" } },
        label: "tree perfect split depth 1",
      },
      {
        input: [[1, 2, 3], ["A", "A", "A"], 2],
        expected: { label: "A" },
        label: "tree all same labels",
      },
      {
        input: [[1], ["X"], 1],
        expected: { label: "X" },
        label: "tree single point",
      },
      {
        input: [[1, 2, 3, 4], ["A", "B", "A", "B"], 1],
        expected: { threshold: 1.5, left: { label: "A" }, right: { label: "B" } },
        label: "tree alternating depth 1",
      },
      {
        input: [[10, 20], ["Y", "N"], 1],
        expected: { threshold: 15, left: { label: "Y" }, right: { label: "N" } },
        label: "tree 2 points",
      },
    ],
  },

  // 38 ── Classify with Decision Tree
  {
    id: "ds-tree-predict",
    title: "Decision Tree Prediction",
    difficulty: "9-advanced-low",
    category: "Data Science",
    description:
      "Level 9-advanced-low. Given a decision tree (nested object with {threshold, left, right} for splits and {label} for leaves) and a feature value, traverse the tree to predict the label. If value <= threshold, go left; otherwise go right.",
    examples: ['treePredict({threshold:5, left:{label:"A"}, right:{label:"B"}}, 3) => "A"'],
    constraints: ["tree is a valid decision tree object"],
    functionName: "treePredict",
    starterCode: `function treePredict(tree, value) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{ threshold: 5, left: { label: "A" }, right: { label: "B" } }, 3],
        expected: "A",
        label: "treePredict go left",
      },
      {
        input: [{ threshold: 5, left: { label: "A" }, right: { label: "B" } }, 7],
        expected: "B",
        label: "treePredict go right",
      },
      {
        input: [{ label: "X" }, 42],
        expected: "X",
        label: "treePredict leaf",
      },
      {
        input: [{ threshold: 5, left: { label: "A" }, right: { label: "B" } }, 5],
        expected: "A",
        label: "treePredict boundary",
      },
      {
        input: [
          { threshold: 5, left: { threshold: 2, left: { label: "X" }, right: { label: "Y" } }, right: { label: "Z" } },
          3,
        ],
        expected: "Y",
        label: "treePredict nested",
      },
    ],
  },

  // ═══════════════════════════════════════════════════════
  // LEVEL 11-12: ADVANCED HIGH — NLP & Text Analysis
  // ═══════════════════════════════════════════════════════

  // 39 ── Bag of Words
  {
    id: "ds-bag-of-words",
    title: "Bag of Words",
    difficulty: "11-advanced-high",
    category: "Data Science",
    description:
      "Level 11-advanced-high. Create a bag-of-words representation of a document. Given a string, split by whitespace, convert to lowercase, and return an object mapping each word to its frequency count.",
    examples: ['bagOfWords("the cat sat on the mat") => {the:2, cat:1, sat:1, on:1, mat:1}'],
    constraints: ["Input is a non-empty string"],
    functionName: "bagOfWords",
    starterCode: `function bagOfWords(text) {\n  // Your code here\n}`,
    testCases: [
      { input: ["the cat sat on the mat"], expected: { the: 2, cat: 1, sat: 1, on: 1, mat: 1 }, label: "bow basic" },
      { input: ["hello hello hello"], expected: { hello: 3 }, label: "bow repeated" },
      { input: ["A B C"], expected: { a: 1, b: 1, c: 1 }, label: "bow uppercase" },
      { input: ["word"], expected: { word: 1 }, label: "bow single word" },
      { input: ["data science data"], expected: { data: 2, science: 1 }, label: "bow data science" },
    ],
  },

  // 40 ── Term Frequency
  {
    id: "ds-term-frequency",
    title: "Term Frequency",
    difficulty: "11-advanced-high",
    category: "Data Science",
    description:
      "Level 11-advanced-high. Compute the term frequency (TF) for each word in a document. TF(word) = count(word) / total_words. Return an object mapping each word to its TF. Round values to 4 decimal places. Lowercase all words.",
    examples: ['termFrequency("a a b") => {a: 0.6667, b: 0.3333}'],
    constraints: ["Input is a non-empty string"],
    functionName: "termFrequency",
    starterCode: `function termFrequency(text) {\n  // Your code here\n}`,
    testCases: [
      { input: ["a a b"], expected: { a: 0.6667, b: 0.3333 }, label: "tf basic" },
      { input: ["x x x x"], expected: { x: 1 }, label: "tf single word" },
      { input: ["one two three"], expected: { one: 0.3333, two: 0.3333, three: 0.3333 }, label: "tf equal" },
      { input: ["hello"], expected: { hello: 1 }, label: "tf one word" },
      { input: ["a b a b a"], expected: { a: 0.6, b: 0.4 }, label: "tf 3:2" },
    ],
  },

  // 41 ── IDF
  {
    id: "ds-idf",
    title: "Inverse Document Frequency",
    difficulty: "11-advanced-high",
    category: "Data Science",
    description:
      "Level 11-advanced-high. Compute the IDF for a set of documents. IDF(word) = log2(N / df(word)) where N = number of documents and df(word) = number of documents containing the word. Documents are arrays of lowercase words. Return an object mapping each word to its IDF. Round to 4 decimal places.",
    examples: ['idf([["a","b"],["a","c"]]) => {a:0, b:1, c:1}'],
    constraints: ["documents.length >= 1"],
    functionName: "idf",
    starterCode: `function idf(documents) {\n  // Your code here\n}`,
    testCases: [
      { input: [[["a", "b"], ["a", "c"]]], expected: { a: 0, b: 1, c: 1 }, label: "idf basic" },
      { input: [[["x"], ["x"], ["x"]]], expected: { x: 0 }, label: "idf all docs" },
      { input: [[["a", "b", "c"]]], expected: { a: 0, b: 0, c: 0 }, label: "idf single doc" },
      { input: [[["a"], ["b"], ["c"], ["d"]]], expected: { a: 2, b: 2, c: 2, d: 2 }, label: "idf unique words" },
      { input: [[["a", "b"], ["b", "c"], ["c", "a"]]], expected: { a: 0.585, b: 0.585, c: 0.585 }, label: "idf each in 2/3" },
    ],
  },

  // 42 ── TF-IDF
  {
    id: "ds-tfidf",
    title: "TF-IDF",
    difficulty: "12-expert-low",
    category: "Data Science",
    description:
      "Level 12-expert-low. Compute TF-IDF scores. Given an array of documents (strings), compute TF-IDF for each word in each document. TF-IDF = TF * IDF where TF = count/total_words and IDF = log2(N/df). Return an array of objects (one per document) mapping words to their TF-IDF scores. Round to 4 decimal places. Lowercase all words.",
    examples: ['tfidf(["a a b", "a c"]) => [{a:0, b:0.3333}, {a:0, c:0.5}]'],
    constraints: ["documents.length >= 1"],
    functionName: "tfidf",
    starterCode: `function tfidf(documents) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [["a a b", "a c"]],
        expected: [{ a: 0, b: 0.3333 }, { a: 0, c: 0.5 }],
        label: "tfidf basic",
      },
      {
        input: [["x x x", "x x x"]],
        expected: [{ x: 0 }, { x: 0 }],
        label: "tfidf all same",
      },
      {
        input: [["hello world", "hello there", "world there"]],
        expected: [
          { hello: 0.2925, world: 0.2925 },
          { hello: 0.2925, there: 0.2925 },
          { world: 0.2925, there: 0.2925 },
        ],
        label: "tfidf 3 docs each in 2/3",
      },
      {
        input: [["only one doc"]],
        expected: [{ only: 0, one: 0, doc: 0 }],
        label: "tfidf single doc",
      },
      {
        input: [["a b", "c d"]],
        expected: [{ a: 0.5, b: 0.5 }, { c: 0.5, d: 0.5 }],
        label: "tfidf no overlap",
      },
    ],
  },

  // 43 ── Text Cosine Similarity
  {
    id: "ds-text-similarity",
    title: "Text Cosine Similarity",
    difficulty: "12-expert-low",
    category: "Data Science",
    description:
      "Level 12-expert-low. Compute the cosine similarity between two text documents using their bag-of-words vectors. Lowercase all words, build frequency vectors over the union of vocabularies, then compute cosine similarity. Round to 4 decimal places.",
    examples: ['textSimilarity("the cat", "the dog") => 0.5'],
    constraints: ["Both inputs are non-empty strings"],
    functionName: "textSimilarity",
    starterCode: `function textSimilarity(text1, text2) {\n  // Your code here\n}`,
    testCases: [
      { input: ["the cat", "the dog"], expected: 0.5, label: "textSim partial overlap" },
      { input: ["hello world", "hello world"], expected: 1, label: "textSim identical" },
      { input: ["a b c", "d e f"], expected: 0, label: "textSim no overlap" },
      { input: ["a a a", "a b c"], expected: 0.5774, label: "textSim weighted" },
      { input: ["machine learning", "deep learning"], expected: 0.5, label: "textSim ML terms" },
    ],
  },

  // 44 ── Jaccard Similarity
  {
    id: "ds-jaccard",
    title: "Jaccard Similarity",
    difficulty: "11-advanced-high",
    category: "Data Science",
    description:
      "Level 11-advanced-high. Compute the Jaccard similarity between two sets of items (arrays). J(A,B) = |A ∩ B| / |A ∪ B|. If both sets are empty, return 1. Round to 4 decimal places.",
    examples: ["jaccard([1,2,3], [2,3,4]) => 0.5"],
    constraints: ["Inputs are arrays"],
    functionName: "jaccard",
    starterCode: `function jaccard(a, b) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3], [2, 3, 4]], expected: 0.5, label: "jaccard 50%" },
      { input: [[1, 2, 3], [1, 2, 3]], expected: 1, label: "jaccard identical" },
      { input: [[1, 2], [3, 4]], expected: 0, label: "jaccard disjoint" },
      { input: [[], []], expected: 1, label: "jaccard empty" },
      { input: [[1], [1, 2, 3]], expected: 0.3333, label: "jaccard subset" },
    ],
  },

  // 45 ── N-Grams
  {
    id: "ds-ngrams",
    title: "N-Grams",
    difficulty: "11-advanced-high",
    category: "Data Science",
    description:
      "Level 11-advanced-high. Generate all n-grams from a string of words. Split by whitespace, lowercase, and return an array of n-grams (each n-gram is an array of n consecutive words).",
    examples: ['ngrams("a b c d", 2) => [["a","b"],["b","c"],["c","d"]]'],
    constraints: ["n >= 1", "words.length >= n"],
    functionName: "ngrams",
    starterCode: `function ngrams(text, n) {\n  // Your code here\n}`,
    testCases: [
      { input: ["a b c d", 2], expected: [["a", "b"], ["b", "c"], ["c", "d"]], label: "bigrams" },
      { input: ["a b c d", 1], expected: [["a"], ["b"], ["c"], ["d"]], label: "unigrams" },
      { input: ["a b c d", 3], expected: [["a", "b", "c"], ["b", "c", "d"]], label: "trigrams" },
      { input: ["hello world", 2], expected: [["hello", "world"]], label: "ngrams 2 words" },
      { input: ["x", 1], expected: [["x"]], label: "ngrams single" },
    ],
  },

  // 46 ── Naive Bayes (Simple)
  {
    id: "ds-naive-bayes",
    title: "Naive Bayes Classifier",
    difficulty: "12-expert-low",
    category: "Data Science",
    description:
      "Level 12-expert-low. Implement a simple Naive Bayes classifier for categorical features. Given training data as array of {features: string[], label: string}, and a query features array, predict the label with the highest posterior probability. Use Laplace smoothing (add 1 to each count). Return the predicted label.",
    examples: ['naiveBayes([{features:["sunny","hot"],label:"no"},{features:["rainy","cool"],label:"yes"}], ["rainy","cool"]) => "yes"'],
    constraints: ["training.length >= 1", "All feature arrays have the same length"],
    functionName: "naiveBayes",
    starterCode: `function naiveBayes(training, query) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          [
            { features: ["sunny", "hot"], label: "no" },
            { features: ["sunny", "hot"], label: "no" },
            { features: ["rainy", "cool"], label: "yes" },
            { features: ["rainy", "cool"], label: "yes" },
            { features: ["rainy", "hot"], label: "yes" },
          ],
          ["rainy", "cool"],
        ],
        expected: "yes",
        label: "naiveBayes rainy cool",
      },
      {
        input: [
          [
            { features: ["sunny", "hot"], label: "no" },
            { features: ["sunny", "hot"], label: "no" },
            { features: ["rainy", "cool"], label: "yes" },
          ],
          ["sunny", "hot"],
        ],
        expected: "no",
        label: "naiveBayes sunny hot",
      },
      {
        input: [
          [
            { features: ["a"], label: "X" },
            { features: ["b"], label: "Y" },
            { features: ["a"], label: "X" },
          ],
          ["a"],
        ],
        expected: "X",
        label: "naiveBayes simple",
      },
      {
        input: [
          [
            { features: ["1", "1"], label: "A" },
            { features: ["1", "0"], label: "A" },
            { features: ["0", "1"], label: "B" },
            { features: ["0", "0"], label: "B" },
          ],
          ["1", "1"],
        ],
        expected: "A",
        label: "naiveBayes binary",
      },
      {
        input: [
          [
            { features: ["x"], label: "P" },
            { features: ["y"], label: "Q" },
            { features: ["x"], label: "P" },
            { features: ["y"], label: "Q" },
            { features: ["x"], label: "P" },
          ],
          ["x"],
        ],
        expected: "P",
        label: "naiveBayes majority",
      },
    ],
  },

  // ═══════════════════════════════════════════════════════
  // LEVEL 13-14: EXPERT — Neural Networks
  // ═══════════════════════════════════════════════════════

  // 47 ── Sigmoid Activation
  {
    id: "ds-sigmoid",
    title: "Sigmoid Activation Function",
    difficulty: "13-expert",
    category: "Data Science",
    description:
      "Level 13-expert. Implement the sigmoid activation function: sigmoid(x) = 1 / (1 + e^(-x)). Round to 4 decimal places.",
    examples: ["sigmoid(0) => 0.5", "sigmoid(2) => 0.8808"],
    constraints: ["-100 <= x <= 100"],
    functionName: "sigmoid",
    starterCode: `function sigmoid(x) {\n  // Your code here\n}`,
    testCases: [
      { input: [0], expected: 0.5, label: "sigmoid(0)" },
      { input: [2], expected: 0.8808, label: "sigmoid(2)" },
      { input: [-2], expected: 0.1192, label: "sigmoid(-2)" },
      { input: [10], expected: 1, label: "sigmoid(10)" },
      { input: [-10], expected: 0.0001, label: "sigmoid(-10)" },
    ],
  },

  // 48 ── ReLU Activation
  {
    id: "ds-relu",
    title: "ReLU Activation Function",
    difficulty: "13-expert",
    category: "Data Science",
    description:
      "Level 13-expert. Implement the ReLU activation function: relu(x) = max(0, x). Apply it element-wise to an array.",
    examples: ["relu([-1, 0, 1, 2]) => [0, 0, 1, 2]"],
    constraints: ["Array contains finite numbers"],
    functionName: "relu",
    starterCode: `function relu(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[-1, 0, 1, 2]], expected: [0, 0, 1, 2], label: "relu basic" },
      { input: [[-5, -3, -1]], expected: [0, 0, 0], label: "relu all negative" },
      { input: [[1, 2, 3]], expected: [1, 2, 3], label: "relu all positive" },
      { input: [[0]], expected: [0], label: "relu zero" },
      { input: [[-100, 100]], expected: [0, 100], label: "relu extremes" },
    ],
  },

  // 49 ── Softmax
  {
    id: "ds-softmax",
    title: "Softmax Function",
    difficulty: "13-expert",
    category: "Data Science",
    description:
      "Level 13-expert. Implement the softmax function. softmax(x)[i] = e^(x[i]) / sum(e^(x[j])). For numerical stability, subtract max(x) from all values first. Round each value to 4 decimal places.",
    examples: ["softmax([1, 2, 3]) => [0.0900, 0.2447, 0.6652]"],
    constraints: ["arr.length >= 1"],
    functionName: "softmax",
    starterCode: `function softmax(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3]], expected: [0.09, 0.2447, 0.6652], label: "softmax [1,2,3]" },
      { input: [[0, 0, 0]], expected: [0.3333, 0.3333, 0.3333], label: "softmax equal" },
      { input: [[1000, 1000]], expected: [0.5, 0.5], label: "softmax large equal" },
      { input: [[0, 1]], expected: [0.2689, 0.7311], label: "softmax [0,1]" },
      { input: [[5]], expected: [1], label: "softmax single" },
    ],
  },

  // 50 ── Perceptron
  {
    id: "ds-perceptron",
    title: "Single Perceptron",
    difficulty: "13-expert",
    category: "Data Science",
    description:
      "Level 13-expert. Implement a single perceptron (binary classifier). Given weights, bias, and input, compute output = step(dot(weights, input) + bias) where step(x) = 1 if x >= 0, else 0.",
    examples: ["perceptron([1, 1], 0, [-1, 1]) => 1 (since 0 >= 0)"],
    constraints: ["weights.length === input.length"],
    functionName: "perceptron",
    starterCode: `function perceptron(weights, bias, input) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 1], -1.5, [1, 1]], expected: 1, label: "perceptron AND(1,1)" },
      { input: [[1, 1], -1.5, [1, 0]], expected: 0, label: "perceptron AND(1,0)" },
      { input: [[1, 1], -0.5, [1, 0]], expected: 1, label: "perceptron OR(1,0)" },
      { input: [[1, 1], -0.5, [0, 0]], expected: 0, label: "perceptron OR(0,0)" },
      { input: [[-1], 0.5, [1]], expected: 0, label: "perceptron NOT(1)" },
    ],
  },

  // 51 ── Perceptron Training
  {
    id: "ds-perceptron-train",
    title: "Perceptron Training",
    difficulty: "14-expert-high",
    category: "Data Science",
    description:
      "Level 14-expert-high. Train a perceptron using the perceptron learning rule. Given training data (array of {input, label} where label is 0 or 1), learning rate, and max epochs, return the final {weights, bias}. Initialize weights to 0 and bias to 0. Update: if prediction != label, weights[j] += lr * (label - prediction) * input[j], bias += lr * (label - prediction). Round weights and bias to 4 decimal places.",
    examples: ['trainPerceptron([{input:[0,0],label:0},{input:[1,1],label:1}], 0.1, 100) => {weights, bias}'],
    constraints: ["data.length >= 1", "lr > 0", "epochs >= 1"],
    functionName: "trainPerceptron",
    starterCode: `function trainPerceptron(data, lr, epochs) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          [{ input: [0, 0], label: 0 }, { input: [0, 1], label: 1 }, { input: [1, 0], label: 1 }, { input: [1, 1], label: 1 }],
          1,
          100,
        ],
        expected: { weights: [1, 1], bias: 0 },
        label: "train OR gate",
      },
      {
        input: [
          [{ input: [0], label: 0 }, { input: [1], label: 1 }],
          1,
          10,
        ],
        expected: { weights: [1], bias: 0 },
        label: "train identity",
      },
      {
        input: [
          [{ input: [0], label: 1 }, { input: [1], label: 0 }],
          1,
          100,
        ],
        expected: { weights: [-1], bias: 1 },
        label: "train NOT gate",
      },
      {
        input: [
          [{ input: [0, 0], label: 0 }, { input: [1, 1], label: 1 }],
          0.5,
          100,
        ],
        expected: { weights: [0.5, 0.5], bias: 0 },
        label: "train simple 2D",
      },
      {
        input: [
          [{ input: [0, 0], label: 0 }, { input: [0, 1], label: 0 }, { input: [1, 0], label: 0 }, { input: [1, 1], label: 1 }],
          1,
          100,
        ],
        expected: { weights: [1, 1], bias: -1 },
        label: "train AND gate",
      },
    ],
  },

  // 52 ── Forward Pass (Multi-Layer)
  {
    id: "ds-forward-pass",
    title: "Neural Network Forward Pass",
    difficulty: "14-expert-high",
    category: "Data Science",
    description:
      "Level 14-expert-high. Implement a forward pass through a simple neural network. Given input array, weight matrices (array of 2D arrays), and bias vectors (array of arrays), compute the output using sigmoid activation for all layers. For each layer: output = sigmoid(weights * input + bias). Return the final output rounded to 4 decimal places.",
    examples: ["forwardPass([1,0], [[[0.5,0.5],[0.5,0.5]]], [[0,0]]) => [0.6225, 0.6225]"],
    constraints: ["layers >= 1", "Dimensions are compatible"],
    functionName: "forwardPass",
    starterCode: `function forwardPass(input, weights, biases) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[1, 0], [[[0.5, 0.5], [0.5, 0.5]]], [[0, 0]]],
        expected: [0.6225, 0.6225],
        label: "forward 1 layer",
      },
      {
        input: [[1], [[[1], [1]]], [[0, 0]]],
        expected: [0.7311, 0.7311],
        label: "forward expand",
      },
      {
        input: [[0, 0], [[[1, 1]]], [[0]]],
        expected: [0.5],
        label: "forward zero input",
      },
      {
        input: [[1], [[[2]], [[3]]], [[0], [0]]],
        expected: [0.9526],
        label: "forward 2 layers",
      },
      {
        input: [[0.5, 0.5], [[[1, 0], [0, 1]]], [[0, 0]]],
        expected: [0.6225, 0.6225],
        label: "forward identity weights",
      },
    ],
  },

  // 53 ── Cross-Entropy Loss
  {
    id: "ds-cross-entropy",
    title: "Binary Cross-Entropy Loss",
    difficulty: "13-expert",
    category: "Data Science",
    description:
      "Level 13-expert. Compute binary cross-entropy loss. L = -(1/n) * sum(y*log(p) + (1-y)*log(1-p)) where y is actual (0 or 1) and p is predicted probability. Clip p to [1e-15, 1-1e-15] to avoid log(0). Round to 4 decimal places.",
    examples: ["crossEntropy([1, 0], [0.9, 0.1]) => 0.1054"],
    constraints: ["actual.length === predicted.length >= 1"],
    functionName: "crossEntropy",
    starterCode: `function crossEntropy(actual, predicted) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 0], [0.9, 0.1]], expected: 0.1054, label: "crossEntropy good" },
      { input: [[1, 0], [0.5, 0.5]], expected: 0.6931, label: "crossEntropy random" },
      { input: [[1, 1], [0.99, 0.99]], expected: 0.01, label: "crossEntropy near perfect" },
      { input: [[0], [0.01]], expected: 0.01, label: "crossEntropy single 0" },
      { input: [[1], [0.99]], expected: 0.01, label: "crossEntropy single 1" },
    ],
  },

  // 54 ── Dot Product
  {
    id: "ds-dot-product",
    title: "Dot Product",
    difficulty: "13-expert",
    category: "Data Science",
    description:
      "Level 13-expert. Compute the dot product of two vectors. dot(a, b) = sum(a[i] * b[i]).",
    examples: ["dotProduct([1, 2, 3], [4, 5, 6]) => 32"],
    constraints: ["a.length === b.length >= 1"],
    functionName: "dotProduct",
    starterCode: `function dotProduct(a, b) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3], [4, 5, 6]], expected: 32, label: "dot basic" },
      { input: [[1, 0], [0, 1]], expected: 0, label: "dot orthogonal" },
      { input: [[2, 3], [2, 3]], expected: 13, label: "dot same" },
      { input: [[1], [5]], expected: 5, label: "dot 1D" },
      { input: [[-1, 1], [1, -1]], expected: -2, label: "dot negative" },
    ],
  },

  // 55 ── Matrix Multiply
  {
    id: "ds-matrix-multiply",
    title: "Matrix Multiplication",
    difficulty: "14-expert-high",
    category: "Data Science",
    description:
      "Level 14-expert-high. Multiply two matrices A (m x n) and B (n x p). Return the resulting m x p matrix.",
    examples: ["matMul([[1,2],[3,4]], [[5,6],[7,8]]) => [[19,22],[43,50]]"],
    constraints: ["A columns === B rows"],
    functionName: "matMul",
    starterCode: `function matMul(A, B) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 2], [3, 4]], [[5, 6], [7, 8]]], expected: [[19, 22], [43, 50]], label: "matMul 2x2" },
      { input: [[[1, 0], [0, 1]], [[5, 6], [7, 8]]], expected: [[5, 6], [7, 8]], label: "matMul identity" },
      { input: [[[1, 2, 3]], [[4], [5], [6]]], expected: [[32]], label: "matMul 1x3 * 3x1" },
      { input: [[[2]], [[3]]], expected: [[6]], label: "matMul 1x1" },
      { input: [[[1, 0], [0, 1], [1, 1]], [[1, 2], [3, 4]]], expected: [[1, 2], [3, 4], [4, 6]], label: "matMul 3x2 * 2x2" },
    ],
  },

  // 56 ── Transpose
  {
    id: "ds-transpose",
    title: "Matrix Transpose",
    difficulty: "13-expert",
    category: "Data Science",
    description:
      "Level 13-expert. Compute the transpose of a matrix. Swap rows and columns.",
    examples: ["transpose([[1,2],[3,4]]) => [[1,3],[2,4]]"],
    constraints: ["Matrix has at least 1 row and 1 column"],
    functionName: "transpose",
    starterCode: `function transpose(matrix) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 2], [3, 4]]], expected: [[1, 3], [2, 4]], label: "transpose 2x2" },
      { input: [[[1, 2, 3]]], expected: [[1], [2], [3]], label: "transpose 1x3" },
      { input: [[[1], [2], [3]]], expected: [[1, 2, 3]], label: "transpose 3x1" },
      { input: [[[5]]], expected: [[5]], label: "transpose 1x1" },
      { input: [[[1, 2], [3, 4], [5, 6]]], expected: [[1, 3, 5], [2, 4, 6]], label: "transpose 3x2" },
    ],
  },

  // ═══════════════════════════════════════════════════════
  // LEVEL 15-16: MASTER — Model Evaluation
  // ═══════════════════════════════════════════════════════

  // 57 ── Confusion Matrix
  {
    id: "ds-confusion-matrix",
    title: "Confusion Matrix",
    difficulty: "15-master-low",
    category: "Data Science",
    description:
      "Level 15-master-low. Build a binary confusion matrix from actual and predicted arrays (values are 0 or 1). Return {tp, fp, tn, fn} where tp = true positives (actual=1, pred=1), etc.",
    examples: ["confusionMatrix([1,0,1,0], [1,0,0,1]) => {tp:1, fp:1, tn:1, fn:1}"],
    constraints: ["actual.length === predicted.length >= 1", "Values are 0 or 1"],
    functionName: "confusionMatrix",
    starterCode: `function confusionMatrix(actual, predicted) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 0, 1, 0], [1, 0, 0, 1]], expected: { tp: 1, fp: 1, tn: 1, fn: 1 }, label: "cm balanced" },
      { input: [[1, 1, 1], [1, 1, 1]], expected: { tp: 3, fp: 0, tn: 0, fn: 0 }, label: "cm all positive" },
      { input: [[0, 0, 0], [0, 0, 0]], expected: { tp: 0, fp: 0, tn: 3, fn: 0 }, label: "cm all negative" },
      { input: [[1, 1, 0, 0], [1, 0, 1, 0]], expected: { tp: 1, fp: 1, tn: 1, fn: 1 }, label: "cm mixed" },
      { input: [[1, 0], [0, 1]], expected: { tp: 0, fp: 1, tn: 0, fn: 1 }, label: "cm all wrong" },
    ],
  },

  // 58 ── Precision
  {
    id: "ds-precision",
    title: "Precision",
    difficulty: "15-master-low",
    category: "Data Science",
    description:
      "Level 15-master-low. Compute precision from actual and predicted binary arrays. Precision = TP / (TP + FP). If TP + FP = 0, return 0. Round to 4 decimal places.",
    examples: ["precision([1,1,0,0], [1,0,1,0]) => 0.5"],
    constraints: ["actual.length === predicted.length >= 1"],
    functionName: "precision",
    starterCode: `function precision(actual, predicted) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 1, 0, 0], [1, 0, 1, 0]], expected: 0.5, label: "precision 50%" },
      { input: [[1, 1, 1], [1, 1, 1]], expected: 1, label: "precision perfect" },
      { input: [[0, 0, 0], [1, 1, 1]], expected: 0, label: "precision all FP" },
      { input: [[1, 0], [1, 0]], expected: 1, label: "precision no FP" },
      { input: [[0, 0], [0, 0]], expected: 0, label: "precision no positives" },
    ],
  },

  // 59 ── Recall
  {
    id: "ds-recall",
    title: "Recall",
    difficulty: "15-master-low",
    category: "Data Science",
    description:
      "Level 15-master-low. Compute recall from actual and predicted binary arrays. Recall = TP / (TP + FN). If TP + FN = 0, return 0. Round to 4 decimal places.",
    examples: ["recall([1,1,0,0], [1,0,1,0]) => 0.5"],
    constraints: ["actual.length === predicted.length >= 1"],
    functionName: "recall",
    starterCode: `function recall(actual, predicted) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 1, 0, 0], [1, 0, 1, 0]], expected: 0.5, label: "recall 50%" },
      { input: [[1, 1, 1], [1, 1, 1]], expected: 1, label: "recall perfect" },
      { input: [[1, 1, 1], [0, 0, 0]], expected: 0, label: "recall all FN" },
      { input: [[1, 0], [1, 0]], expected: 1, label: "recall no FN" },
      { input: [[0, 0], [0, 0]], expected: 0, label: "recall no actual positives" },
    ],
  },

  // 60 ── F1 Score
  {
    id: "ds-f1-score",
    title: "F1 Score",
    difficulty: "15-master-low",
    category: "Data Science",
    description:
      "Level 15-master-low. Compute the F1 score from actual and predicted binary arrays. F1 = 2 * (precision * recall) / (precision + recall). If both precision and recall are 0, return 0. Round to 4 decimal places.",
    examples: ["f1Score([1,1,0,0], [1,0,1,0]) => 0.5"],
    constraints: ["actual.length === predicted.length >= 1"],
    functionName: "f1Score",
    starterCode: `function f1Score(actual, predicted) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 1, 0, 0], [1, 0, 1, 0]], expected: 0.5, label: "f1 50%" },
      { input: [[1, 1, 1], [1, 1, 1]], expected: 1, label: "f1 perfect" },
      { input: [[0, 0, 0], [0, 0, 0]], expected: 0, label: "f1 no positives" },
      { input: [[1, 1, 0, 0, 0], [1, 1, 1, 0, 0]], expected: 0.8, label: "f1 80%" },
      { input: [[1, 0, 1, 0], [1, 1, 1, 1]], expected: 0.5, label: "f1 all predicted positive" },
    ],
  },

  // 61 ── Accuracy
  {
    id: "ds-accuracy",
    title: "Classification Accuracy",
    difficulty: "15-master-low",
    category: "Data Science",
    description:
      "Level 15-master-low. Compute classification accuracy. Accuracy = number of correct predictions / total predictions. Round to 4 decimal places.",
    examples: ["accuracy([1,0,1,0], [1,0,0,0]) => 0.75"],
    constraints: ["actual.length === predicted.length >= 1"],
    functionName: "accuracy",
    starterCode: `function accuracy(actual, predicted) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 0, 1, 0], [1, 0, 0, 0]], expected: 0.75, label: "accuracy 75%" },
      { input: [[1, 1, 1], [1, 1, 1]], expected: 1, label: "accuracy perfect" },
      { input: [[1, 0], [0, 1]], expected: 0, label: "accuracy 0%" },
      { input: [[1, 0, 1, 0, 1], [1, 0, 1, 0, 1]], expected: 1, label: "accuracy all correct" },
      { input: [[0, 0, 0, 1], [0, 0, 1, 1]], expected: 0.75, label: "accuracy 3/4" },
    ],
  },

  // 62 ── ROC Points
  {
    id: "ds-roc-points",
    title: "ROC Curve Points",
    difficulty: "16-master",
    category: "Data Science",
    description:
      "Level 16-master. Compute ROC curve points from actual labels and predicted scores. For each unique threshold (each predicted score), compute TPR = TP/(TP+FN) and FPR = FP/(FP+TN). Return an array of {fpr, tpr} sorted by fpr ascending, including (0,0) and (1,1). Round to 4 decimal places.",
    examples: ["rocPoints([1,0,1,0], [0.9,0.4,0.8,0.3]) => [{fpr:0,tpr:0},...,{fpr:1,tpr:1}]"],
    constraints: ["actual.length === scores.length >= 1"],
    functionName: "rocPoints",
    starterCode: `function rocPoints(actual, scores) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[1, 0, 1, 0], [0.9, 0.4, 0.8, 0.3]],
        expected: [
          { fpr: 0, tpr: 0 },
          { fpr: 0, tpr: 0.5 },
          { fpr: 0, tpr: 1 },
          { fpr: 0.5, tpr: 1 },
          { fpr: 1, tpr: 1 },
        ],
        label: "roc perfect ordering",
      },
      {
        input: [[1, 0], [0.6, 0.4]],
        expected: [
          { fpr: 0, tpr: 0 },
          { fpr: 0, tpr: 1 },
          { fpr: 1, tpr: 1 },
        ],
        label: "roc 2 points",
      },
      {
        input: [[1, 1], [0.5, 0.6]],
        expected: [
          { fpr: 0, tpr: 0 },
          { fpr: 0, tpr: 0.5 },
          { fpr: 0, tpr: 1 },
        ],
        label: "roc all positive",
      },
      {
        input: [[0, 0], [0.5, 0.6]],
        expected: [
          { fpr: 0, tpr: 0 },
          { fpr: 0.5, tpr: 0 },
          { fpr: 1, tpr: 0 },
        ],
        label: "roc all negative",
      },
      {
        input: [[1, 0], [0.5, 0.5]],
        expected: [
          { fpr: 0, tpr: 0 },
          { fpr: 1, tpr: 1 },
        ],
        label: "roc tied scores",
      },
    ],
  },

  // 63 ── AUC (Area Under ROC)
  {
    id: "ds-auc",
    title: "AUC (Area Under ROC Curve)",
    difficulty: "16-master",
    category: "Data Science",
    description:
      "Level 16-master. Compute the Area Under the ROC Curve using the trapezoidal rule. Given arrays of actual labels (0/1) and predicted scores, compute ROC points and then the area. Round to 4 decimal places.",
    examples: ["auc([1, 0, 1, 0], [0.9, 0.4, 0.8, 0.3]) => 1"],
    constraints: ["actual.length === scores.length >= 2"],
    functionName: "auc",
    starterCode: `function auc(actual, scores) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 0, 1, 0], [0.9, 0.4, 0.8, 0.3]], expected: 1, label: "auc perfect" },
      { input: [[1, 0], [0.6, 0.4]], expected: 1, label: "auc 2 points perfect" },
      { input: [[1, 0], [0.4, 0.6]], expected: 0, label: "auc worst" },
      { input: [[1, 0, 1, 0], [0.5, 0.5, 0.5, 0.5]], expected: 0.5, label: "auc random" },
      { input: [[1, 1, 0, 0], [0.8, 0.6, 0.4, 0.2]], expected: 1, label: "auc perfect v2" },
    ],
  },

  // 64 ── K-Fold Split
  {
    id: "ds-kfold",
    title: "K-Fold Cross-Validation Split",
    difficulty: "16-master",
    category: "Data Science",
    description:
      "Level 16-master. Generate k-fold cross-validation indices. Given n data points and k folds, return an array of k objects, each with {train: [...indices], test: [...indices]}. Split indices 0..n-1 into k consecutive groups as evenly as possible. For each fold, the test set is one group and the train set is the rest.",
    examples: ["kfold(4, 2) => [{train:[2,3], test:[0,1]}, {train:[0,1], test:[2,3]}]"],
    constraints: ["n >= k >= 2"],
    functionName: "kfold",
    starterCode: `function kfold(n, k) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [4, 2],
        expected: [
          { train: [2, 3], test: [0, 1] },
          { train: [0, 1], test: [2, 3] },
        ],
        label: "kfold 4/2",
      },
      {
        input: [6, 3],
        expected: [
          { train: [2, 3, 4, 5], test: [0, 1] },
          { train: [0, 1, 4, 5], test: [2, 3] },
          { train: [0, 1, 2, 3], test: [4, 5] },
        ],
        label: "kfold 6/3",
      },
      {
        input: [3, 3],
        expected: [
          { train: [1, 2], test: [0] },
          { train: [0, 2], test: [1] },
          { train: [0, 1], test: [2] },
        ],
        label: "kfold 3/3 (LOO)",
      },
      {
        input: [5, 2],
        expected: [
          { train: [3, 4], test: [0, 1, 2] },
          { train: [0, 1, 2], test: [3, 4] },
        ],
        label: "kfold 5/2 uneven",
      },
      {
        input: [2, 2],
        expected: [
          { train: [1], test: [0] },
          { train: [0], test: [1] },
        ],
        label: "kfold 2/2",
      },
    ],
  },

  // ═══════════════════════════════════════════════════════
  // LEVEL 17-18: MASTER HIGH — Dimensionality Reduction
  // ═══════════════════════════════════════════════════════

  // 65 ── Covariance Matrix
  {
    id: "ds-cov-matrix",
    title: "Covariance Matrix",
    difficulty: "17-master-high",
    category: "Data Science",
    description:
      "Level 17-master-high. Compute the covariance matrix for a dataset. Given data as a 2D array where each row is a data point and each column is a feature, compute the population covariance matrix. Round to 4 decimal places.",
    examples: ["covMatrix([[1,2],[3,4],[5,6]]) => [[2.6667, 2.6667],[2.6667, 2.6667]]"],
    constraints: ["data.length >= 1", "All rows have the same length"],
    functionName: "covMatrix",
    starterCode: `function covMatrix(data) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[1, 2], [3, 4], [5, 6]]],
        expected: [[2.6667, 2.6667], [2.6667, 2.6667]],
        label: "covMatrix perfect correlation",
      },
      {
        input: [[[1, 5], [2, 4], [3, 3]]],
        expected: [[0.6667, -0.6667], [-0.6667, 0.6667]],
        label: "covMatrix negative correlation",
      },
      {
        input: [[[1, 0], [0, 1], [-1, 0], [0, -1]]],
        expected: [[0.5, 0], [0, 0.5]],
        label: "covMatrix uncorrelated",
      },
      {
        input: [[[5, 5], [5, 5]]],
        expected: [[0, 0], [0, 0]],
        label: "covMatrix constant",
      },
      {
        input: [[[1], [2], [3]]],
        expected: [[0.6667]],
        label: "covMatrix 1D",
      },
    ],
  },

  // 66 ── Power Iteration (Dominant Eigenvalue)
  {
    id: "ds-power-iteration",
    title: "Power Iteration (Dominant Eigenvector)",
    difficulty: "17-master-high",
    category: "Data Science",
    description:
      "Level 17-master-high. Find the dominant eigenvector of a square matrix using power iteration. Start with a random vector [1, 0, ...0], multiply by the matrix, and normalize. Repeat for given iterations. Return the eigenvector rounded to 4 decimal places. Ensure the first non-zero component is positive.",
    examples: ["powerIteration([[2,1],[1,2]], 100) => [0.7071, 0.7071]"],
    constraints: ["Matrix is square", "iterations >= 1"],
    functionName: "powerIteration",
    starterCode: `function powerIteration(matrix, iterations) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[2, 1], [1, 2]], 100],
        expected: [0.7071, 0.7071],
        label: "powerIter symmetric 2x2",
      },
      {
        input: [[[3, 0], [0, 1]], 100],
        expected: [1, 0],
        label: "powerIter diagonal",
      },
      {
        input: [[[1, 2], [0, 3]], 100],
        expected: [0.7071, 0.7071],
        label: "powerIter upper triangular",
      },
      {
        input: [[[4, 1, 0], [1, 4, 1], [0, 1, 4]], 200],
        expected: [0.5, 0.7071, 0.5],
        label: "powerIter 3x3 tridiag",
      },
      {
        input: [[[5, 0], [0, 2]], 50],
        expected: [1, 0],
        label: "powerIter clear dominant",
      },
    ],
  },

  // 67 ── PCA (2D to 1D)
  {
    id: "ds-pca-2d",
    title: "PCA: 2D to 1D Projection",
    difficulty: "18-grandmaster",
    category: "Data Science",
    description:
      "Level 18-grandmaster. Perform PCA to reduce 2D data to 1D. Center the data (subtract mean), compute the 2x2 covariance matrix, find the first principal component using power iteration (100 iterations), and project data onto it. Return the 1D projections rounded to 4 decimal places.",
    examples: ["pca2d([[1,2],[3,4],[5,6]]) => [-2.8284, 0, 2.8284]"],
    constraints: ["data.length >= 2", "Each row has 2 features"],
    functionName: "pca2d",
    starterCode: `function pca2d(data) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[1, 2], [3, 4], [5, 6]]],
        expected: [-2.8284, 0, 2.8284],
        label: "pca2d perfect correlation",
      },
      {
        input: [[[0, 0], [1, 0], [0, 1], [1, 1]]],
        expected: [-0.7071, 0, 0, 0.7071],
        label: "pca2d square",
      },
      {
        input: [[[1, 0], [2, 0], [3, 0]]],
        expected: [-1, 0, 1],
        label: "pca2d along x-axis",
      },
      {
        input: [[[0, 1], [0, 2], [0, 3]]],
        expected: [-1, 0, 1],
        label: "pca2d along y-axis",
      },
      {
        input: [[[1, 1], [2, 2]]],
        expected: [-0.7071, 0.7071],
        label: "pca2d 2 points",
      },
    ],
  },

  // 68 ── Explained Variance Ratio
  {
    id: "ds-explained-variance",
    title: "Explained Variance Ratio",
    difficulty: "17-master-high",
    category: "Data Science",
    description:
      "Level 17-master-high. Given eigenvalues (from PCA or similar), compute the explained variance ratio for each component. ratio[i] = eigenvalue[i] / sum(eigenvalues). Return ratios rounded to 4 decimal places.",
    examples: ["explainedVariance([3, 1]) => [0.75, 0.25]"],
    constraints: ["eigenvalues.length >= 1", "All eigenvalues >= 0"],
    functionName: "explainedVariance",
    starterCode: `function explainedVariance(eigenvalues) {\n  // Your code here\n}`,
    testCases: [
      { input: [[3, 1]], expected: [0.75, 0.25], label: "ev 75/25" },
      { input: [[5, 3, 2]], expected: [0.5, 0.3, 0.2], label: "ev 50/30/20" },
      { input: [[10]], expected: [1], label: "ev single" },
      { input: [[1, 1, 1, 1]], expected: [0.25, 0.25, 0.25, 0.25], label: "ev equal" },
      { input: [[9, 1]], expected: [0.9, 0.1], label: "ev 90/10" },
    ],
  },

  // 69 ── SVD Approximation (Rank-1)
  {
    id: "ds-svd-rank1",
    title: "Rank-1 Matrix Approximation",
    difficulty: "18-grandmaster",
    category: "Data Science",
    description:
      "Level 18-grandmaster. Compute the best rank-1 approximation of a matrix using power iteration. Find the dominant singular vectors u, v using power iteration on A*A^T and A^T*A respectively (100 iterations), and the singular value sigma = ||A*v||. Return the rank-1 approximation sigma * u * v^T rounded to 2 decimal places.",
    examples: ["svdRank1([[3,0],[0,1]]) => [[3,0],[0,0]]"],
    constraints: ["Matrix is non-zero"],
    functionName: "svdRank1",
    starterCode: `function svdRank1(matrix) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[3, 0], [0, 0]]],
        expected: [[3, 0], [0, 0]],
        label: "svd rank-1 already",
      },
      {
        input: [[[1, 0], [0, 1]]],
        expected: [[1, 0], [0, 0]],
        label: "svd identity (approx)",
      },
      {
        input: [[[2, 0], [0, 2]]],
        expected: [[2, 0], [0, 0]],
        label: "svd 2I (approx)",
      },
      {
        input: [[[1, 1], [1, 1]]],
        expected: [[1, 1], [1, 1]],
        label: "svd rank-1 exact",
      },
      {
        input: [[[4, 0, 0], [0, 0, 0]]],
        expected: [[4, 0, 0], [0, 0, 0]],
        label: "svd 2x3",
      },
    ],
  },

  // 70 ── Feature Scaling (Batch)
  {
    id: "ds-feature-scaling",
    title: "Feature Scaling (Column-wise)",
    difficulty: "17-master-high",
    category: "Data Science",
    description:
      "Level 17-master-high. Given a 2D dataset (rows = samples, columns = features), normalize each column independently using min-max scaling to [0, 1]. If a column has zero range, set all values to 0. Round to 4 decimal places.",
    examples: ["featureScale([[1,10],[2,20],[3,30]]) => [[0,0],[0.5,0.5],[1,1]]"],
    constraints: ["data.length >= 1", "All rows same length"],
    functionName: "featureScale",
    starterCode: `function featureScale(data) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[1, 10], [2, 20], [3, 30]]],
        expected: [[0, 0], [0.5, 0.5], [1, 1]],
        label: "featureScale basic",
      },
      {
        input: [[[0, 0], [1, 1]]],
        expected: [[0, 0], [1, 1]],
        label: "featureScale 2 rows",
      },
      {
        input: [[[5, 5], [5, 5]]],
        expected: [[0, 0], [0, 0]],
        label: "featureScale constant",
      },
      {
        input: [[[0, 100, 50], [100, 0, 50]]],
        expected: [[0, 1, 0], [1, 0, 0]],
        label: "featureScale mixed",
      },
      {
        input: [[[10], [20], [30], [40]]],
        expected: [[0], [0.3333], [0.6667], [1]],
        label: "featureScale 1 feature",
      },
    ],
  },

  // ═══════════════════════════════════════════════════════
  // LEVEL 19-20: LEGENDARY — Advanced ML Concepts
  // ═══════════════════════════════════════════════════════

  // 71 ── Gradient Boosting (Simple Stumps)
  {
    id: "ds-gradient-boost",
    title: "Gradient Boosting (Regression Stumps)",
    difficulty: "19-legendary",
    category: "Data Science",
    description:
      "Level 19-legendary. Implement a simple gradient boosting regressor using decision stumps. Given x, y arrays, learning rate, and number of rounds: start with prediction = mean(y). Each round: compute residuals, find the best split threshold on x (minimizing MSE of residuals), predict left/right means of residuals, update predictions += lr * stump_predictions. Return final predictions rounded to 4 decimal places.",
    examples: ["gradientBoost([1,2,3,4], [10,20,30,40], 0.1, 100) => ~[10,20,30,40]"],
    constraints: ["x.length === y.length >= 2", "rounds >= 1"],
    functionName: "gradientBoost",
    starterCode: `function gradientBoost(x, y, lr, rounds) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[1, 2, 3, 4], [10, 20, 30, 40], 1, 50],
        expected: [10, 20, 30, 40],
        label: "gboost perfect linear",
      },
      {
        input: [[1, 2], [5, 15], 1, 10],
        expected: [5, 15],
        label: "gboost 2 points",
      },
      {
        input: [[1, 2, 3], [10, 10, 10], 0.1, 10],
        expected: [10, 10, 10],
        label: "gboost constant",
      },
      {
        input: [[1, 3, 5, 7], [2, 4, 6, 8], 0.5, 50],
        expected: [2, 4, 6, 8],
        label: "gboost y=x+1",
      },
      {
        input: [[1, 2, 3, 4], [1, 4, 9, 16], 1, 100],
        expected: [1, 4, 9, 16],
        label: "gboost quadratic",
      },
    ],
  },

  // 72 ── Attention Scores
  {
    id: "ds-attention-scores",
    title: "Scaled Dot-Product Attention Scores",
    difficulty: "19-legendary",
    category: "Data Science",
    description:
      "Level 19-legendary. Compute scaled dot-product attention scores. Given query vector Q and key vectors K (array of vectors), compute scores = softmax(Q . K[i] / sqrt(d_k)) where d_k is the dimension of the vectors. Return the attention weights rounded to 4 decimal places.",
    examples: ["attentionScores([1,0], [[1,0],[0,1]]) => [0.7311, 0.2689]"],
    constraints: ["Q and all K[i] have the same dimension", "K.length >= 1"],
    functionName: "attentionScores",
    starterCode: `function attentionScores(Q, K) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[1, 0], [[1, 0], [0, 1]]],
        expected: [0.6457, 0.3543],
        label: "attention 2D basic",
      },
      {
        input: [[1, 1], [[1, 1], [1, 1]]],
        expected: [0.5, 0.5],
        label: "attention equal",
      },
      {
        input: [[1, 0, 0], [[1, 0, 0], [0, 1, 0], [0, 0, 1]]],
        expected: [0.4223, 0.2889, 0.2889],
        label: "attention 3D",
      },
      {
        input: [[2, 0], [[2, 0], [0, 2]]],
        expected: [0.7858, 0.2142],
        label: "attention scaled",
      },
      {
        input: [[1], [[1], [2], [3]]],
        expected: [0.09, 0.2447, 0.6652],
        label: "attention 1D",
      },
    ],
  },

  // 73 ── Attention-Weighted Sum
  {
    id: "ds-attention-output",
    title: "Attention-Weighted Output",
    difficulty: "19-legendary",
    category: "Data Science",
    description:
      "Level 19-legendary. Compute the attention-weighted output. Given attention weights (from softmax) and value vectors V (array of vectors), compute output = sum(weights[i] * V[i]). Return the output vector rounded to 4 decimal places.",
    examples: ["attentionOutput([0.7, 0.3], [[1, 0], [0, 1]]) => [0.7, 0.3]"],
    constraints: ["weights.length === V.length", "All V[i] same dimension"],
    functionName: "attentionOutput",
    starterCode: `function attentionOutput(weights, V) {\n  // Your code here\n}`,
    testCases: [
      { input: [[0.7, 0.3], [[1, 0], [0, 1]]], expected: [0.7, 0.3], label: "attOut basic" },
      { input: [[0.5, 0.5], [[2, 4], [6, 8]]], expected: [4, 6], label: "attOut equal weights" },
      { input: [[1, 0], [[5, 10], [20, 30]]], expected: [5, 10], label: "attOut focus first" },
      { input: [[0, 1], [[5, 10], [20, 30]]], expected: [20, 30], label: "attOut focus second" },
      { input: [[0.25, 0.25, 0.5], [[1, 0], [0, 1], [1, 1]]], expected: [0.75, 0.75], label: "attOut 3 vectors" },
    ],
  },

  // 74 ── Positional Encoding
  {
    id: "ds-positional-encoding",
    title: "Positional Encoding (Transformer)",
    difficulty: "20-impossible",
    category: "Data Science",
    description:
      "Level 20-impossible. Generate sinusoidal positional encodings for a sequence. For position pos and dimension i: PE(pos, 2i) = sin(pos / 10000^(2i/d_model)), PE(pos, 2i+1) = cos(pos / 10000^(2i/d_model)). Given seqLen and dModel, return a 2D array [seqLen][dModel]. Round to 4 decimal places.",
    examples: ["positionalEncoding(1, 2) => [[0, 1]]"],
    constraints: ["seqLen >= 1", "dModel >= 1"],
    functionName: "positionalEncoding",
    starterCode: `function positionalEncoding(seqLen, dModel) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [1, 2],
        expected: [[0, 1]],
        label: "posEnc 1x2",
      },
      {
        input: [2, 2],
        expected: [[0, 1], [0.8415, 0.5403]],
        label: "posEnc 2x2",
      },
      {
        input: [1, 4],
        expected: [[0, 1, 0, 1]],
        label: "posEnc 1x4",
      },
      {
        input: [3, 2],
        expected: [[0, 1], [0.8415, 0.5403], [0.9093, -0.4161]],
        label: "posEnc 3x2",
      },
      {
        input: [2, 4],
        expected: [[0, 1, 0, 1], [0.8415, 0.5403, 0.01, 1]],
        label: "posEnc 2x4",
      },
    ],
  },

  // 75 ── Self-Attention (Full)
  {
    id: "ds-self-attention",
    title: "Self-Attention Mechanism",
    difficulty: "20-impossible",
    category: "Data Science",
    description:
      "Level 20-impossible. Implement the full self-attention mechanism. Given input matrix X (seqLen x dModel), weight matrices Wq, Wk, Wv (dModel x dK for Q/K, dModel x dV for V): compute Q = X*Wq, K = X*Wk, V = X*Wv, then attention = softmax(Q*K^T / sqrt(dK)) * V. Return the output matrix rounded to 4 decimal places.",
    examples: ["selfAttention([[1,0],[0,1]], [[1,0],[0,1]], [[1,0],[0,1]], [[1,0],[0,1]]) => approx identity behavior"],
    constraints: ["Dimensions are compatible"],
    functionName: "selfAttention",
    starterCode: `function selfAttention(X, Wq, Wk, Wv) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[1, 0], [0, 1]], [[1, 0], [0, 1]], [[1, 0], [0, 1]], [[1, 0], [0, 1]]],
        expected: [[0.6457, 0.3543], [0.3543, 0.6457]],
        label: "selfAttn identity weights",
      },
      {
        input: [[[1, 1]], [[1, 0], [0, 1]], [[1, 0], [0, 1]], [[1, 0], [0, 1]]],
        expected: [[1, 1]],
        label: "selfAttn single token",
      },
      {
        input: [[[1, 0], [1, 0]], [[1, 0], [0, 1]], [[1, 0], [0, 1]], [[1, 0], [0, 1]]],
        expected: [[0.5, 0.5], [0.5, 0.5]],
        label: "selfAttn identical tokens",
      },
      {
        input: [[[2, 0], [0, 2]], [[0.5, 0], [0, 0.5]], [[0.5, 0], [0, 0.5]], [[1, 0], [0, 1]]],
        expected: [[0.6457, 0.3543], [0.3543, 0.6457]],
        label: "selfAttn scaled weights",
      },
      {
        input: [[[1, 0, 0], [0, 1, 0]], [[1, 0], [0, 1], [0, 0]], [[1, 0], [0, 1], [0, 0]], [[1], [0], [0]]],
        expected: [[0.6457], [0.3543]],
        label: "selfAttn dim reduction",
      },
    ],
  },

  // 76 ── Batch Normalization
  {
    id: "ds-batch-norm",
    title: "Batch Normalization",
    difficulty: "18-grandmaster",
    category: "Data Science",
    description:
      "Level 18-grandmaster. Implement batch normalization for a 2D array (batch x features). For each feature (column): normalize to zero mean and unit variance, then apply scale (gamma) and shift (beta). BN(x) = gamma * (x - mean) / sqrt(variance + epsilon) + beta. Use epsilon = 1e-8. Round to 4 decimal places.",
    examples: ["batchNorm([[1,2],[3,4]], [1,1], [0,0]) => [[-1,−1],[1,1]]"],
    constraints: ["data rows >= 1", "gamma and beta have length = num features"],
    functionName: "batchNorm",
    starterCode: `function batchNorm(data, gamma, beta) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[1, 2], [3, 4]], [1, 1], [0, 0]],
        expected: [[-1, -1], [1, 1]],
        label: "batchNorm basic",
      },
      {
        input: [[[0, 0], [0, 0]], [1, 1], [0, 0]],
        expected: [[0, 0], [0, 0]],
        label: "batchNorm constant",
      },
      {
        input: [[[1, 10], [3, 30]], [2, 0.5], [1, 5]],
        expected: [[-1, 4.5], [3, 5.5]],
        label: "batchNorm with gamma/beta",
      },
      {
        input: [[[5], [15], [10]], [1], [0]],
        expected: [[-1.2247, 1.2247, 0]],
        label: "batchNorm 1 feature",
      },
      {
        input: [[[2, 4], [4, 2], [6, 6]], [1, 1], [0, 0]],
        expected: [[-1.2247, 0], [0, -1.2247], [1.2247, 1.2247]],
        label: "batchNorm 3 samples",
      },
    ],
  },

  // 77 ── Learning Rate Scheduler
  {
    id: "ds-lr-scheduler",
    title: "Learning Rate Scheduler",
    difficulty: "18-grandmaster",
    category: "Data Science",
    description:
      "Level 18-grandmaster. Implement common learning rate schedules. Given initial lr, current epoch, and schedule type ('step', 'exponential', 'cosine'), compute the learning rate. Step: lr * 0.1^(floor(epoch/30)). Exponential: lr * 0.95^epoch. Cosine: lr * 0.5 * (1 + cos(pi * epoch / maxEpoch)). Return rounded to 6 decimal places.",
    examples: ["lrScheduler(0.1, 30, 'step', 100) => 0.01"],
    constraints: ["lr > 0", "epoch >= 0"],
    functionName: "lrScheduler",
    starterCode: `function lrScheduler(lr, epoch, schedule, maxEpoch) {\n  // Your code here\n}`,
    testCases: [
      { input: [0.1, 0, "step", 100], expected: 0.1, label: "lr step epoch 0" },
      { input: [0.1, 30, "step", 100], expected: 0.01, label: "lr step epoch 30" },
      { input: [0.1, 10, "exponential", 100], expected: 0.059874, label: "lr exp epoch 10" },
      { input: [0.1, 50, "cosine", 100], expected: 0.05, label: "lr cosine half" },
      { input: [0.1, 0, "cosine", 100], expected: 0.1, label: "lr cosine start" },
    ],
  },

  // 78 ── Dropout Simulation
  {
    id: "ds-dropout",
    title: "Dropout Layer Simulation",
    difficulty: "18-grandmaster",
    category: "Data Science",
    description:
      "Level 18-grandmaster. Simulate a dropout layer. Given an array of values, a dropout rate (0-1), and a seed for reproducibility, zero out elements where a deterministic hash-based pseudo-random value is below the dropout rate. Scale remaining values by 1/(1-dropoutRate) to maintain expected values. Use seed-based selection: drop index i if (seed * (i+1) * 9301 + 49297) % 233280 / 233280 < dropoutRate. Round to 4 decimal places.",
    examples: ["dropout([1,2,3,4,5], 0.4, 42) => some values zeroed, others scaled"],
    constraints: ["0 <= dropoutRate < 1"],
    functionName: "dropout",
    starterCode: `function dropout(values, dropoutRate, seed) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[1, 2, 3, 4, 5], 0, 42],
        expected: [1, 2, 3, 4, 5],
        label: "dropout rate 0 (no drop)",
      },
      {
        input: [[10, 20, 30], 0.5, 1],
        expected: [20, 0, 60],
        label: "dropout rate 0.5 seed 1",
      },
      {
        input: [[5, 5, 5, 5], 0.25, 7],
        expected: [6.6667, 6.6667, 0, 6.6667],
        label: "dropout rate 0.25",
      },
      {
        input: [[1], 0.5, 10],
        expected: [0],
        label: "dropout single elem",
      },
      {
        input: [[2, 4, 6, 8], 0.5, 3],
        expected: [0, 8, 12, 0],
        label: "dropout rate 0.5 seed 3",
      },
    ],
  },

  // 79 ── Polynomial Feature Expansion
  {
    id: "ds-polynomial-features",
    title: "Polynomial Feature Expansion",
    difficulty: "19-legendary",
    category: "Data Science",
    description:
      "Level 19-legendary. Given a 1D feature array and a degree d, create polynomial features [x^1, x^2, ..., x^d] for each element. Return a 2D array where each row is the expanded features for one data point.",
    examples: ["polyFeatures([2, 3], 3) => [[2,4,8],[3,9,27]]"],
    constraints: ["degree >= 1", "arr.length >= 1"],
    functionName: "polyFeatures",
    starterCode: `function polyFeatures(arr, degree) {\n  // Your code here\n}`,
    testCases: [
      { input: [[2, 3], 3], expected: [[2, 4, 8], [3, 9, 27]], label: "poly degree 3" },
      { input: [[1, 2, 3], 2], expected: [[1, 1], [2, 4], [3, 9]], label: "poly degree 2" },
      { input: [[5], 1], expected: [[5]], label: "poly degree 1" },
      { input: [[0, 1, -1], 3], expected: [[0, 0, 0], [1, 1, 1], [-1, 1, -1]], label: "poly with zero/negative" },
      { input: [[2], 4], expected: [[2, 4, 8, 16]], label: "poly degree 4" },
    ],
  },

  // 80 ── Mini-Batch Generator
  {
    id: "ds-mini-batch",
    title: "Mini-Batch Generator",
    difficulty: "19-legendary",
    category: "Data Science",
    description:
      "Level 19-legendary. Split a dataset into mini-batches of a given size. Given an array of data points and batch size, return an array of batches. The last batch may be smaller if the data doesn't divide evenly.",
    examples: ["miniBatch([1,2,3,4,5], 2) => [[1,2],[3,4],[5]]"],
    constraints: ["batchSize >= 1", "data.length >= 1"],
    functionName: "miniBatch",
    starterCode: `function miniBatch(data, batchSize) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5], 2], expected: [[1, 2], [3, 4], [5]], label: "miniBatch 5/2" },
      { input: [[1, 2, 3, 4], 2], expected: [[1, 2], [3, 4]], label: "miniBatch 4/2" },
      { input: [[1, 2, 3], 1], expected: [[1], [2], [3]], label: "miniBatch size 1" },
      { input: [[1, 2, 3], 5], expected: [[1, 2, 3]], label: "miniBatch size > data" },
      { input: [[1, 2, 3, 4, 5, 6], 3], expected: [[1, 2, 3], [4, 5, 6]], label: "miniBatch 6/3" },
    ],
  },

  // 81 ── One-Hot Encoding
  {
    id: "ds-one-hot",
    title: "One-Hot Encoding",
    difficulty: "20-impossible",
    category: "Data Science",
    description:
      "Level 20-impossible. Implement one-hot encoding for categorical labels. Given an array of labels, return a 2D array where each row is the one-hot vector. Categories are sorted alphabetically and mapped to indices.",
    examples: ['oneHot(["cat","dog","cat"]) => [[1,0],[0,1],[1,0]]'],
    constraints: ["labels.length >= 1"],
    functionName: "oneHot",
    starterCode: `function oneHot(labels) {\n  // Your code here\n}`,
    testCases: [
      { input: [["cat", "dog", "cat"]], expected: [[1, 0], [0, 1], [1, 0]], label: "oneHot 2 classes" },
      { input: [["a", "b", "c"]], expected: [[1, 0, 0], [0, 1, 0], [0, 0, 1]], label: "oneHot 3 classes" },
      { input: [["x"]], expected: [[1]], label: "oneHot single" },
      { input: [["b", "a"]], expected: [[0, 1], [1, 0]], label: "oneHot sorted" },
      { input: [["red", "green", "blue", "red"]], expected: [[0, 0, 1], [0, 1, 0], [1, 0, 0], [0, 0, 1]], label: "oneHot colors" },
    ],
  },

  // 82 ── Label Encoding
  {
    id: "ds-label-encoding",
    title: "Label Encoding",
    difficulty: "20-impossible",
    category: "Data Science",
    description:
      "Level 20-impossible. Convert categorical labels to integers. Sort unique labels alphabetically and assign indices starting from 0. Return the encoded array.",
    examples: ['labelEncode(["cat","dog","cat","bird"]) => [1, 2, 1, 0]'],
    constraints: ["labels.length >= 1"],
    functionName: "labelEncode",
    starterCode: `function labelEncode(labels) {\n  // Your code here\n}`,
    testCases: [
      { input: [["cat", "dog", "cat", "bird"]], expected: [1, 2, 1, 0], label: "labelEnc 3 classes" },
      { input: [["a", "b", "c"]], expected: [0, 1, 2], label: "labelEnc abc" },
      { input: [["z", "a"]], expected: [1, 0], label: "labelEnc reverse" },
      { input: [["x", "x", "x"]], expected: [0, 0, 0], label: "labelEnc all same" },
      { input: [["red", "green", "blue"]], expected: [2, 1, 0], label: "labelEnc colors" },
    ],
  },

  // 83 ── Argmax / Argmin
  {
    id: "ds-argmax",
    title: "Argmax and Argmin",
    difficulty: "20-impossible",
    category: "Data Science",
    description:
      "Level 20-impossible. Return an object {argmax, argmin} containing the indices of the maximum and minimum values in an array. If there are ties, return the first occurrence.",
    examples: ["argmaxmin([3, 1, 4, 1, 5]) => {argmax: 4, argmin: 1}"],
    constraints: ["arr.length >= 1"],
    functionName: "argmaxmin",
    starterCode: `function argmaxmin(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[3, 1, 4, 1, 5]], expected: { argmax: 4, argmin: 1 }, label: "argmaxmin basic" },
      { input: [[5]], expected: { argmax: 0, argmin: 0 }, label: "argmaxmin single" },
      { input: [[1, 1, 1]], expected: { argmax: 0, argmin: 0 }, label: "argmaxmin ties" },
      { input: [[-3, -1, -2]], expected: { argmax: 1, argmin: 0 }, label: "argmaxmin negative" },
      { input: [[0, 100, -100]], expected: { argmax: 1, argmin: 2 }, label: "argmaxmin extremes" },
    ],
  },
];
