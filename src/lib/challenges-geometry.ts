import type { Challenge } from "./challenges";

export const geometryChallenges: Challenge[] = [
  // ══════════════════════════════════════════════════════════
  // LEVEL 1-BEGINNER  (4 challenges)
  // ══════════════════════════════════════════════════════════
  {
    id: "geo-distance-2d",
    title: "Distance Between Two Points",
    difficulty: "1-beginner",
    category: "Geometry",
    description:
      "Given two points (x1, y1) and (x2, y2) in 2D space, return the Euclidean distance between them rounded to 4 decimal places.",
    examples: [
      "distance2D(0, 0, 3, 4) => 5",
      "distance2D(1, 1, 4, 5) => 5",
    ],
    constraints: [
      "-1000 <= x, y <= 1000",
      "Return the result rounded to 4 decimal places",
    ],
    functionName: "distance2D",
    starterCode: `function distance2D(x1, y1, x2, y2) {\n  // Your code here\n}`,
    testCases: [
      { input: [0, 0, 3, 4], expected: 5, label: "(0,0) to (3,4)" },
      { input: [1, 1, 4, 5], expected: 5, label: "(1,1) to (4,5)" },
      { input: [0, 0, 0, 0], expected: 0, label: "(0,0) to (0,0)" },
      { input: [-1, -1, 2, 3], expected: 5, label: "(-1,-1) to (2,3)" },
      { input: [1, 0, 0, 1], expected: 1.4142, label: "(1,0) to (0,1)" },
    ],
  },
  {
    id: "geo-midpoint",
    title: "Midpoint of a Segment",
    difficulty: "1-beginner",
    category: "Geometry",
    description:
      "Given two endpoints (x1, y1) and (x2, y2), return the midpoint as [mx, my].",
    examples: [
      "midpoint(0, 0, 4, 4) => [2, 2]",
      "midpoint(1, 3, 5, 7) => [3, 5]",
    ],
    constraints: ["-1000 <= x, y <= 1000"],
    functionName: "midpoint",
    starterCode: `function midpoint(x1, y1, x2, y2) {\n  // Your code here\n}`,
    testCases: [
      { input: [0, 0, 4, 4], expected: [2, 2], label: "(0,0)-(4,4)" },
      { input: [1, 3, 5, 7], expected: [3, 5], label: "(1,3)-(5,7)" },
      { input: [-2, -2, 2, 2], expected: [0, 0], label: "(-2,-2)-(2,2)" },
      { input: [0, 0, 1, 1], expected: [0.5, 0.5], label: "(0,0)-(1,1)" },
    ],
  },
  {
    id: "geo-slope",
    title: "Slope of a Line",
    difficulty: "1-beginner",
    category: "Geometry",
    description:
      'Given two points (x1, y1) and (x2, y2), return the slope of the line passing through them rounded to 4 decimal places. If the line is vertical return "Infinity".',
    examples: [
      "slope(0, 0, 2, 4) => 2",
      'slope(1, 1, 1, 5) => "Infinity"',
    ],
    constraints: ["-1000 <= x, y <= 1000"],
    functionName: "slope",
    starterCode: `function slope(x1, y1, x2, y2) {\n  // Your code here\n}`,
    testCases: [
      { input: [0, 0, 2, 4], expected: 2, label: "(0,0)-(2,4)" },
      { input: [1, 1, 1, 5], expected: "Infinity", label: "vertical line" },
      { input: [0, 0, 4, 0], expected: 0, label: "horizontal line" },
      { input: [0, 0, 1, 1], expected: 1, label: "(0,0)-(1,1)" },
      { input: [0, 0, 3, -6], expected: -2, label: "(0,0)-(3,-6)" },
    ],
  },
  {
    id: "geo-circle-area",
    title: "Circle Area and Circumference",
    difficulty: "1-beginner",
    category: "Geometry",
    description:
      "Given the radius of a circle, return [area, circumference] both rounded to 4 decimal places.",
    examples: [
      "circleProps(1) => [3.1416, 6.2832]",
      "circleProps(5) => [78.5398, 31.4159]",
    ],
    constraints: ["0 <= r <= 1000"],
    functionName: "circleProps",
    starterCode: `function circleProps(r) {\n  // Your code here\n}`,
    testCases: [
      { input: [1], expected: [3.1416, 6.2832], label: "r=1" },
      { input: [5], expected: [78.5398, 31.4159], label: "r=5" },
      { input: [0], expected: [0, 0], label: "r=0" },
      { input: [10], expected: [314.1593, 62.8319], label: "r=10" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 2-ELEMENTARY  (4 challenges)
  // ══════════════════════════════════════════════════════════
  {
    id: "geo-triangle-area",
    title: "Area of a Triangle (Coordinates)",
    difficulty: "2-elementary",
    category: "Geometry",
    description:
      "Given three vertices (x1,y1), (x2,y2), (x3,y3), return the area of the triangle rounded to 4 decimal places. Use the cross-product formula: 0.5 * |x1(y2-y3) + x2(y3-y1) + x3(y1-y2)|.",
    examples: ["triangleArea(0,0, 4,0, 0,3) => 6"],
    constraints: ["-1000 <= coordinates <= 1000"],
    functionName: "triangleArea",
    starterCode: `function triangleArea(x1, y1, x2, y2, x3, y3) {\n  // Your code here\n}`,
    testCases: [
      { input: [0, 0, 4, 0, 0, 3], expected: 6, label: "right triangle" },
      { input: [0, 0, 1, 0, 0, 1], expected: 0.5, label: "unit right triangle" },
      { input: [0, 0, 2, 0, 1, 1], expected: 1, label: "isoceles" },
      { input: [1, 1, 4, 1, 1, 5], expected: 6, label: "shifted right triangle" },
      { input: [0, 0, 0, 0, 0, 0], expected: 0, label: "degenerate" },
    ],
  },
  {
    id: "geo-point-in-rectangle",
    title: "Is Point in Rectangle",
    difficulty: "2-elementary",
    category: "Geometry",
    description:
      "Given an axis-aligned rectangle defined by its bottom-left corner (x1,y1) and top-right corner (x2,y2), and a point (px,py), return true if the point is inside or on the boundary of the rectangle.",
    examples: [
      "pointInRect(0, 0, 5, 5, 3, 3) => true",
      "pointInRect(0, 0, 5, 5, 6, 3) => false",
    ],
    constraints: ["x1 < x2, y1 < y2"],
    functionName: "pointInRect",
    starterCode: `function pointInRect(x1, y1, x2, y2, px, py) {\n  // Your code here\n}`,
    testCases: [
      { input: [0, 0, 5, 5, 3, 3], expected: true, label: "inside" },
      { input: [0, 0, 5, 5, 6, 3], expected: false, label: "outside right" },
      { input: [0, 0, 5, 5, 0, 0], expected: true, label: "on corner" },
      { input: [0, 0, 5, 5, 5, 5], expected: true, label: "on top-right" },
      { input: [0, 0, 5, 5, -1, 3], expected: false, label: "outside left" },
    ],
  },
  {
    id: "geo-perimeter-polygon",
    title: "Perimeter of a Polygon",
    difficulty: "2-elementary",
    category: "Geometry",
    description:
      "Given an array of vertices [[x1,y1],[x2,y2],...] forming a polygon (in order), return the perimeter rounded to 4 decimal places.",
    examples: [
      "polygonPerimeter([[0,0],[4,0],[4,3],[0,3]]) => 14",
    ],
    constraints: ["3 <= vertices.length <= 100"],
    functionName: "polygonPerimeter",
    starterCode: `function polygonPerimeter(vertices) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 0], [4, 0], [4, 3], [0, 3]]], expected: 14, label: "rectangle 4x3" },
      { input: [[[0, 0], [1, 0], [0.5, 1]]], expected: 3.4142, label: "small triangle" },
      { input: [[[0, 0], [3, 0], [3, 4]]], expected: 12, label: "3-4-5 triangle" },
      { input: [[[0, 0], [1, 0], [1, 1], [0, 1]]], expected: 4, label: "unit square" },
    ],
  },
  {
    id: "geo-collinear",
    title: "Are Three Points Collinear",
    difficulty: "2-elementary",
    category: "Geometry",
    description:
      "Given three points (x1,y1), (x2,y2), (x3,y3), return true if they are collinear (lie on the same line).",
    examples: [
      "collinear(0, 0, 1, 1, 2, 2) => true",
      "collinear(0, 0, 1, 1, 2, 3) => false",
    ],
    constraints: ["-1000 <= coordinates <= 1000"],
    functionName: "collinear",
    starterCode: `function collinear(x1, y1, x2, y2, x3, y3) {\n  // Your code here\n}`,
    testCases: [
      { input: [0, 0, 1, 1, 2, 2], expected: true, label: "on y=x" },
      { input: [0, 0, 1, 1, 2, 3], expected: false, label: "not collinear" },
      { input: [0, 0, 5, 0, 10, 0], expected: true, label: "on x-axis" },
      { input: [1, 1, 1, 1, 1, 1], expected: true, label: "same point" },
      { input: [0, 0, 2, 4, 3, 6], expected: true, label: "on y=2x" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 3-BASIC  (4 challenges)
  // ══════════════════════════════════════════════════════════
  {
    id: "geo-point-on-segment",
    title: "Is Point on Line Segment",
    difficulty: "3-basic",
    category: "Geometry",
    description:
      "Given a line segment from (x1,y1) to (x2,y2) and a point (px,py), return true if the point lies on the segment.",
    examples: [
      "onSegment(0, 0, 4, 4, 2, 2) => true",
      "onSegment(0, 0, 4, 4, 5, 5) => false",
    ],
    constraints: ["-1000 <= coordinates <= 1000"],
    functionName: "onSegment",
    starterCode: `function onSegment(x1, y1, x2, y2, px, py) {\n  // Your code here\n}`,
    testCases: [
      { input: [0, 0, 4, 4, 2, 2], expected: true, label: "midpoint" },
      { input: [0, 0, 4, 4, 5, 5], expected: false, label: "beyond endpoint" },
      { input: [0, 0, 4, 4, 0, 0], expected: true, label: "at start" },
      { input: [0, 0, 4, 4, 1, 2], expected: false, label: "off line" },
      { input: [0, 0, 4, 0, 2, 0], expected: true, label: "horizontal segment" },
    ],
  },
  {
    id: "geo-triangle-type",
    title: "Classify Triangle by Sides",
    difficulty: "3-basic",
    category: "Geometry",
    description:
      'Given three side lengths a, b, c, classify the triangle. Return "equilateral", "isosceles", "scalene", or "invalid" if the sides cannot form a triangle.',
    examples: [
      'triangleType(3, 3, 3) => "equilateral"',
      'triangleType(3, 4, 5) => "scalene"',
    ],
    constraints: ["0 < a, b, c <= 1000"],
    functionName: "triangleType",
    starterCode: `function triangleType(a, b, c) {\n  // Your code here\n}`,
    testCases: [
      { input: [3, 3, 3], expected: "equilateral", label: "equilateral" },
      { input: [3, 4, 5], expected: "scalene", label: "scalene" },
      { input: [5, 5, 3], expected: "isosceles", label: "isosceles" },
      { input: [1, 1, 10], expected: "invalid", label: "invalid triangle" },
      { input: [7, 7, 7], expected: "equilateral", label: "another equilateral" },
    ],
  },
  {
    id: "geo-angle-between-vectors",
    title: "Angle Between Two Vectors",
    difficulty: "3-basic",
    category: "Geometry",
    description:
      "Given two 2D vectors [vx1, vy1] and [vx2, vy2], return the angle between them in degrees rounded to 4 decimal places.",
    examples: [
      "angleBetween(1, 0, 0, 1) => 90",
      "angleBetween(1, 0, 1, 0) => 0",
    ],
    constraints: ["Vectors are non-zero"],
    functionName: "angleBetween",
    starterCode: `function angleBetween(vx1, vy1, vx2, vy2) {\n  // Your code here\n}`,
    testCases: [
      { input: [1, 0, 0, 1], expected: 90, label: "perpendicular" },
      { input: [1, 0, 1, 0], expected: 0, label: "same direction" },
      { input: [1, 0, -1, 0], expected: 180, label: "opposite" },
      { input: [1, 1, -1, 1], expected: 90, label: "45deg vectors" },
    ],
  },
  {
    id: "geo-reflect-point",
    title: "Reflect Point Over Line y=x",
    difficulty: "3-basic",
    category: "Geometry",
    description:
      "Given a point (px, py), return its reflection over the line y = x as [rx, ry].",
    examples: ["reflectYX(3, 5) => [5, 3]", "reflectYX(0, 0) => [0, 0]"],
    constraints: ["-1000 <= px, py <= 1000"],
    functionName: "reflectYX",
    starterCode: `function reflectYX(px, py) {\n  // Your code here\n}`,
    testCases: [
      { input: [3, 5], expected: [5, 3], label: "(3,5)" },
      { input: [0, 0], expected: [0, 0], label: "origin" },
      { input: [1, 0], expected: [0, 1], label: "(1,0)" },
      { input: [-2, 7], expected: [7, -2], label: "(-2,7)" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 4-NOVICE  (4 challenges)
  // ══════════════════════════════════════════════════════════
  {
    id: "geo-point-in-circle",
    title: "Is Point Inside Circle",
    difficulty: "4-novice",
    category: "Geometry",
    description:
      "Given a circle with center (cx, cy) and radius r, and a point (px, py), return true if the point is inside or on the circle boundary.",
    examples: [
      "pointInCircle(0, 0, 5, 3, 4) => true",
      "pointInCircle(0, 0, 5, 6, 0) => false",
    ],
    constraints: ["r >= 0"],
    functionName: "pointInCircle",
    starterCode: `function pointInCircle(cx, cy, r, px, py) {\n  // Your code here\n}`,
    testCases: [
      { input: [0, 0, 5, 3, 4], expected: true, label: "on boundary" },
      { input: [0, 0, 5, 6, 0], expected: false, label: "outside" },
      { input: [0, 0, 5, 0, 0], expected: true, label: "center" },
      { input: [2, 3, 1, 2.5, 3.5], expected: true, label: "inside shifted" },
      { input: [0, 0, 1, 1, 1], expected: false, label: "outside unit circle" },
    ],
  },
  {
    id: "geo-rotate-point",
    title: "Rotate Point Around Origin",
    difficulty: "4-novice",
    category: "Geometry",
    description:
      "Given a point (x, y) and an angle in degrees, return the new coordinates [nx, ny] after rotating the point around the origin counter-clockwise. Round to 4 decimal places.",
    examples: [
      "rotatePoint(1, 0, 90) => [0, 1]",
    ],
    constraints: ["-1000 <= x, y <= 1000", "0 <= angle <= 360"],
    functionName: "rotatePoint",
    starterCode: `function rotatePoint(x, y, angle) {\n  // Your code here\n}`,
    testCases: [
      { input: [1, 0, 90], expected: [0, 1], label: "90 degrees" },
      { input: [1, 0, 180], expected: [-1, 0], label: "180 degrees" },
      { input: [1, 0, 360], expected: [1, 0], label: "360 degrees" },
      { input: [0, 0, 45], expected: [0, 0], label: "origin stays" },
      { input: [1, 0, 45], expected: [0.7071, 0.7071], label: "45 degrees" },
    ],
  },
  {
    id: "geo-rectangle-area-union",
    title: "Rectangle Area",
    difficulty: "4-novice",
    category: "Geometry",
    description:
      "Given two axis-aligned rectangles defined by (x1,y1,x2,y2) and (x3,y3,x4,y4), return the total area covered by the two rectangles (union area, do not double-count overlap).",
    examples: [
      "rectAreaUnion(0,0,2,2, 1,1,3,3) => 7",
    ],
    constraints: ["x1 < x2, y1 < y2, x3 < x4, y3 < y4"],
    functionName: "rectAreaUnion",
    starterCode: `function rectAreaUnion(x1, y1, x2, y2, x3, y3, x4, y4) {\n  // Your code here\n}`,
    testCases: [
      { input: [0, 0, 2, 2, 1, 1, 3, 3], expected: 7, label: "overlapping" },
      { input: [0, 0, 2, 2, 3, 3, 5, 5], expected: 8, label: "no overlap" },
      { input: [0, 0, 2, 2, 0, 0, 2, 2], expected: 4, label: "identical" },
      { input: [0, 0, 4, 4, 1, 1, 3, 3], expected: 16, label: "one inside other" },
    ],
  },
  {
    id: "geo-convex-polygon-check",
    title: "Is Polygon Convex",
    difficulty: "4-novice",
    category: "Geometry",
    description:
      "Given vertices of a polygon in order as [[x1,y1],[x2,y2],...], return true if the polygon is convex. A polygon is convex if all cross products of consecutive edge vectors have the same sign.",
    examples: [
      "isConvex([[0,0],[1,0],[1,1],[0,1]]) => true",
    ],
    constraints: ["3 <= vertices.length <= 100"],
    functionName: "isConvex",
    starterCode: `function isConvex(vertices) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 0], [1, 0], [1, 1], [0, 1]]], expected: true, label: "square" },
      { input: [[[0, 0], [2, 0], [2, 2], [1, 0.5], [0, 2]]], expected: false, label: "concave" },
      { input: [[[0, 0], [1, 0], [0.5, 1]]], expected: true, label: "triangle" },
      { input: [[[0, 0], [4, 0], [4, 4], [0, 4]]], expected: true, label: "big square" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 5-BEGINNER-PLUS  (4 challenges)
  // ══════════════════════════════════════════════════════════
  {
    id: "geo-line-intersection",
    title: "Line Segment Intersection",
    difficulty: "5-beginner-plus",
    category: "Geometry",
    description:
      'Given two line segments: (x1,y1)-(x2,y2) and (x3,y3)-(x4,y4), return the intersection point [x, y] rounded to 4 decimal places, or "none" if they don\'t intersect, or "parallel" if they are parallel.',
    examples: [
      'lineIntersection(0,0,2,2, 0,2,2,0) => [1, 1]',
    ],
    constraints: ["Segments are not degenerate (have nonzero length)"],
    functionName: "lineIntersection",
    starterCode: `function lineIntersection(x1, y1, x2, y2, x3, y3, x4, y4) {\n  // Your code here\n}`,
    testCases: [
      { input: [0, 0, 2, 2, 0, 2, 2, 0], expected: [1, 1], label: "X intersection" },
      { input: [0, 0, 1, 1, 2, 2, 3, 3], expected: "parallel", label: "parallel" },
      { input: [0, 0, 1, 0, 0, 1, 1, 1], expected: "parallel", label: "parallel horizontal" },
      { input: [0, 0, 1, 1, 2, 0, 3, 0], expected: "none", label: "no intersection" },
    ],
  },
  {
    id: "geo-rectangle-overlap",
    title: "Rectangle Overlap",
    difficulty: "5-beginner-plus",
    category: "Geometry",
    description:
      "Given two axis-aligned rectangles each defined as [x1, y1, x2, y2] (bottom-left and top-right), return true if they overlap (share positive area, not just an edge or point).",
    examples: [
      "rectOverlap([0,0,2,2], [1,1,3,3]) => true",
      "rectOverlap([0,0,1,1], [2,2,3,3]) => false",
    ],
    constraints: ["x1 < x2, y1 < y2"],
    functionName: "rectOverlap",
    starterCode: `function rectOverlap(r1, r2) {\n  // Your code here\n}`,
    testCases: [
      { input: [[0, 0, 2, 2], [1, 1, 3, 3]], expected: true, label: "overlapping" },
      { input: [[0, 0, 1, 1], [2, 2, 3, 3]], expected: false, label: "separate" },
      { input: [[0, 0, 1, 1], [1, 0, 2, 1]], expected: false, label: "edge touching" },
      { input: [[0, 0, 5, 5], [1, 1, 3, 3]], expected: true, label: "contained" },
      { input: [[0, 0, 2, 2], [0, 0, 2, 2]], expected: true, label: "identical" },
    ],
  },
  {
    id: "geo-circle-line-intersect",
    title: "Circle-Line Intersection",
    difficulty: "5-beginner-plus",
    category: "Geometry",
    description:
      'Given a circle with center (cx, cy) and radius r, and an infinite line through (x1,y1) and (x2,y2), return the number of intersection points: 0, 1 (tangent), or 2.',
    examples: [
      "circleLineIntersect(0, 0, 5, 0, 6, 1, 6) => 1",
    ],
    constraints: ["r > 0", "Line points are distinct"],
    functionName: "circleLineIntersect",
    starterCode: `function circleLineIntersect(cx, cy, r, x1, y1, x2, y2) {\n  // Your code here\n}`,
    testCases: [
      { input: [0, 0, 5, -10, 0, 10, 0], expected: 2, label: "through center horiz" },
      { input: [0, 0, 5, 0, 5, 10, 5], expected: 1, label: "tangent" },
      { input: [0, 0, 5, 0, 6, 10, 6], expected: 0, label: "no intersection" },
      { input: [0, 0, 1, -1, -1, 1, 1], expected: 2, label: "diagonal through" },
    ],
  },
  {
    id: "geo-max-points-on-line",
    title: "Max Points on a Line",
    difficulty: "5-beginner-plus",
    category: "Geometry",
    description:
      "Given an array of points [[x1,y1],[x2,y2],...], find the maximum number of points that lie on the same straight line.",
    examples: [
      "maxPointsOnLine([[1,1],[2,2],[3,3]]) => 3",
    ],
    constraints: ["1 <= points.length <= 50"],
    functionName: "maxPointsOnLine",
    starterCode: `function maxPointsOnLine(points) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 1], [2, 2], [3, 3]]], expected: 3, label: "all collinear" },
      { input: [[[1, 1], [3, 2], [5, 3], [4, 1], [2, 3], [1, 4]]], expected: 4, label: "4 on a line" },
      { input: [[[0, 0]]], expected: 1, label: "single point" },
      { input: [[[0, 0], [1, 0], [0, 1], [1, 1]]], expected: 2, label: "square corners" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 6-INTERMEDIATE-MINUS  (4 challenges)
  // ══════════════════════════════════════════════════════════
  {
    id: "geo-closest-pair-brute",
    title: "Closest Pair of Points (Brute Force)",
    difficulty: "6-intermediate-minus",
    category: "Geometry",
    description:
      "Given an array of points [[x1,y1],[x2,y2],...], find the distance between the closest pair of points. Return the distance rounded to 4 decimal places.",
    examples: [
      "closestPairBrute([[0,0],[3,4],[1,1]]) => 1.4142",
    ],
    constraints: ["2 <= points.length <= 100"],
    functionName: "closestPairBrute",
    starterCode: `function closestPairBrute(points) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 0], [3, 4], [1, 1]]], expected: 1.4142, label: "3 points" },
      { input: [[[0, 0], [1, 0]]], expected: 1, label: "2 points" },
      { input: [[[0, 0], [10, 10], [1, 0], [10, 11]]], expected: 1, label: "4 points" },
      { input: [[[0, 0], [0, 1], [1, 0], [1, 1]]], expected: 1, label: "unit square" },
    ],
  },
  {
    id: "geo-point-in-triangle",
    title: "Point in Triangle",
    difficulty: "6-intermediate-minus",
    category: "Geometry",
    description:
      "Given a triangle with vertices (x1,y1), (x2,y2), (x3,y3) and a point (px,py), return true if the point is inside or on the boundary of the triangle. Use barycentric coordinates or cross product method.",
    examples: [
      "pointInTriangle(0,0, 4,0, 2,3, 2,1) => true",
    ],
    constraints: ["-1000 <= coordinates <= 1000"],
    functionName: "pointInTriangle",
    starterCode: `function pointInTriangle(x1, y1, x2, y2, x3, y3, px, py) {\n  // Your code here\n}`,
    testCases: [
      { input: [0, 0, 4, 0, 2, 3, 2, 1], expected: true, label: "inside" },
      { input: [0, 0, 4, 0, 2, 3, 5, 5], expected: false, label: "outside" },
      { input: [0, 0, 4, 0, 2, 3, 0, 0], expected: true, label: "on vertex" },
      { input: [0, 0, 4, 0, 2, 3, 2, 0], expected: true, label: "on edge" },
      { input: [0, 0, 4, 0, 2, 3, -1, -1], expected: false, label: "far outside" },
    ],
  },
  {
    id: "geo-circles-intersect",
    title: "Do Two Circles Intersect",
    difficulty: "6-intermediate-minus",
    category: "Geometry",
    description:
      'Given two circles with centers (x1,y1), (x2,y2) and radii r1, r2, return "outside" if they don\'t overlap, "intersect" if they cross at two points, "tangent_external" if they touch externally, "tangent_internal" if one is inside touching, "inside" if one is fully inside the other, or "identical" if they are the same circle.',
    examples: [
      'circlesRelation(0,0,3, 5,0,3) => "intersect"',
    ],
    constraints: ["r1, r2 > 0"],
    functionName: "circlesRelation",
    starterCode: `function circlesRelation(x1, y1, r1, x2, y2, r2) {\n  // Your code here\n}`,
    testCases: [
      { input: [0, 0, 3, 5, 0, 3], expected: "intersect", label: "intersecting" },
      { input: [0, 0, 1, 10, 0, 1], expected: "outside", label: "far apart" },
      { input: [0, 0, 3, 6, 0, 3], expected: "tangent_external", label: "external tangent" },
      { input: [0, 0, 5, 2, 0, 3], expected: "tangent_internal", label: "internal tangent" },
      { input: [0, 0, 5, 1, 0, 1], expected: "inside", label: "inside" },
      { input: [0, 0, 5, 0, 0, 5], expected: "identical", label: "identical" },
    ],
  },
  {
    id: "geo-polygon-centroid",
    title: "Centroid of a Polygon",
    difficulty: "6-intermediate-minus",
    category: "Geometry",
    description:
      "Given vertices of a simple polygon as [[x1,y1],[x2,y2],...] in order, return the centroid [cx, cy] rounded to 4 decimal places. Use the standard centroid formula for polygons based on the shoelace method.",
    examples: [
      "polygonCentroid([[0,0],[4,0],[4,3],[0,3]]) => [2, 1.5]",
    ],
    constraints: ["3 <= vertices.length <= 100"],
    functionName: "polygonCentroid",
    starterCode: `function polygonCentroid(vertices) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 0], [4, 0], [4, 3], [0, 3]]], expected: [2, 1.5], label: "rectangle" },
      { input: [[[0, 0], [6, 0], [3, 6]]], expected: [3, 2], label: "triangle" },
      { input: [[[0, 0], [2, 0], [2, 2], [0, 2]]], expected: [1, 1], label: "unit square at origin" },
      { input: [[[0, 0], [4, 0], [2, 4]]], expected: [2, 1.3333], label: "isoceles triangle" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 7-INTERMEDIATE  (4 challenges)
  // ══════════════════════════════════════════════════════════
  {
    id: "geo-point-in-polygon-ray",
    title: "Point in Polygon (Ray Casting)",
    difficulty: "7-intermediate",
    category: "Geometry",
    description:
      "Given a polygon as [[x1,y1],[x2,y2],...] and a point [px, py], determine if the point is inside the polygon using the ray casting algorithm. Return true if inside (including on the boundary for this simplified version).",
    examples: [
      "pointInPolygon([[0,0],[4,0],[4,4],[0,4]], [2,2]) => true",
      "pointInPolygon([[0,0],[4,0],[4,4],[0,4]], [5,5]) => false",
    ],
    constraints: ["3 <= vertices.length <= 100"],
    functionName: "pointInPolygon",
    starterCode: `function pointInPolygon(polygon, point) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 0], [4, 0], [4, 4], [0, 4]], [2, 2]], expected: true, label: "inside square" },
      { input: [[[0, 0], [4, 0], [4, 4], [0, 4]], [5, 5]], expected: false, label: "outside square" },
      { input: [[[0, 0], [4, 0], [2, 4]], [2, 2]], expected: true, label: "inside triangle" },
      { input: [[[0, 0], [4, 0], [2, 4]], [4, 4]], expected: false, label: "outside triangle" },
      { input: [[[0, 0], [10, 0], [10, 10], [5, 5], [0, 10]], [3, 8]], expected: true, label: "concave polygon" },
    ],
  },
  {
    id: "geo-convex-hull-gift-wrap",
    title: "Convex Hull (Gift Wrapping / Jarvis March)",
    difficulty: "7-intermediate",
    category: "Geometry",
    description:
      "Given an array of 2D points, compute the convex hull using the gift wrapping (Jarvis march) algorithm. Return the hull vertices in counter-clockwise order starting from the leftmost point.",
    examples: [
      "convexHullGift([[0,0],[1,1],[2,0],[1,2],[0,2]]) => [[0,0],[2,0],[1,2],[0,2]]",
    ],
    constraints: ["3 <= points.length <= 100"],
    functionName: "convexHullGift",
    starterCode: `function convexHullGift(points) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[0, 0], [1, 0], [2, 0], [2, 2], [0, 2], [1, 1]]],
        expected: [[0, 0], [2, 0], [2, 2], [0, 2]],
        label: "square with interior point",
      },
      {
        input: [[[0, 0], [4, 0], [2, 3]]],
        expected: [[0, 0], [4, 0], [2, 3]],
        label: "already a hull (triangle)",
      },
      {
        input: [[[0, 0], [1, 0], [0, 1], [1, 1], [0.5, 0.5]]],
        expected: [[0, 0], [1, 0], [1, 1], [0, 1]],
        label: "square with center",
      },
      {
        input: [[[0, 0], [3, 0], [3, 3], [0, 3], [1, 1], [2, 2]]],
        expected: [[0, 0], [3, 0], [3, 3], [0, 3]],
        label: "square with two interior",
      },
    ],
  },
  {
    id: "geo-line-point-distance",
    title: "Distance from Point to Line",
    difficulty: "7-intermediate",
    category: "Geometry",
    description:
      "Given an infinite line through (x1,y1) and (x2,y2), and a point (px,py), return the perpendicular distance from the point to the line, rounded to 4 decimal places.",
    examples: [
      "pointToLine(0, 0, 4, 0, 2, 3) => 3",
    ],
    constraints: ["Line points are distinct"],
    functionName: "pointToLine",
    starterCode: `function pointToLine(x1, y1, x2, y2, px, py) {\n  // Your code here\n}`,
    testCases: [
      { input: [0, 0, 4, 0, 2, 3], expected: 3, label: "above x-axis" },
      { input: [0, 0, 0, 4, 3, 2], expected: 3, label: "right of y-axis" },
      { input: [0, 0, 1, 1, 1, 0], expected: 0.7071, label: "from diagonal" },
      { input: [0, 0, 4, 0, 2, 0], expected: 0, label: "point on line" },
    ],
  },
  {
    id: "geo-shoelace-area",
    title: "Polygon Area (Shoelace Formula)",
    difficulty: "7-intermediate",
    category: "Geometry",
    description:
      "Given vertices of a simple polygon as [[x1,y1],[x2,y2],...] in order, compute the area using the Shoelace formula. Return the absolute area rounded to 4 decimal places.",
    examples: [
      "shoelaceArea([[0,0],[4,0],[4,3],[0,3]]) => 12",
    ],
    constraints: ["3 <= vertices.length <= 100"],
    functionName: "shoelaceArea",
    starterCode: `function shoelaceArea(vertices) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 0], [4, 0], [4, 3], [0, 3]]], expected: 12, label: "rectangle" },
      { input: [[[0, 0], [4, 0], [2, 3]]], expected: 6, label: "triangle" },
      { input: [[[0, 0], [1, 0], [1, 1], [0, 1]]], expected: 1, label: "unit square" },
      { input: [[[0, 0], [5, 0], [5, 5], [0, 5]]], expected: 25, label: "5x5 square" },
      { input: [[[0, 0], [4, 0], [4, 4], [2, 2], [0, 4]]], expected: 12, label: "concave polygon" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 8-INTERMEDIATE-PLUS  (4 challenges)
  // ══════════════════════════════════════════════════════════
  {
    id: "geo-segment-intersection-check",
    title: "Do Two Segments Intersect",
    difficulty: "8-intermediate-plus",
    category: "Geometry",
    description:
      "Given two line segments (x1,y1)-(x2,y2) and (x3,y3)-(x4,y4), return true if they intersect (including at endpoints). Use the cross-product orientation method.",
    examples: [
      "segmentsIntersect(0,0,2,2, 0,2,2,0) => true",
    ],
    constraints: ["Segments have nonzero length"],
    functionName: "segmentsIntersect",
    starterCode: `function segmentsIntersect(x1, y1, x2, y2, x3, y3, x4, y4) {\n  // Your code here\n}`,
    testCases: [
      { input: [0, 0, 2, 2, 0, 2, 2, 0], expected: true, label: "X cross" },
      { input: [0, 0, 1, 1, 2, 2, 3, 3], expected: false, label: "collinear no overlap" },
      { input: [0, 0, 2, 0, 1, -1, 1, 1], expected: true, label: "T intersection" },
      { input: [0, 0, 1, 0, 2, 0, 3, 0], expected: false, label: "same line no overlap" },
      { input: [0, 0, 1, 1, 1, 1, 2, 2], expected: true, label: "endpoint touch" },
    ],
  },
  {
    id: "geo-convex-hull-containment",
    title: "Point Inside Convex Hull",
    difficulty: "8-intermediate-plus",
    category: "Geometry",
    description:
      "Given a set of 2D points and a query point, first compute the convex hull of the points, then determine if the query point is inside the convex hull. Return true or false.",
    examples: [
      "insideConvexHull([[0,0],[4,0],[4,4],[0,4],[2,2]], [1,1]) => true",
    ],
    constraints: ["3 <= points.length <= 100"],
    functionName: "insideConvexHull",
    starterCode: `function insideConvexHull(points, query) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 0], [4, 0], [4, 4], [0, 4], [2, 2]], [1, 1]], expected: true, label: "inside" },
      { input: [[[0, 0], [4, 0], [4, 4], [0, 4]], [5, 5]], expected: false, label: "outside" },
      { input: [[[0, 0], [4, 0], [4, 4], [0, 4]], [2, 0]], expected: true, label: "on boundary" },
      { input: [[[0, 0], [10, 0], [5, 10]], [5, 5]], expected: true, label: "inside triangle" },
    ],
  },
  {
    id: "geo-closest-point-on-segment",
    title: "Closest Point on Segment",
    difficulty: "8-intermediate-plus",
    category: "Geometry",
    description:
      "Given a line segment from (x1,y1) to (x2,y2) and a point (px,py), find the closest point on the segment to the given point. Return [cx, cy] rounded to 4 decimal places.",
    examples: [
      "closestOnSegment(0,0, 4,0, 2,3) => [2, 0]",
    ],
    constraints: ["Segment has nonzero length"],
    functionName: "closestOnSegment",
    starterCode: `function closestOnSegment(x1, y1, x2, y2, px, py) {\n  // Your code here\n}`,
    testCases: [
      { input: [0, 0, 4, 0, 2, 3], expected: [2, 0], label: "perpendicular foot" },
      { input: [0, 0, 4, 0, -1, 0], expected: [0, 0], label: "clamp to start" },
      { input: [0, 0, 4, 0, 5, 0], expected: [4, 0], label: "clamp to end" },
      { input: [0, 0, 4, 4, 0, 4], expected: [2, 2], label: "diagonal segment" },
    ],
  },
  {
    id: "geo-triangulate-polygon",
    title: "Ear Clipping Triangulation Count",
    difficulty: "8-intermediate-plus",
    category: "Geometry",
    description:
      "Given a simple polygon with n vertices, return the number of triangles produced by ear clipping triangulation. (For any simple polygon with n vertices, triangulation produces n-2 triangles.)",
    examples: [
      "triangulationCount(4) => 2",
      "triangulationCount(5) => 3",
    ],
    constraints: ["3 <= n <= 1000"],
    functionName: "triangulationCount",
    starterCode: `function triangulationCount(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [3], expected: 1, label: "triangle" },
      { input: [4], expected: 2, label: "quadrilateral" },
      { input: [5], expected: 3, label: "pentagon" },
      { input: [10], expected: 8, label: "decagon" },
      { input: [100], expected: 98, label: "100-gon" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 9-ADVANCED-MINUS  (4 challenges)
  // ══════════════════════════════════════════════════════════
  {
    id: "geo-convex-hull-graham",
    title: "Convex Hull (Graham Scan)",
    difficulty: "9-advanced-minus",
    category: "Geometry",
    description:
      "Implement the Graham Scan algorithm to compute the convex hull of a set of 2D points. Return the hull vertices in counter-clockwise order starting from the lowest (then leftmost) point.",
    examples: [
      "grahamScan([[0,0],[1,1],[2,0],[1,2],[0,2]]) => [[0,0],[2,0],[1,2],[0,2]]",
    ],
    constraints: ["3 <= points.length <= 1000"],
    functionName: "grahamScan",
    starterCode: `function grahamScan(points) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[0, 0], [1, 0], [2, 0], [2, 2], [0, 2], [1, 1]]],
        expected: [[0, 0], [2, 0], [2, 2], [0, 2]],
        label: "square with interior",
      },
      {
        input: [[[0, 0], [4, 0], [2, 3]]],
        expected: [[0, 0], [4, 0], [2, 3]],
        label: "triangle",
      },
      {
        input: [[[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1], [0, 2], [1, 2], [2, 2]]],
        expected: [[0, 0], [2, 0], [2, 2], [0, 2]],
        label: "grid 3x3",
      },
      {
        input: [[[0, 0], [3, 0], [3, 3], [0, 3], [1, 1], [2, 1]]],
        expected: [[0, 0], [3, 0], [3, 3], [0, 3]],
        label: "square with 2 inside",
      },
    ],
  },
  {
    id: "geo-line-sweep-intersections",
    title: "Count Segment Intersections (Brute Force)",
    difficulty: "9-advanced-minus",
    category: "Geometry",
    description:
      "Given an array of line segments, each defined as [[x1,y1],[x2,y2]], count the total number of pairs that intersect.",
    examples: [
      "countIntersections([[[0,0],[2,2]],[[0,2],[2,0]],[[3,0],[3,3]]]) => 1",
    ],
    constraints: ["1 <= segments.length <= 100"],
    functionName: "countIntersections",
    starterCode: `function countIntersections(segments) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[[0, 0], [2, 2]], [[0, 2], [2, 0]], [[3, 0], [3, 3]]]],
        expected: 1,
        label: "one crossing pair",
      },
      {
        input: [[[[0, 0], [4, 4]], [[0, 4], [4, 0]], [[0, 0], [4, 0]], [[0, 0], [0, 4]]]],
        expected: 5,
        label: "multiple crossings",
      },
      {
        input: [[[[0, 0], [1, 0]], [[2, 0], [3, 0]]]],
        expected: 0,
        label: "parallel no overlap",
      },
      {
        input: [[[[0, 0], [1, 1]]]],
        expected: 0,
        label: "single segment",
      },
    ],
  },
  {
    id: "geo-point-in-convex-polygon-binary",
    title: "Point in Convex Polygon (Binary Search)",
    difficulty: "9-advanced-minus",
    category: "Geometry",
    description:
      "Given a convex polygon (vertices in counter-clockwise order) and a query point, determine if the point is inside using binary search on the angle from the first vertex. Return true/false. This should be O(log n).",
    examples: [
      "pointInConvexPoly([[0,0],[4,0],[4,4],[0,4]], [2,2]) => true",
    ],
    constraints: ["3 <= vertices.length <= 10000"],
    functionName: "pointInConvexPoly",
    starterCode: `function pointInConvexPoly(polygon, point) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 0], [4, 0], [4, 4], [0, 4]], [2, 2]], expected: true, label: "center of square" },
      { input: [[[0, 0], [4, 0], [4, 4], [0, 4]], [5, 5]], expected: false, label: "outside" },
      { input: [[[0, 0], [6, 0], [3, 5]], [3, 2]], expected: true, label: "inside triangle" },
      { input: [[[0, 0], [6, 0], [3, 5]], [6, 5]], expected: false, label: "outside triangle" },
    ],
  },
  {
    id: "geo-nearest-point-voronoi",
    title: "Nearest Point (Voronoi Cell Membership)",
    difficulty: "9-advanced-minus",
    category: "Geometry",
    description:
      "Given an array of site points and a query point, return the index of the site that is closest to the query point. This is equivalent to determining which Voronoi cell the query belongs to. If multiple sites are equidistant, return the one with the smallest index.",
    examples: [
      "nearestSite([[0,0],[5,5],[10,0]], [1,1]) => 0",
    ],
    constraints: ["1 <= sites.length <= 1000"],
    functionName: "nearestSite",
    starterCode: `function nearestSite(sites, query) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 0], [5, 5], [10, 0]], [1, 1]], expected: 0, label: "closest to origin" },
      { input: [[[0, 0], [5, 5], [10, 0]], [9, 1]], expected: 2, label: "closest to (10,0)" },
      { input: [[[0, 0], [5, 5], [10, 0]], [5, 4]], expected: 1, label: "closest to (5,5)" },
      { input: [[[0, 0], [2, 0]], [1, 0]], expected: 0, label: "equidistant, smaller index" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 10-ADVANCED  (4 challenges)
  // ══════════════════════════════════════════════════════════
  {
    id: "geo-monotone-chain",
    title: "Convex Hull (Andrew's Monotone Chain)",
    difficulty: "10-advanced",
    category: "Geometry",
    description:
      "Implement Andrew's Monotone Chain algorithm for computing the convex hull. Return the hull vertices in counter-clockwise order starting from the bottom-most (then left-most) point. Do not include collinear points on the hull boundary.",
    examples: [
      "monotoneChain([[0,0],[1,0],[2,0],[2,2],[0,2],[1,1]]) => [[0,0],[2,0],[2,2],[0,2]]",
    ],
    constraints: ["3 <= points.length <= 10000"],
    functionName: "monotoneChain",
    starterCode: `function monotoneChain(points) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[0, 0], [1, 0], [2, 0], [2, 2], [0, 2], [1, 1]]],
        expected: [[0, 0], [2, 0], [2, 2], [0, 2]],
        label: "square with interior and collinear",
      },
      {
        input: [[[0, 0], [3, 0], [3, 3], [0, 3]]],
        expected: [[0, 0], [3, 0], [3, 3], [0, 3]],
        label: "perfect square",
      },
      {
        input: [[[1, 1], [2, 2], [3, 3], [0, 0], [4, 4], [0, 4], [4, 0]]],
        expected: [[0, 0], [4, 0], [4, 4], [0, 4]],
        label: "collinear on diagonal",
      },
      {
        input: [[[0, 0], [1, 1], [2, 0]]],
        expected: [[0, 0], [2, 0], [1, 1]],
        label: "simple triangle",
      },
    ],
  },
  {
    id: "geo-line-segment-polygon-intersect",
    title: "Segment-Polygon Intersection",
    difficulty: "10-advanced",
    category: "Geometry",
    description:
      "Given a simple polygon as [[x1,y1],...] and a line segment from [sx1,sy1] to [sx2,sy2], return true if the segment intersects any edge of the polygon or is partially/fully inside the polygon.",
    examples: [
      "segPolyIntersect([[0,0],[4,0],[4,4],[0,4]], [2,-1], [2,5]) => true",
    ],
    constraints: ["3 <= polygon.length <= 100"],
    functionName: "segPolyIntersect",
    starterCode: `function segPolyIntersect(polygon, p1, p2) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 0], [4, 0], [4, 4], [0, 4]], [2, -1], [2, 5]], expected: true, label: "through polygon" },
      { input: [[[0, 0], [4, 0], [4, 4], [0, 4]], [5, 5], [6, 6]], expected: false, label: "outside" },
      { input: [[[0, 0], [4, 0], [4, 4], [0, 4]], [1, 1], [3, 3]], expected: true, label: "fully inside" },
      { input: [[[0, 0], [4, 0], [4, 4], [0, 4]], [4, 0], [4, 4]], expected: true, label: "on edge" },
    ],
  },
  {
    id: "geo-simple-polygon-check",
    title: "Is Polygon Simple (No Self-Intersection)",
    difficulty: "10-advanced",
    category: "Geometry",
    description:
      "Given a polygon as [[x1,y1],[x2,y2],...], determine if it is simple (no edges cross each other except at shared vertices).",
    examples: [
      "isSimplePolygon([[0,0],[2,0],[2,2],[0,2]]) => true",
    ],
    constraints: ["3 <= vertices.length <= 100"],
    functionName: "isSimplePolygon",
    starterCode: `function isSimplePolygon(vertices) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 0], [2, 0], [2, 2], [0, 2]]], expected: true, label: "square" },
      { input: [[[0, 0], [2, 2], [2, 0], [0, 2]]], expected: false, label: "self-intersecting (bowtie)" },
      { input: [[[0, 0], [3, 0], [1, 2]]], expected: true, label: "triangle" },
      { input: [[[0, 0], [4, 0], [4, 4], [2, 1], [0, 4]]], expected: true, label: "concave simple" },
    ],
  },
  {
    id: "geo-polygon-winding-number",
    title: "Winding Number (Point in Polygon)",
    difficulty: "10-advanced",
    category: "Geometry",
    description:
      "Given a polygon and a point, compute the winding number of the polygon around the point. Return the winding number (0 means outside, non-zero means inside).",
    examples: [
      "windingNumber([[0,0],[4,0],[4,4],[0,4]], [2,2]) => 1",
    ],
    constraints: ["3 <= vertices.length <= 100"],
    functionName: "windingNumber",
    starterCode: `function windingNumber(polygon, point) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 0], [4, 0], [4, 4], [0, 4]], [2, 2]], expected: 1, label: "inside CCW" },
      { input: [[[0, 0], [4, 0], [4, 4], [0, 4]], [5, 5]], expected: 0, label: "outside" },
      { input: [[[0, 0], [0, 4], [4, 4], [4, 0]], [2, 2]], expected: -1, label: "inside CW" },
      { input: [[[0, 0], [4, 0], [4, 4], [0, 4]], [-1, -1]], expected: 0, label: "far outside" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 11-ADVANCED-PLUS  (4 challenges)
  // ══════════════════════════════════════════════════════════
  {
    id: "geo-smallest-bounding-box",
    title: "Smallest Axis-Aligned Bounding Box",
    difficulty: "11-advanced-plus",
    category: "Geometry",
    description:
      "Given a set of 2D points, find the smallest axis-aligned bounding box that contains all points. Return [minX, minY, maxX, maxY].",
    examples: [
      "boundingBox([[0,0],[3,4],[1,2],[-1,3]]) => [-1, 0, 3, 4]",
    ],
    constraints: ["1 <= points.length <= 10000"],
    functionName: "boundingBox",
    starterCode: `function boundingBox(points) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 0], [3, 4], [1, 2], [-1, 3]]], expected: [-1, 0, 3, 4], label: "mixed points" },
      { input: [[[5, 5]]], expected: [5, 5, 5, 5], label: "single point" },
      { input: [[[0, 0], [0, 0]]], expected: [0, 0, 0, 0], label: "duplicate" },
      { input: [[[-10, -20], [10, 20]]], expected: [-10, -20, 10, 20], label: "diagonal" },
    ],
  },
  {
    id: "geo-polygon-contains-polygon",
    title: "Polygon Contains Polygon",
    difficulty: "11-advanced-plus",
    category: "Geometry",
    description:
      "Given two polygons A and B (both as arrays of [x,y] vertices), return true if polygon A fully contains polygon B (all vertices of B are inside A and no edges of B cross edges of A).",
    examples: [
      "polyContainsPoly([[0,0],[10,0],[10,10],[0,10]], [[2,2],[8,2],[8,8],[2,8]]) => true",
    ],
    constraints: ["3 <= vertices.length <= 50"],
    functionName: "polyContainsPoly",
    starterCode: `function polyContainsPoly(polyA, polyB) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[0, 0], [10, 0], [10, 10], [0, 10]], [[2, 2], [8, 2], [8, 8], [2, 8]]],
        expected: true,
        label: "inner square",
      },
      {
        input: [[[0, 0], [10, 0], [10, 10], [0, 10]], [[5, 5], [15, 5], [15, 15], [5, 15]]],
        expected: false,
        label: "partially outside",
      },
      {
        input: [[[0, 0], [4, 0], [4, 4], [0, 4]], [[0, 0], [4, 0], [4, 4], [0, 4]]],
        expected: true,
        label: "identical",
      },
      {
        input: [[[0, 0], [4, 0], [4, 4], [0, 4]], [[5, 5], [6, 5], [6, 6], [5, 6]]],
        expected: false,
        label: "completely outside",
      },
    ],
  },
  {
    id: "geo-convex-polygon-intersection-area",
    title: "Area of Convex Polygon Intersection",
    difficulty: "11-advanced-plus",
    category: "Geometry",
    description:
      "Given two convex polygons (vertices in counter-clockwise order), compute the area of their intersection. Return the area rounded to 4 decimal places. Use the Sutherland-Hodgman clipping algorithm.",
    examples: [
      "convexIntersectionArea([[0,0],[4,0],[4,4],[0,4]], [[2,2],[6,2],[6,6],[2,6]]) => 4",
    ],
    constraints: ["3 <= vertices.length <= 50"],
    functionName: "convexIntersectionArea",
    starterCode: `function convexIntersectionArea(poly1, poly2) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[0, 0], [4, 0], [4, 4], [0, 4]], [[2, 2], [6, 2], [6, 6], [2, 6]]],
        expected: 4,
        label: "overlapping squares",
      },
      {
        input: [[[0, 0], [4, 0], [4, 4], [0, 4]], [[5, 5], [9, 5], [9, 9], [5, 9]]],
        expected: 0,
        label: "no overlap",
      },
      {
        input: [[[0, 0], [4, 0], [4, 4], [0, 4]], [[1, 1], [3, 1], [3, 3], [1, 3]]],
        expected: 4,
        label: "one inside other",
      },
      {
        input: [[[0, 0], [4, 0], [4, 4], [0, 4]], [[0, 0], [4, 0], [4, 4], [0, 4]]],
        expected: 16,
        label: "identical",
      },
    ],
  },
  {
    id: "geo-minimum-bounding-circle-brute",
    title: "Minimum Bounding Circle (Brute Force)",
    difficulty: "11-advanced-plus",
    category: "Geometry",
    description:
      "Given a set of 2D points, find the minimum enclosing circle. Return [cx, cy, r] rounded to 4 decimal places. For the brute force approach: the minimum enclosing circle is either defined by 2 points (diameter) or 3 points (circumscribed).",
    examples: [
      "minBoundingCircle([[0,0],[4,0],[2,2]]) => [2, 0.5, 2.0616]",
    ],
    constraints: ["1 <= points.length <= 20"],
    functionName: "minBoundingCircle",
    starterCode: `function minBoundingCircle(points) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 0], [4, 0]]], expected: [2, 0, 2], label: "two points" },
      { input: [[[0, 0], [0, 4], [4, 0], [4, 4]]], expected: [2, 2, 2.8284], label: "square" },
      { input: [[[0, 0]]], expected: [0, 0, 0], label: "single point" },
      { input: [[[0, 0], [2, 0], [1, 1]]], expected: [1, 0, 1], label: "triangle on diameter" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 12-PROFICIENT  (4 challenges)
  // ══════════════════════════════════════════════════════════
  {
    id: "geo-polygon-clip-rect",
    title: "Clip Polygon to Rectangle (Sutherland-Hodgman)",
    difficulty: "12-proficient",
    category: "Geometry",
    description:
      "Given a polygon and an axis-aligned clipping rectangle [xmin, ymin, xmax, ymax], clip the polygon to the rectangle using the Sutherland-Hodgman algorithm. Return the clipped polygon vertices (in order). Round coordinates to 4 decimal places.",
    examples: [
      "clipPolygon([[-1,-1],[5,-1],[5,5],[-1,5]], [0,0,4,4]) => [[0,0],[4,0],[4,4],[0,4]]",
    ],
    constraints: ["3 <= polygon.length <= 50"],
    functionName: "clipPolygon",
    starterCode: `function clipPolygon(polygon, rect) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[-1, -1], [5, -1], [5, 5], [-1, 5]], [0, 0, 4, 4]],
        expected: [[0, 0], [4, 0], [4, 4], [0, 4]],
        label: "clip large to small",
      },
      {
        input: [[[1, 1], [3, 1], [3, 3], [1, 3]], [0, 0, 4, 4]],
        expected: [[1, 1], [3, 1], [3, 3], [1, 3]],
        label: "fully inside",
      },
      {
        input: [[[5, 5], [6, 5], [6, 6], [5, 6]], [0, 0, 4, 4]],
        expected: [],
        label: "fully outside",
      },
      {
        input: [[[-1, 1], [5, 1], [5, 3], [-1, 3]], [0, 0, 4, 4]],
        expected: [[0, 1], [4, 1], [4, 3], [0, 3]],
        label: "horizontal strip clip",
      },
    ],
  },
  {
    id: "geo-tangent-lines-circle",
    title: "Tangent Lines to Circle from Point",
    difficulty: "12-proficient",
    category: "Geometry",
    description:
      "Given a circle with center (cx, cy) and radius r, and an external point (px, py), find the two tangent points on the circle. Return [[tx1,ty1],[tx2,ty2]] sorted by x then y, rounded to 4 decimal places. If the point is on the circle return one tangent point. If inside, return empty array.",
    examples: [
      "tangentPoints(0, 0, 1, 2, 0) => [result with two tangent points]",
    ],
    constraints: ["r > 0"],
    functionName: "tangentPoints",
    starterCode: `function tangentPoints(cx, cy, r, px, py) {\n  // Your code here\n}`,
    testCases: [
      { input: [0, 0, 1, 2, 0], expected: [[0.5, 0.866], [0.5, -0.866]], label: "right of unit circle" },
      { input: [0, 0, 1, 0, 0], expected: [], label: "point at center" },
      { input: [0, 0, 1, 1, 0], expected: [[1, 0]], label: "point on circle" },
      { input: [0, 0, 5, 10, 0], expected: [[2.5, 4.3301], [2.5, -4.3301]], label: "larger circle" },
    ],
  },
  {
    id: "geo-half-plane-intersection",
    title: "Half-Plane Intersection Check",
    difficulty: "12-proficient",
    category: "Geometry",
    description:
      "Given a set of half-planes, each defined as [a, b, c] representing ax + by <= c, and a query point [px, py], return true if the point satisfies ALL half-plane constraints (i.e., is in the intersection of all half-planes).",
    examples: [
      "inHalfPlanes([[1,0,5],[0,1,5],[-1,0,0],[0,-1,0]], [2,2]) => true",
    ],
    constraints: ["1 <= halfPlanes.length <= 100"],
    functionName: "inHalfPlanes",
    starterCode: `function inHalfPlanes(halfPlanes, point) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 0, 5], [0, 1, 5], [-1, 0, 0], [0, -1, 0]], [2, 2]], expected: true, label: "inside box" },
      { input: [[[1, 0, 5], [0, 1, 5], [-1, 0, 0], [0, -1, 0]], [6, 2]], expected: false, label: "outside x" },
      { input: [[[1, 0, 5]], [3, 100]], expected: true, label: "single plane satisfied" },
      { input: [[[1, 0, 5], [-1, 0, -6]], [5, 0]], expected: false, label: "impossible planes" },
    ],
  },
  {
    id: "geo-circumscribed-circle",
    title: "Circumscribed Circle of Triangle",
    difficulty: "12-proficient",
    category: "Geometry",
    description:
      "Given three non-collinear points forming a triangle, find the circumscribed circle (circumcircle). Return [cx, cy, r] rounded to 4 decimal places.",
    examples: [
      "circumcircle(0, 0, 4, 0, 2, 3) => [2, 0.8333, 2.1667]",
    ],
    constraints: ["Points are not collinear"],
    functionName: "circumcircle",
    starterCode: `function circumcircle(x1, y1, x2, y2, x3, y3) {\n  // Your code here\n}`,
    testCases: [
      { input: [0, 0, 4, 0, 0, 4], expected: [2, 2, 2.8284], label: "right triangle" },
      { input: [0, 0, 2, 0, 1, 1], expected: [1, 0, 1], label: "isoceles" },
      { input: [-1, 0, 1, 0, 0, 1], expected: [0, 0, 1], label: "on unit circle" },
      { input: [0, 0, 6, 0, 3, 4], expected: [3, 0.875, 3.125], label: "scalene" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 13-EXPERT-MINUS  (4 challenges)
  // ══════════════════════════════════════════════════════════
  {
    id: "geo-rotating-calipers-diameter",
    title: "Rotating Calipers (Convex Hull Diameter)",
    difficulty: "13-expert-minus",
    category: "Geometry",
    description:
      "Given a set of 2D points, find the diameter of the point set (maximum distance between any two points) using the rotating calipers technique on the convex hull. Return the diameter rounded to 4 decimal places.",
    examples: [
      "hullDiameter([[0,0],[3,0],[3,4],[0,4]]) => 5",
    ],
    constraints: ["2 <= points.length <= 10000"],
    functionName: "hullDiameter",
    starterCode: `function hullDiameter(points) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 0], [3, 0], [3, 4], [0, 4]]], expected: 5, label: "3-4-5 diagonal" },
      { input: [[[0, 0], [1, 0]]], expected: 1, label: "two points" },
      { input: [[[0, 0], [4, 0], [2, 3], [1, 1]]], expected: 5, label: "with interior point" },
      { input: [[[0, 0], [10, 0], [5, 1]]], expected: 10, label: "wide triangle" },
    ],
  },
  {
    id: "geo-min-enclosing-circle-welzl",
    title: "Minimum Enclosing Circle (Welzl's Algorithm)",
    difficulty: "13-expert-minus",
    category: "Geometry",
    description:
      "Implement Welzl's randomized algorithm for finding the minimum enclosing circle. Return [cx, cy, r] rounded to 4 decimal places.",
    examples: [
      "welzlCircle([[0,0],[4,0],[0,4],[4,4]]) => [2, 2, 2.8284]",
    ],
    constraints: ["1 <= points.length <= 1000"],
    functionName: "welzlCircle",
    starterCode: `function welzlCircle(points) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 0], [4, 0], [0, 4], [4, 4]]], expected: [2, 2, 2.8284], label: "square" },
      { input: [[[0, 0], [6, 0], [3, 0]]], expected: [3, 0, 3], label: "collinear" },
      { input: [[[1, 1]]], expected: [1, 1, 0], label: "single point" },
      { input: [[[0, 0], [1, 0], [0, 1]]], expected: [0.5, 0.5, 0.7071], label: "right triangle" },
    ],
  },
  {
    id: "geo-polygon-offset",
    title: "Polygon Inward Offset",
    difficulty: "13-expert-minus",
    category: "Geometry",
    description:
      "Given a convex polygon (CCW order) and an offset distance d, compute the inward offset polygon. Each edge moves inward by distance d. Return the new polygon vertices rounded to 4 decimal places, or an empty array if the polygon shrinks to nothing.",
    examples: [
      "offsetPolygon([[0,0],[10,0],[10,10],[0,10]], 2) => [[2,2],[8,2],[8,8],[2,8]]",
    ],
    constraints: ["3 <= vertices.length <= 20", "d >= 0"],
    functionName: "offsetPolygon",
    starterCode: `function offsetPolygon(polygon, d) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[0, 0], [10, 0], [10, 10], [0, 10]], 2],
        expected: [[2, 2], [8, 2], [8, 8], [2, 8]],
        label: "square offset 2",
      },
      {
        input: [[[0, 0], [10, 0], [10, 10], [0, 10]], 0],
        expected: [[0, 0], [10, 0], [10, 10], [0, 10]],
        label: "no offset",
      },
      {
        input: [[[0, 0], [10, 0], [10, 10], [0, 10]], 6],
        expected: [],
        label: "shrinks to nothing",
      },
      {
        input: [[[0, 0], [10, 0], [10, 10], [0, 10]], 5],
        expected: [[5, 5], [5, 5], [5, 5], [5, 5]],
        label: "shrinks to point",
      },
    ],
  },
  {
    id: "geo-minkowski-difference",
    title: "GJK Collision Detection (Simplified)",
    difficulty: "13-expert-minus",
    category: "Geometry",
    description:
      "Given two convex polygons A and B (as arrays of [x,y] vertices), determine if they overlap using a simplified approach: check if any vertex of A is inside B, any vertex of B is inside A, or any edge of A intersects any edge of B. Return true if they collide.",
    examples: [
      "gjkCollide([[0,0],[4,0],[4,4],[0,4]], [[3,3],[7,3],[7,7],[3,7]]) => true",
    ],
    constraints: ["3 <= vertices.length <= 50"],
    functionName: "gjkCollide",
    starterCode: `function gjkCollide(polyA, polyB) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[0, 0], [4, 0], [4, 4], [0, 4]], [[3, 3], [7, 3], [7, 7], [3, 7]]],
        expected: true,
        label: "overlapping",
      },
      {
        input: [[[0, 0], [2, 0], [2, 2], [0, 2]], [[5, 5], [7, 5], [7, 7], [5, 7]]],
        expected: false,
        label: "separated",
      },
      {
        input: [[[0, 0], [4, 0], [4, 4], [0, 4]], [[1, 1], [3, 1], [3, 3], [1, 3]]],
        expected: true,
        label: "contained",
      },
      {
        input: [[[0, 0], [2, 0], [2, 2], [0, 2]], [[2, 0], [4, 0], [4, 2], [2, 2]]],
        expected: true,
        label: "edge touching",
      },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 14-EXPERT  (4 challenges)
  // ══════════════════════════════════════════════════════════
  {
    id: "geo-sweep-line-closest-pair",
    title: "Closest Pair (Divide and Conquer)",
    difficulty: "14-expert",
    category: "Geometry",
    description:
      "Find the closest pair of points using the divide-and-conquer algorithm in O(n log n). Return the distance rounded to 4 decimal places.",
    examples: [
      "closestPairDC([[0,0],[3,4],[1,1],[5,2],[8,8]]) => 1.4142",
    ],
    constraints: ["2 <= points.length <= 100000"],
    functionName: "closestPairDC",
    starterCode: `function closestPairDC(points) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 0], [3, 4], [1, 1], [5, 2], [8, 8]]], expected: 1.4142, label: "5 points" },
      { input: [[[0, 0], [1, 0]]], expected: 1, label: "two points" },
      { input: [[[0, 0], [10, 10], [10, 0], [0, 10], [5, 5]]], expected: 7.0711, label: "5 points symmetric" },
      { input: [[[0, 0], [0, 1], [0, 2], [0, 3]]], expected: 1, label: "collinear" },
    ],
  },
  {
    id: "geo-delaunay-check",
    title: "Delaunay Condition Check",
    difficulty: "14-expert",
    category: "Geometry",
    description:
      "Given four points forming two adjacent triangles sharing an edge, check the Delaunay condition. Points A, B, C form a triangle and D is the point across the shared edge BC. Return true if the triangulation satisfies the Delaunay condition (D is outside the circumcircle of triangle ABC).",
    examples: [
      "isDelaunay([0,0], [4,0], [2,3], [2,-1]) => true",
    ],
    constraints: ["Points are not degenerate"],
    functionName: "isDelaunay",
    starterCode: `function isDelaunay(A, B, C, D) {\n  // Your code here\n}`,
    testCases: [
      { input: [[0, 0], [4, 0], [2, 3], [2, -1]], expected: true, label: "D outside circumcircle" },
      { input: [[0, 0], [4, 0], [2, 1], [2, -0.5]], expected: false, label: "D inside circumcircle" },
      { input: [[0, 0], [1, 0], [0, 1], [1, 1]], expected: true, label: "square diagonal" },
      { input: [[0, 0], [10, 0], [5, 1], [5, -0.1]], expected: false, label: "flat triangle" },
    ],
  },
  {
    id: "geo-rotating-calipers-min-width",
    title: "Minimum Width of Point Set",
    difficulty: "14-expert",
    category: "Geometry",
    description:
      "Given a set of 2D points, find the minimum width (the minimum distance between two parallel lines that enclose all points). This uses rotating calipers on the convex hull. Return the width rounded to 4 decimal places.",
    examples: [
      "minWidth([[0,0],[4,0],[4,1],[0,1]]) => 1",
    ],
    constraints: ["2 <= points.length <= 10000"],
    functionName: "minWidth",
    starterCode: `function minWidth(points) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 0], [4, 0], [4, 1], [0, 1]]], expected: 1, label: "thin rectangle" },
      { input: [[[0, 0], [4, 0], [4, 4], [0, 4]]], expected: 4, label: "square" },
      { input: [[[0, 0], [10, 0], [5, 1]]], expected: 0.9806, label: "flat triangle" },
      { input: [[[0, 0], [1, 0]]], expected: 0, label: "two points (line)" },
    ],
  },
  {
    id: "geo-polygon-union-area",
    title: "Area of Union of Rectangles",
    difficulty: "14-expert",
    category: "Geometry",
    description:
      "Given an array of axis-aligned rectangles, each as [x1, y1, x2, y2], compute the total area of their union (no double-counting overlapping regions).",
    examples: [
      "rectUnionArea([[0,0,2,2],[1,1,3,3]]) => 7",
    ],
    constraints: ["1 <= rectangles.length <= 100"],
    functionName: "rectUnionArea",
    starterCode: `function rectUnionArea(rects) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 0, 2, 2], [1, 1, 3, 3]]], expected: 7, label: "two overlapping" },
      { input: [[[0, 0, 1, 1]]], expected: 1, label: "single" },
      { input: [[[0, 0, 2, 2], [0, 0, 2, 2]]], expected: 4, label: "identical" },
      { input: [[[0, 0, 1, 1], [2, 2, 3, 3], [4, 4, 5, 5]]], expected: 3, label: "no overlap" },
      { input: [[[0, 0, 3, 3], [1, 1, 4, 4], [2, 2, 5, 5]]], expected: 19, label: "three cascading" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 15-EXPERT-PLUS  (4 challenges)
  // ══════════════════════════════════════════════════════════
  {
    id: "geo-minkowski-sum-convex",
    title: "Minkowski Sum of Convex Polygons",
    difficulty: "15-expert-plus",
    category: "Geometry",
    description:
      "Compute the Minkowski sum of two convex polygons. Both polygons are given as arrays of [x,y] vertices in counter-clockwise order. Return the resulting convex polygon vertices in counter-clockwise order, starting from the bottom-most (then left-most) vertex. Round to 4 decimal places.",
    examples: [
      "minkowskiSum([[0,0],[1,0],[1,1],[0,1]], [[0,0],[1,0],[0,1]]) => [[0,0],[2,0],[2,1],[1,2],[0,2],[0,1]]",
    ],
    constraints: ["3 <= vertices.length <= 50"],
    functionName: "minkowskiSum",
    starterCode: `function minkowskiSum(P, Q) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[0, 0], [2, 0], [2, 2], [0, 2]], [[0, 0], [1, 0], [1, 1], [0, 1]]],
        expected: [[0, 0], [3, 0], [3, 3], [0, 3]],
        label: "two squares",
      },
      {
        input: [[[0, 0], [1, 0], [0, 1]], [[0, 0], [1, 0], [0, 1]]],
        expected: [[0, 0], [2, 0], [1, 1], [0, 2]],
        label: "two triangles",
      },
      {
        input: [[[0, 0], [4, 0], [4, 4], [0, 4]], [[0, 0], [0, 0], [0, 0]]],
        expected: [[0, 0], [4, 0], [4, 4], [0, 4]],
        label: "sum with degenerate point",
      },
      {
        input: [[[0, 0], [2, 0], [2, 1], [0, 1]], [[0, 0], [1, 0], [1, 1], [0, 1]]],
        expected: [[0, 0], [3, 0], [3, 2], [0, 2]],
        label: "rectangle + square",
      },
    ],
  },
  {
    id: "geo-visibility-from-point",
    title: "Visibility Polygon (Simple)",
    difficulty: "15-expert-plus",
    category: "Geometry",
    description:
      "Given a simple polygon (the boundary/room) and a viewpoint inside it, compute the area of the polygon that is visible from the viewpoint. For this simplified version, since the room is a convex polygon and there are no obstacles, the visible area equals the polygon area. Return the visible area rounded to 4 decimal places.",
    examples: [
      "visibleArea([[0,0],[10,0],[10,10],[0,10]], [5,5]) => 100",
    ],
    constraints: ["Polygon is convex", "Viewpoint is inside the polygon"],
    functionName: "visibleArea",
    starterCode: `function visibleArea(polygon, viewpoint) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 0], [10, 0], [10, 10], [0, 10]], [5, 5]], expected: 100, label: "square center" },
      { input: [[[0, 0], [6, 0], [3, 4]], [3, 2]], expected: 12, label: "triangle" },
      { input: [[[0, 0], [4, 0], [4, 3], [0, 3]], [2, 1]], expected: 12, label: "rectangle" },
      { input: [[[0, 0], [8, 0], [8, 8], [0, 8]], [1, 1]], expected: 64, label: "corner-ish view" },
    ],
  },
  {
    id: "geo-art-gallery-bound",
    title: "Art Gallery Problem (Upper Bound)",
    difficulty: "15-expert-plus",
    category: "Geometry",
    description:
      "Given a simple polygon with n vertices, return the maximum number of guards needed to cover the entire interior according to Chvatal's art gallery theorem: floor(n/3) guards are always sufficient and sometimes necessary.",
    examples: [
      "artGalleryGuards(6) => 2",
      "artGalleryGuards(12) => 4",
    ],
    constraints: ["3 <= n <= 10000"],
    functionName: "artGalleryGuards",
    starterCode: `function artGalleryGuards(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [3], expected: 1, label: "triangle" },
      { input: [4], expected: 1, label: "quadrilateral" },
      { input: [6], expected: 2, label: "hexagon" },
      { input: [12], expected: 4, label: "12-gon" },
      { input: [100], expected: 33, label: "100-gon" },
    ],
  },
  {
    id: "geo-separating-axis",
    title: "Separating Axis Theorem",
    difficulty: "15-expert-plus",
    category: "Geometry",
    description:
      "Implement the Separating Axis Theorem (SAT) to detect collision between two convex polygons. Return true if they overlap (including touching). Test all edge normals of both polygons as potential separating axes.",
    examples: [
      "satCollision([[0,0],[4,0],[4,4],[0,4]], [[3,3],[7,3],[7,7],[3,7]]) => true",
    ],
    constraints: ["3 <= vertices.length <= 20"],
    functionName: "satCollision",
    starterCode: `function satCollision(polyA, polyB) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[0, 0], [4, 0], [4, 4], [0, 4]], [[3, 3], [7, 3], [7, 7], [3, 7]]],
        expected: true,
        label: "overlapping",
      },
      {
        input: [[[0, 0], [2, 0], [2, 2], [0, 2]], [[5, 0], [7, 0], [7, 2], [5, 2]]],
        expected: false,
        label: "separated",
      },
      {
        input: [[[0, 0], [2, 0], [2, 2], [0, 2]], [[2, 0], [4, 0], [4, 2], [2, 2]]],
        expected: true,
        label: "edge touching",
      },
      {
        input: [[[0, 0], [3, 0], [1.5, 3]], [[1, 1], [2, 1], [1.5, 2]]],
        expected: true,
        label: "triangle inside triangle",
      },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 16-MASTER-MINUS  (4 challenges)
  // ══════════════════════════════════════════════════════════
  {
    id: "geo-delaunay-triangulation-simple",
    title: "Delaunay Triangulation (Incremental)",
    difficulty: "16-master-minus",
    category: "Geometry",
    description:
      "Given a set of 2D points, compute the Delaunay triangulation. Return an array of triangles, where each triangle is an array of 3 indices into the original points array. Each triangle's indices should be sorted ascending, and the array of triangles should be sorted lexicographically.",
    examples: [
      "delaunay([[0,0],[4,0],[2,3],[2,1]]) => [[0,1,3],[0,2,3],[1,2,3]]",
    ],
    constraints: ["3 <= points.length <= 20"],
    functionName: "delaunay",
    starterCode: `function delaunay(points) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[0, 0], [4, 0], [0, 4], [4, 4]]],
        expected: [[0, 1, 3], [0, 2, 3]],
        label: "square (2 triangles)",
      },
      {
        input: [[[0, 0], [4, 0], [2, 3]]],
        expected: [[0, 1, 2]],
        label: "triangle",
      },
      {
        input: [[[0, 0], [2, 0], [4, 0], [1, 2], [3, 2]]],
        expected: [[0, 1, 3], [1, 2, 4], [1, 3, 4]],
        label: "five points",
      },
      {
        input: [[[0, 0], [6, 0], [6, 6], [0, 6], [3, 3]]],
        expected: [[0, 1, 4], [0, 3, 4], [1, 2, 4], [2, 3, 4]],
        label: "square with center",
      },
    ],
  },
  {
    id: "geo-boolean-intersection-convex",
    title: "Boolean Intersection of Convex Polygons",
    difficulty: "16-master-minus",
    category: "Geometry",
    description:
      "Compute the intersection polygon of two convex polygons using the Sutherland-Hodgman algorithm. Return the vertices of the intersection polygon in counter-clockwise order, with coordinates rounded to 4 decimal places. Return empty array if no intersection.",
    examples: [
      "boolIntersection([[0,0],[4,0],[4,4],[0,4]], [[2,2],[6,2],[6,6],[2,6]]) => [[2,2],[4,2],[4,4],[2,4]]",
    ],
    constraints: ["3 <= vertices.length <= 50"],
    functionName: "boolIntersection",
    starterCode: `function boolIntersection(poly1, poly2) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[0, 0], [4, 0], [4, 4], [0, 4]], [[2, 2], [6, 2], [6, 6], [2, 6]]],
        expected: [[2, 2], [4, 2], [4, 4], [2, 4]],
        label: "overlapping squares",
      },
      {
        input: [[[0, 0], [4, 0], [4, 4], [0, 4]], [[5, 5], [9, 5], [9, 9], [5, 9]]],
        expected: [],
        label: "no intersection",
      },
      {
        input: [[[0, 0], [4, 0], [4, 4], [0, 4]], [[1, 1], [3, 1], [3, 3], [1, 3]]],
        expected: [[1, 1], [3, 1], [3, 3], [1, 3]],
        label: "fully contained",
      },
      {
        input: [[[0, 0], [4, 0], [4, 4], [0, 4]], [[0, 0], [4, 0], [4, 4], [0, 4]]],
        expected: [[0, 0], [4, 0], [4, 4], [0, 4]],
        label: "identical",
      },
    ],
  },
  {
    id: "geo-sweep-line-rect-perimeter",
    title: "Perimeter of Union of Rectangles",
    difficulty: "16-master-minus",
    category: "Geometry",
    description:
      "Given an array of axis-aligned rectangles, each as [x1, y1, x2, y2], compute the perimeter of their union.",
    examples: [
      "rectUnionPerimeter([[0,0,2,2]]) => 8",
    ],
    constraints: ["1 <= rectangles.length <= 50"],
    functionName: "rectUnionPerimeter",
    starterCode: `function rectUnionPerimeter(rects) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 0, 2, 2]]], expected: 8, label: "single rect" },
      { input: [[[0, 0, 2, 2], [1, 1, 3, 3]]], expected: 14, label: "two overlapping" },
      { input: [[[0, 0, 1, 1], [2, 0, 3, 1]]], expected: 8, label: "two separate" },
      { input: [[[0, 0, 4, 4], [1, 1, 3, 3]]], expected: 16, label: "one inside" },
    ],
  },
  {
    id: "geo-convex-layers",
    title: "Convex Layers (Onion Peeling)",
    difficulty: "16-master-minus",
    category: "Geometry",
    description:
      "Given a set of 2D points, compute the number of convex layers (onion peeling). Repeatedly compute the convex hull, remove those points, and repeat until no points remain. Return the number of layers.",
    examples: [
      "convexLayers([[0,0],[4,0],[4,4],[0,4],[2,2]]) => 2",
    ],
    constraints: ["1 <= points.length <= 100"],
    functionName: "convexLayers",
    starterCode: `function convexLayers(points) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 0], [4, 0], [4, 4], [0, 4], [2, 2]]], expected: 2, label: "square + center" },
      { input: [[[0, 0], [1, 0], [2, 0]]], expected: 1, label: "collinear" },
      { input: [[[0, 0], [10, 0], [10, 10], [0, 10], [3, 3], [7, 7], [5, 5]]], expected: 3, label: "3 layers" },
      { input: [[[1, 1]]], expected: 1, label: "single point" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 17-MASTER  (4 challenges)
  // ══════════════════════════════════════════════════════════
  {
    id: "geo-motion-planning-simple",
    title: "Motion Planning (Point Robot, Simple Obstacles)",
    difficulty: "17-master",
    category: "Geometry",
    description:
      "Given a set of axis-aligned rectangular obstacles, a start point and an end point, determine if there exists a straight-line path from start to end that does not pass through any obstacle. Return true if the straight-line path is clear.",
    examples: [
      "straightPathClear([[2,2,4,4]], [0,0], [6,6]) => false",
    ],
    constraints: ["0 <= obstacles.length <= 50"],
    functionName: "straightPathClear",
    starterCode: `function straightPathClear(obstacles, start, end) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[2, 2, 4, 4]], [0, 0], [6, 6]], expected: false, label: "blocked" },
      { input: [[[2, 2, 4, 4]], [0, 0], [1, 5]], expected: true, label: "clear path" },
      { input: [[], [0, 0], [10, 10]], expected: true, label: "no obstacles" },
      { input: [[[0, 0, 10, 10]], [5, 5], [5, 5]], expected: false, label: "start inside obstacle" },
      { input: [[[2, 0, 3, 10]], [0, 5], [5, 5]], expected: false, label: "wall blocking" },
    ],
  },
  {
    id: "geo-geometric-hashing",
    title: "Geometric Hashing (Point Pattern Matching)",
    difficulty: "17-master",
    category: "Geometry",
    description:
      "Given a model set of 2D points and a scene set of 2D points (which may contain the model as a translated subset), find the translation vector [tx, ty] such that each model point + [tx,ty] matches a scene point. Return [tx, ty] or null if no match exists. Points match if distance < 0.01.",
    examples: [
      "findTranslation([[0,0],[1,0],[0,1]], [[5,5],[6,5],[5,6],[10,10]]) => [5, 5]",
    ],
    constraints: ["1 <= model.length <= 20", "model.length <= scene.length <= 100"],
    functionName: "findTranslation",
    starterCode: `function findTranslation(model, scene) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[0, 0], [1, 0], [0, 1]], [[5, 5], [6, 5], [5, 6], [10, 10]]],
        expected: [5, 5],
        label: "simple translation",
      },
      {
        input: [[[0, 0], [1, 1]], [[3, 3], [4, 4]]],
        expected: [3, 3],
        label: "diagonal",
      },
      {
        input: [[[0, 0], [1, 0]], [[5, 5], [6, 6]]],
        expected: null,
        label: "no match",
      },
      {
        input: [[[0, 0]], [[7, 3]]],
        expected: [7, 3],
        label: "single point",
      },
    ],
  },
  {
    id: "geo-power-of-point",
    title: "Power of a Point (Multiple Circles)",
    difficulty: "17-master",
    category: "Geometry",
    description:
      "Given an array of circles, each as [cx, cy, r], and a query point [px, py], compute the power of the point with respect to each circle. The power is d^2 - r^2 where d is the distance from the point to the circle center. Return an array of powers rounded to 4 decimal places. Positive means outside, negative means inside, zero means on the circle.",
    examples: [
      "powerOfPoint([[0,0,5],[10,0,3]], [6,0]) => [11, -7]",
    ],
    constraints: ["1 <= circles.length <= 100"],
    functionName: "powerOfPoint",
    starterCode: `function powerOfPoint(circles, point) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 0, 5], [10, 0, 3]], [6, 0]], expected: [11, 7], label: "two circles" },
      { input: [[[0, 0, 5]], [3, 4]], expected: [0], label: "on circle" },
      { input: [[[0, 0, 5]], [0, 0]], expected: [-25], label: "at center" },
      { input: [[[0, 0, 1], [5, 0, 1], [10, 0, 1]], [5, 0]], expected: [24, -1, 24], label: "three circles" },
    ],
  },
  {
    id: "geo-polygon-decomposition-count",
    title: "Convex Decomposition Count",
    difficulty: "17-master",
    category: "Geometry",
    description:
      "Given a simple polygon with n vertices and r reflex (concave) vertices, compute a lower bound on the minimum number of convex pieces needed to decompose it. The answer is max(1, r+1) for the worst case, but a tighter bound for a polygon with r reflex vertices is ceil(r/2)+1 when using diagonal cuts. For this problem, return r + 1 as the upper bound on convex pieces needed.",
    examples: [
      "convexDecompCount(0) => 1",
      "convexDecompCount(3) => 4",
    ],
    constraints: ["0 <= reflexVertices <= 100"],
    functionName: "convexDecompCount",
    starterCode: `function convexDecompCount(reflexVertices) {\n  // Your code here\n}`,
    testCases: [
      { input: [0], expected: 1, label: "convex polygon" },
      { input: [1], expected: 2, label: "1 reflex" },
      { input: [3], expected: 4, label: "3 reflex" },
      { input: [10], expected: 11, label: "10 reflex" },
      { input: [0], expected: 1, label: "already convex" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 18-MASTER-PLUS  (4 challenges)
  // ══════════════════════════════════════════════════════════
  {
    id: "geo-boolean-union-convex",
    title: "Boolean Union of Convex Polygons (Area)",
    difficulty: "18-master-plus",
    category: "Geometry",
    description:
      "Given two convex polygons, compute the area of their union. Use inclusion-exclusion: area(A) + area(B) - area(A intersect B). Return the area rounded to 4 decimal places.",
    examples: [
      "convexUnionArea([[0,0],[4,0],[4,4],[0,4]], [[2,2],[6,2],[6,6],[2,6]]) => 28",
    ],
    constraints: ["3 <= vertices.length <= 50"],
    functionName: "convexUnionArea",
    starterCode: `function convexUnionArea(poly1, poly2) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[0, 0], [4, 0], [4, 4], [0, 4]], [[2, 2], [6, 2], [6, 6], [2, 6]]],
        expected: 28,
        label: "overlapping squares",
      },
      {
        input: [[[0, 0], [4, 0], [4, 4], [0, 4]], [[5, 5], [9, 5], [9, 9], [5, 9]]],
        expected: 32,
        label: "no overlap",
      },
      {
        input: [[[0, 0], [4, 0], [4, 4], [0, 4]], [[1, 1], [3, 1], [3, 3], [1, 3]]],
        expected: 16,
        label: "contained",
      },
      {
        input: [[[0, 0], [4, 0], [4, 4], [0, 4]], [[0, 0], [4, 0], [4, 4], [0, 4]]],
        expected: 16,
        label: "identical",
      },
    ],
  },
  {
    id: "geo-visibility-graph-edges",
    title: "Visibility Graph Edge Count",
    difficulty: "18-master-plus",
    category: "Geometry",
    description:
      "Given a set of polygonal obstacles (each as an array of vertices) and two special points (start and end), compute how many edges the visibility graph has. An edge exists between two vertices if the line segment between them does not pass through the interior of any obstacle. Include edges between start/end and all visible obstacle vertices.",
    examples: [
      "visGraphEdges([[[2,1],[4,1],[4,3],[2,3]]], [0,2], [6,2]) => expected count",
    ],
    constraints: ["0 <= obstacles.length <= 5", "Each obstacle has 3-10 vertices"],
    functionName: "visGraphEdges",
    starterCode: `function visGraphEdges(obstacles, start, end) {\n  // Your code here\n}`,
    testCases: [
      { input: [[], [0, 0], [10, 10]], expected: 1, label: "no obstacles" },
      { input: [[[[2, 0], [4, 0], [4, 4], [2, 4]]], [0, 2], [6, 2]], expected: 9, label: "one box" },
      { input: [[[[1, 1], [3, 1], [2, 3]]], [0, 0], [4, 0]], expected: 8, label: "one triangle" },
      { input: [[[[2, 2], [4, 2], [4, 4], [2, 4]]], [3, 3], [5, 5]], expected: 7, label: "start near box" },
    ],
  },
  {
    id: "geo-polygon-triangulation-fan",
    title: "Convex Polygon Fan Triangulation",
    difficulty: "18-master-plus",
    category: "Geometry",
    description:
      "Given a convex polygon with vertices in order, produce a fan triangulation from the first vertex. Return an array of triangles, where each triangle is [i, j, k] as indices into the vertex array.",
    examples: [
      "fanTriangulation([[0,0],[4,0],[4,4],[0,4]]) => [[0,1,2],[0,2,3]]",
    ],
    constraints: ["3 <= vertices.length <= 100"],
    functionName: "fanTriangulation",
    starterCode: `function fanTriangulation(vertices) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 0], [4, 0], [4, 4], [0, 4]]], expected: [[0, 1, 2], [0, 2, 3]], label: "square" },
      { input: [[[0, 0], [3, 0], [1, 2]]], expected: [[0, 1, 2]], label: "triangle" },
      {
        input: [[[0, 0], [2, 0], [3, 1], [2, 3], [0, 3]]],
        expected: [[0, 1, 2], [0, 2, 3], [0, 3, 4]],
        label: "pentagon",
      },
      {
        input: [[[0, 0], [1, 0], [2, 0], [2, 1], [2, 2], [0, 2]]],
        expected: [[0, 1, 2], [0, 2, 3], [0, 3, 4], [0, 4, 5]],
        label: "hexagon",
      },
    ],
  },
  {
    id: "geo-line-arrangement-regions",
    title: "Line Arrangement Region Count",
    difficulty: "18-master-plus",
    category: "Geometry",
    description:
      "Given n lines in general position (no two parallel, no three concurrent), compute the number of regions the plane is divided into. The formula is: R(n) = n*(n+1)/2 + 1.",
    examples: [
      "lineRegions(0) => 1",
      "lineRegions(3) => 7",
    ],
    constraints: ["0 <= n <= 10000"],
    functionName: "lineRegions",
    starterCode: `function lineRegions(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [0], expected: 1, label: "no lines" },
      { input: [1], expected: 2, label: "one line" },
      { input: [3], expected: 7, label: "three lines" },
      { input: [10], expected: 56, label: "ten lines" },
      { input: [100], expected: 5051, label: "hundred lines" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 19-GRANDMASTER  (4 challenges)
  // ══════════════════════════════════════════════════════════
  {
    id: "geo-ham-sandwich-2d",
    title: "Ham Sandwich Theorem (2D Check)",
    difficulty: "19-grandmaster",
    category: "Geometry",
    description:
      "Given two sets of points in 2D (red and blue), and a line defined by [a, b, c] (ax + by = c), verify that the line bisects both sets (equal or +-1 points on each side for odd counts). Return true if the line bisects both sets.",
    examples: [
      "hamSandwichCheck([[0,0],[0,2]], [[4,0],[4,2]], [1,0,2]) => true",
    ],
    constraints: ["1 <= points per set <= 50"],
    functionName: "hamSandwichCheck",
    starterCode: `function hamSandwichCheck(red, blue, line) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[0, 0], [0, 2]], [[4, 0], [4, 2]], [1, 0, 2]],
        expected: true,
        label: "vertical bisector",
      },
      {
        input: [[[0, 0], [0, 4]], [[4, 0], [4, 4]], [0, 1, 2]],
        expected: true,
        label: "horizontal bisector",
      },
      {
        input: [[[0, 0], [0, 4]], [[4, 0], [4, 4]], [1, 0, 0]],
        expected: false,
        label: "all on one side",
      },
      {
        input: [[[0, 0], [2, 0], [4, 0]], [[0, 4], [2, 4], [4, 4]], [1, 0, 2]],
        expected: true,
        label: "odd count bisect",
      },
    ],
  },
  {
    id: "geo-point-set-diameter-all-pairs",
    title: "Farthest Pair of Points",
    difficulty: "19-grandmaster",
    category: "Geometry",
    description:
      "Given a set of 2D points, find the farthest pair (the pair with maximum Euclidean distance). Return the pair as [[x1,y1],[x2,y2]] sorted lexicographically. Use the convex hull + rotating calipers for efficiency, but correctness is what matters.",
    examples: [
      "farthestPair([[0,0],[3,0],[3,4],[0,4]]) => [[0,0],[3,4]]",
    ],
    constraints: ["2 <= points.length <= 10000"],
    functionName: "farthestPair",
    starterCode: `function farthestPair(points) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 0], [3, 0], [3, 4], [0, 4]]], expected: [[0, 0], [3, 4]], label: "rectangle corners" },
      { input: [[[0, 0], [1, 0]]], expected: [[0, 0], [1, 0]], label: "two points" },
      { input: [[[0, 0], [10, 0], [5, 1]]], expected: [[0, 0], [10, 0]], label: "wide triangle" },
      { input: [[[-5, 0], [5, 0], [0, 3]]], expected: [[-5, 0], [5, 0]], label: "symmetric" },
    ],
  },
  {
    id: "geo-euler-formula-polyhedra",
    title: "Euler's Formula for Planar Graphs",
    difficulty: "19-grandmaster",
    category: "Geometry",
    description:
      "Given the number of vertices V and edges E of a connected planar graph, compute the number of faces F using Euler's formula: V - E + F = 2. Return F.",
    examples: [
      "eulerFaces(4, 6) => 4",
      "eulerFaces(8, 12) => 6",
    ],
    constraints: ["V >= 1", "E >= 0"],
    functionName: "eulerFaces",
    starterCode: `function eulerFaces(V, E) {\n  // Your code here\n}`,
    testCases: [
      { input: [4, 6], expected: 4, label: "tetrahedron" },
      { input: [8, 12], expected: 6, label: "cube" },
      { input: [1, 0], expected: 1, label: "single vertex" },
      { input: [6, 12], expected: 8, label: "octahedron" },
      { input: [2, 1], expected: 1, label: "single edge" },
    ],
  },
  {
    id: "geo-closest-pair-line-segments",
    title: "Closest Pair of Line Segments",
    difficulty: "19-grandmaster",
    category: "Geometry",
    description:
      "Given an array of line segments, each as [[x1,y1],[x2,y2]], find the minimum distance between any two non-intersecting segments. If two segments intersect, their distance is 0. Return the minimum distance rounded to 4 decimal places.",
    examples: [
      "closestSegments([[[0,0],[1,0]],[[0,2],[1,2]]]) => 2",
    ],
    constraints: ["2 <= segments.length <= 50"],
    functionName: "closestSegments",
    starterCode: `function closestSegments(segments) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[[0, 0], [1, 0]], [[0, 2], [1, 2]]]], expected: 2, label: "parallel horizontal" },
      { input: [[[[0, 0], [2, 2]], [[0, 2], [2, 0]]]], expected: 0, label: "intersecting" },
      { input: [[[[0, 0], [1, 0]], [[3, 0], [4, 0]]]], expected: 2, label: "collinear gap" },
      { input: [[[[0, 0], [0, 1]], [[1, 0], [1, 1]]]], expected: 1, label: "parallel vertical" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 20-IMPOSSIBLE  (4 challenges)
  // ══════════════════════════════════════════════════════════
  {
    id: "geo-polygon-boolean-xor-area",
    title: "Symmetric Difference Area (Two Convex Polygons)",
    difficulty: "20-impossible",
    category: "Geometry",
    description:
      "Given two convex polygons, compute the area of their symmetric difference (area in one but not both). This equals area(A) + area(B) - 2 * area(A intersect B). Return the area rounded to 4 decimal places.",
    examples: [
      "symDiffArea([[0,0],[4,0],[4,4],[0,4]], [[2,2],[6,2],[6,6],[2,6]]) => 24",
    ],
    constraints: ["3 <= vertices.length <= 50"],
    functionName: "symDiffArea",
    starterCode: `function symDiffArea(poly1, poly2) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[0, 0], [4, 0], [4, 4], [0, 4]], [[2, 2], [6, 2], [6, 6], [2, 6]]],
        expected: 24,
        label: "overlapping squares",
      },
      {
        input: [[[0, 0], [4, 0], [4, 4], [0, 4]], [[5, 5], [9, 5], [9, 9], [5, 9]]],
        expected: 32,
        label: "no overlap (full sym diff)",
      },
      {
        input: [[[0, 0], [4, 0], [4, 4], [0, 4]], [[0, 0], [4, 0], [4, 4], [0, 4]]],
        expected: 0,
        label: "identical (no sym diff)",
      },
      {
        input: [[[0, 0], [4, 0], [4, 4], [0, 4]], [[1, 1], [3, 1], [3, 3], [1, 3]]],
        expected: 12,
        label: "one inside other",
      },
    ],
  },
  {
    id: "geo-k-nearest-neighbors",
    title: "K-Nearest Neighbors (2D Points)",
    difficulty: "20-impossible",
    category: "Geometry",
    description:
      "Given n points in 2D, a query point, and an integer k, return the indices of the k nearest points to the query, sorted by distance (ascending). Break ties by smaller index.",
    examples: [
      "kNearest([[0,0],[1,1],[2,2],[3,3]], [0,0], 2) => [0, 1]",
    ],
    constraints: ["1 <= k <= n <= 10000"],
    functionName: "kNearest",
    starterCode: `function kNearest(points, query, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 0], [1, 1], [2, 2], [3, 3]], [0, 0], 2], expected: [0, 1], label: "from origin k=2" },
      { input: [[[5, 5], [1, 1], [3, 3]], [2, 2], 1], expected: [1], label: "k=1" },
      { input: [[[0, 0], [0, 0], [1, 1]], [0, 0], 2], expected: [0, 1], label: "ties by index" },
      { input: [[[0, 0], [10, 0], [0, 10], [10, 10]], [5, 5], 4], expected: [0, 1, 2, 3], label: "all equidistant" },
    ],
  },
  {
    id: "geo-stabbing-number",
    title: "Stabbing Number of Segments",
    difficulty: "20-impossible",
    category: "Geometry",
    description:
      "Given n horizontal line segments on the plane (each as [x1, x2, y] where x1 <= x2), find the x-coordinate of a vertical line that stabs (intersects) the maximum number of segments. Return [x, count] where x is any valid coordinate that achieves the max. If multiple, return the smallest x.",
    examples: [
      "maxStabbing([[0,5,1],[3,8,2],[6,10,3]]) => [3, 2] or [6, 2]",
    ],
    constraints: ["1 <= segments.length <= 1000"],
    functionName: "maxStabbing",
    starterCode: `function maxStabbing(segments) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 5, 1], [3, 8, 2], [6, 10, 3]]], expected: [3, 2], label: "three segments" },
      { input: [[[0, 10, 0], [0, 10, 1], [0, 10, 2]]], expected: [0, 3], label: "all overlapping" },
      { input: [[[0, 1, 0], [5, 6, 0]]], expected: [0, 1], label: "non overlapping" },
      { input: [[[0, 3, 0], [1, 4, 1], [2, 5, 2], [3, 6, 3]]], expected: [3, 4], label: "cascading" },
    ],
  },
  {
    id: "geo-rectilinear-mst-weight",
    title: "Rectilinear MST Weight",
    difficulty: "20-impossible",
    category: "Geometry",
    description:
      "Given a set of 2D points, compute the weight (total edge length) of the Minimum Spanning Tree using Manhattan (rectilinear) distance. Return the total weight.",
    examples: [
      "rectilinearMST([[0,0],[1,1],[2,2]]) => 4",
    ],
    constraints: ["2 <= points.length <= 100"],
    functionName: "rectilinearMST",
    starterCode: `function rectilinearMST(points) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 0], [1, 1], [2, 2]]], expected: 4, label: "diagonal 3 points" },
      { input: [[[0, 0], [1, 0]]], expected: 1, label: "two points" },
      { input: [[[0, 0], [3, 0], [0, 4]]], expected: 7, label: "right triangle" },
      { input: [[[0, 0], [1, 0], [0, 1], [1, 1]]], expected: 3, label: "unit square" },
      { input: [[[0, 0], [10, 0], [5, 5]]], expected: 15, label: "triangle" },
    ],
  },
];
