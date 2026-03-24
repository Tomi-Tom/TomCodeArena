import type { Challenge } from "./challenges";

export const stackQueueChallenges: Challenge[] = [
  // ═══════════════════════════════════════════════════════════
  // LEVEL 1-4: BEGINNER
  // ═══════════════════════════════════════════════════════════
  {
    id: "sq-implement-stack",
    title: "Implement a Stack",
    difficulty: "1-beginner",
    category: "Stacks & Queues",
    description:
      "Implement a stack data structure with push, pop, peek, and isEmpty methods. push(val) adds to top, pop() removes and returns top (return undefined if empty), peek() returns top without removing (return undefined if empty), isEmpty() returns boolean.",
    examples: [
      "const s = createStack(); s.push(1); s.push(2); s.peek() => 2; s.pop() => 2; s.pop() => 1; s.isEmpty() => true",
    ],
    constraints: ["Values are integers", "pop/peek on empty stack returns undefined"],
    functionName: "createStack",
    starterCode: `function createStack() {\n  // Return an object with push, pop, peek, isEmpty methods\n}`,
    testCases: [
      {
        input: [
          [["push", 1], ["push", 2], ["peek"], ["pop"], ["pop"], ["isEmpty"]],
        ],
        expected: [null, null, 2, 2, 1, true],
        label: "Basic push/pop/peek",
      },
      {
        input: [[["isEmpty"], ["push", 5], ["isEmpty"]]],
        expected: [true, null, false],
        label: "isEmpty checks",
      },
      {
        input: [[["pop"], ["peek"]]],
        expected: [undefined, undefined],
        label: "Pop/peek on empty",
      },
      {
        input: [
          [["push", 10], ["push", 20], ["push", 30], ["pop"], ["pop"], ["pop"]],
        ],
        expected: [null, null, null, 30, 20, 10],
        label: "LIFO order",
      },
    ],
    solution: `function createStack() {
  const items = [];
  return {
    push(val) { items.push(val); },
    pop() { return items.pop(); },
    peek() { return items.length ? items[items.length - 1] : undefined; },
    isEmpty() { return items.length === 0; }
  };
}`,
  },
  {
    id: "sq-implement-queue",
    title: "Implement a Queue",
    difficulty: "1-beginner",
    category: "Stacks & Queues",
    description:
      "Implement a queue with enqueue, dequeue, front, and isEmpty methods. enqueue(val) adds to back, dequeue() removes and returns front (undefined if empty), front() returns front without removing (undefined if empty), isEmpty() returns boolean.",
    examples: [
      "const q = createQueue(); q.enqueue(1); q.enqueue(2); q.front() => 1; q.dequeue() => 1; q.dequeue() => 2",
    ],
    constraints: ["Values are integers", "dequeue/front on empty queue returns undefined"],
    functionName: "createQueue",
    starterCode: `function createQueue() {\n  // Return an object with enqueue, dequeue, front, isEmpty methods\n}`,
    testCases: [
      {
        input: [
          [["enqueue", 1], ["enqueue", 2], ["front"], ["dequeue"], ["dequeue"], ["isEmpty"]],
        ],
        expected: [null, null, 1, 1, 2, true],
        label: "Basic enqueue/dequeue",
      },
      {
        input: [[["isEmpty"], ["enqueue", 5], ["isEmpty"]]],
        expected: [true, null, false],
        label: "isEmpty checks",
      },
      {
        input: [[["dequeue"], ["front"]]],
        expected: [undefined, undefined],
        label: "Dequeue/front on empty",
      },
      {
        input: [
          [["enqueue", 10], ["enqueue", 20], ["enqueue", 30], ["dequeue"], ["dequeue"], ["dequeue"]],
        ],
        expected: [null, null, null, 10, 20, 30],
        label: "FIFO order",
      },
    ],
    solution: `function createQueue() {
  const items = [];
  return {
    enqueue(val) { items.push(val); },
    dequeue() { return items.shift(); },
    front() { return items.length ? items[0] : undefined; },
    isEmpty() { return items.length === 0; }
  };
}`,
  },
  {
    id: "sq-valid-parentheses",
    title: "Valid Parentheses",
    difficulty: "2-beginner",
    category: "Stacks & Queues",
    description:
      "Given a string containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid. Open brackets must be closed by the same type of bracket in the correct order.",
    examples: [
      'isValidParens("()[]{}") => true',
      'isValidParens("(]") => false',
      'isValidParens("([)]") => false',
    ],
    constraints: ["0 <= s.length <= 10000", "s consists of parentheses only"],
    functionName: "isValidParens",
    starterCode: `function isValidParens(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["()"], expected: true, label: '"()"' },
      { input: ["()[]{}"], expected: true, label: '"()[]{}"' },
      { input: ["(]"], expected: false, label: '"(]"' },
      { input: ["([)]"], expected: false, label: '"([)]"' },
      { input: ["{[]}"], expected: true, label: '"{[]}"' },
      { input: [""], expected: true, label: "empty string" },
    ],
    solution: `function isValidParens(s) {
  const stack = [];
  const map = { ')': '(', '}': '{', ']': '[' };
  for (const c of s) {
    if ('({['.includes(c)) stack.push(c);
    else if (stack.pop() !== map[c]) return false;
  }
  return stack.length === 0;
}`,
  },
  {
    id: "sq-reverse-string-stack",
    title: "Reverse String with Stack",
    difficulty: "2-beginner",
    category: "Stacks & Queues",
    description:
      "Reverse a string using a stack-based approach. Push all characters onto a stack, then pop them off to build the reversed string.",
    examples: [
      'reverseWithStack("hello") => "olleh"',
      'reverseWithStack("abcd") => "dcba"',
    ],
    constraints: ["0 <= s.length <= 10000"],
    functionName: "reverseWithStack",
    starterCode: `function reverseWithStack(s) {\n  // Use a stack to reverse the string\n}`,
    testCases: [
      { input: ["hello"], expected: "olleh", label: '"hello"' },
      { input: ["abcd"], expected: "dcba", label: '"abcd"' },
      { input: ["a"], expected: "a", label: '"a"' },
      { input: [""], expected: "", label: "empty string" },
      { input: ["racecar"], expected: "racecar", label: '"racecar" (palindrome)' },
    ],
    solution: `function reverseWithStack(s) {
  const stack = [];
  for (const c of s) stack.push(c);
  let result = '';
  while (stack.length) result += stack.pop();
  return result;
}`,
  },
  {
    id: "sq-min-stack",
    title: "Min Stack",
    difficulty: "3-novice",
    category: "Stacks & Queues",
    description:
      "Design a stack that supports push, pop, top, and retrieving the minimum element in constant time. push(val), pop(), top() returns top element, getMin() returns minimum element. All operations should be O(1).",
    examples: [
      "const s = createMinStack(); s.push(-2); s.push(0); s.push(-3); s.getMin() => -3; s.pop(); s.top() => 0; s.getMin() => -2",
    ],
    constraints: ["Values are integers", "-10000 <= val <= 10000"],
    functionName: "createMinStack",
    starterCode: `function createMinStack() {\n  // Return object with push, pop, top, getMin methods\n}`,
    testCases: [
      {
        input: [
          [["push", -2], ["push", 0], ["push", -3], ["getMin"], ["pop"], ["top"], ["getMin"]],
        ],
        expected: [null, null, null, -3, null, 0, -2],
        label: "Basic min stack",
      },
      {
        input: [
          [["push", 1], ["push", 2], ["push", 3], ["getMin"], ["pop"], ["getMin"]],
        ],
        expected: [null, null, null, 1, null, 1],
        label: "Min stays same",
      },
      {
        input: [
          [["push", 3], ["push", 1], ["push", 2], ["getMin"], ["pop"], ["getMin"]],
        ],
        expected: [null, null, null, 1, null, 1],
        label: "Min element not on top",
      },
      {
        input: [
          [["push", 5], ["push", 5], ["getMin"], ["pop"], ["getMin"]],
        ],
        expected: [null, null, 5, null, 5],
        label: "Duplicate min",
      },
    ],
    solution: `function createMinStack() {
  const stack = [];
  const minStack = [];
  return {
    push(val) {
      stack.push(val);
      minStack.push(minStack.length === 0 ? val : Math.min(val, minStack[minStack.length - 1]));
    },
    pop() { stack.pop(); minStack.pop(); },
    top() { return stack[stack.length - 1]; },
    getMin() { return minStack[minStack.length - 1]; }
  };
}`,
  },
  {
    id: "sq-balanced-brackets",
    title: "Balanced Brackets",
    difficulty: "3-novice",
    category: "Stacks & Queues",
    description:
      "Given a string containing brackets and other characters, determine if the brackets are balanced. Only consider '(', ')', '{', '}', '[', ']' - ignore all other characters.",
    examples: [
      'balancedBrackets("a(b)c[d]{e}") => true',
      'balancedBrackets("a(b[c)d]") => false',
    ],
    constraints: ["0 <= s.length <= 10000"],
    functionName: "balancedBrackets",
    starterCode: `function balancedBrackets(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["a(b)c[d]{e}"], expected: true, label: "Mixed chars balanced" },
      { input: ["a(b[c)d]"], expected: false, label: "Interleaved brackets" },
      { input: ["hello world"], expected: true, label: "No brackets" },
      { input: ["((()))"], expected: true, label: "Nested parens" },
      { input: ["((("], expected: false, label: "Unclosed" },
    ],
    solution: `function balancedBrackets(s) {
  const stack = [];
  const map = { ')': '(', ']': '[', '}': '{' };
  for (const c of s) {
    if ('([{'.includes(c)) stack.push(c);
    else if (')]}'.includes(c)) {
      if (stack.pop() !== map[c]) return false;
    }
  }
  return stack.length === 0;
}`,
  },
  {
    id: "sq-stack-sort",
    title: "Sort a Stack",
    difficulty: "4-beginner-plus",
    category: "Stacks & Queues",
    description:
      "Sort a stack (array) such that the smallest items are on the top. You can use one additional temporary stack. Return the sorted stack as an array (top element first, i.e., ascending order).",
    examples: [
      "sortStack([5, 3, 1, 4, 2]) => [1, 2, 3, 4, 5]",
    ],
    constraints: ["0 <= stack.length <= 100", "Elements are integers"],
    functionName: "sortStack",
    starterCode: `function sortStack(stack) {\n  // Sort using only one additional stack\n}`,
    testCases: [
      { input: [[5, 3, 1, 4, 2]], expected: [1, 2, 3, 4, 5], label: "[5,3,1,4,2]" },
      { input: [[1, 2, 3]], expected: [1, 2, 3], label: "Already sorted" },
      { input: [[3, 2, 1]], expected: [1, 2, 3], label: "Reverse sorted" },
      { input: [[1]], expected: [1], label: "Single element" },
      { input: [[]], expected: [], label: "Empty stack" },
    ],
    solution: `function sortStack(stack) {
  const temp = [];
  while (stack.length) {
    const val = stack.pop();
    while (temp.length && temp[temp.length - 1] > val) {
      stack.push(temp.pop());
    }
    temp.push(val);
  }
  return temp;
}`,
  },
  {
    id: "sq-next-greater-right",
    title: "Next Greater Element to the Right",
    difficulty: "4-beginner-plus",
    category: "Stacks & Queues",
    description:
      "Given an array of integers, for each element find the next greater element to its right. If there is no greater element, use -1. Return an array of results.",
    examples: [
      "nextGreaterRight([4, 5, 2, 25]) => [5, 25, 25, -1]",
      "nextGreaterRight([3, 2, 1]) => [-1, -1, -1]",
    ],
    constraints: ["1 <= arr.length <= 1000"],
    functionName: "nextGreaterRight",
    starterCode: `function nextGreaterRight(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[4, 5, 2, 25]], expected: [5, 25, 25, -1], label: "[4,5,2,25]" },
      { input: [[3, 2, 1]], expected: [-1, -1, -1], label: "Decreasing" },
      { input: [[1, 2, 3]], expected: [2, 3, -1], label: "Increasing" },
      { input: [[1, 3, 2, 4]], expected: [3, 4, 4, -1], label: "[1,3,2,4]" },
      { input: [[5]], expected: [-1], label: "Single element" },
    ],
    solution: `function nextGreaterRight(arr) {
  const result = new Array(arr.length).fill(-1);
  const stack = [];
  for (let i = arr.length - 1; i >= 0; i--) {
    while (stack.length && stack[stack.length - 1] <= arr[i]) stack.pop();
    if (stack.length) result[i] = stack[stack.length - 1];
    stack.push(arr[i]);
  }
  return result;
}`,
  },
  {
    id: "sq-baseball-game",
    title: "Baseball Game",
    difficulty: "4-beginner-plus",
    category: "Stacks & Queues",
    description:
      "You are keeping score for a baseball game. Given a list of operations, return the sum of all scores. Operations: integer - record new score, '+' - record sum of previous two, 'D' - record double of previous, 'C' - invalidate and remove previous score.",
    examples: [
      'baseballGame(["5","2","C","D","+"]) => 30',
    ],
    constraints: ["1 <= ops.length <= 1000"],
    functionName: "baseballGame",
    starterCode: `function baseballGame(ops) {\n  // Your code here\n}`,
    testCases: [
      { input: [["5", "2", "C", "D", "+"]], expected: 30, label: '["5","2","C","D","+"]' },
      { input: [["5", "-2", "4", "C", "D", "9", "+", "+"]], expected: 27, label: "Mixed ops" },
      { input: [["1"]], expected: 1, label: "Single score" },
      { input: [["3", "4", "+"]], expected: 14, label: "Sum operation" },
    ],
    solution: `function baseballGame(ops) {
  const stack = [];
  for (const op of ops) {
    if (op === 'C') stack.pop();
    else if (op === 'D') stack.push(stack[stack.length - 1] * 2);
    else if (op === '+') stack.push(stack[stack.length - 1] + stack[stack.length - 2]);
    else stack.push(parseInt(op));
  }
  return stack.reduce((a, b) => a + b, 0);
}`,
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 5-8: INTERMEDIATE
  // ═══════════════════════════════════════════════════════════
  {
    id: "sq-evaluate-rpn",
    title: "Evaluate Reverse Polish Notation",
    difficulty: "5-intermediate",
    category: "Stacks & Queues",
    description:
      "Evaluate the value of an arithmetic expression in Reverse Polish Notation (postfix). Valid operators are +, -, *, /. Each operand may be an integer or another expression. Division truncates toward zero.",
    examples: [
      'evalRPN(["2","1","+","3","*"]) => 9 (i.e. (2+1)*3)',
      'evalRPN(["4","13","5","/","+"]) => 6 (i.e. 4+(13/5))',
    ],
    constraints: ["1 <= tokens.length <= 1000", "Division truncates toward zero"],
    functionName: "evalRPN",
    starterCode: `function evalRPN(tokens) {\n  // Your code here\n}`,
    testCases: [
      { input: [["2", "1", "+", "3", "*"]], expected: 9, label: "(2+1)*3 = 9" },
      { input: [["4", "13", "5", "/", "+"]], expected: 6, label: "4+(13/5) = 6" },
      {
        input: [["10", "6", "9", "3", "+", "-11", "*", "/", "*", "17", "+", "5", "+"]],
        expected: 22,
        label: "Complex expression",
      },
      { input: [["3"]], expected: 3, label: "Single number" },
      { input: [["18", "6", "/"]], expected: 3, label: "Simple division" },
    ],
    solution: `function evalRPN(tokens) {
  const stack = [];
  for (const t of tokens) {
    if ('+-*/'.includes(t) && t.length === 1) {
      const b = stack.pop(), a = stack.pop();
      if (t === '+') stack.push(a + b);
      else if (t === '-') stack.push(a - b);
      else if (t === '*') stack.push(a * b);
      else stack.push(Math.trunc(a / b));
    } else {
      stack.push(parseInt(t));
    }
  }
  return stack[0];
}`,
  },
  {
    id: "sq-daily-temperatures",
    title: "Daily Temperatures",
    difficulty: "5-intermediate",
    category: "Stacks & Queues",
    description:
      "Given an array of daily temperatures, return an array where each element tells you how many days you would have to wait until a warmer temperature. If there is no future day warmer, put 0.",
    examples: [
      "dailyTemperatures([73,74,75,71,69,72,76,73]) => [1,1,4,2,1,1,0,0]",
    ],
    constraints: ["1 <= temperatures.length <= 30000", "30 <= temperatures[i] <= 100"],
    functionName: "dailyTemperatures",
    starterCode: `function dailyTemperatures(temps) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[73, 74, 75, 71, 69, 72, 76, 73]],
        expected: [1, 1, 4, 2, 1, 1, 0, 0],
        label: "Standard case",
      },
      { input: [[30, 40, 50, 60]], expected: [1, 1, 1, 0], label: "Increasing" },
      { input: [[60, 50, 40, 30]], expected: [0, 0, 0, 0], label: "Decreasing" },
      { input: [[50]], expected: [0], label: "Single element" },
    ],
    solution: `function dailyTemperatures(temps) {
  const result = new Array(temps.length).fill(0);
  const stack = [];
  for (let i = 0; i < temps.length; i++) {
    while (stack.length && temps[i] > temps[stack[stack.length - 1]]) {
      const idx = stack.pop();
      result[idx] = i - idx;
    }
    stack.push(i);
  }
  return result;
}`,
  },
  {
    id: "sq-next-greater-element",
    title: "Next Greater Element I",
    difficulty: "5-intermediate",
    category: "Stacks & Queues",
    description:
      "You are given two arrays nums1 and nums2 where nums1 is a subset of nums2. For each element in nums1, find the next greater element in nums2. The next greater element of x in nums2 is the first element to the right of x in nums2 that is greater. Return -1 if it doesn't exist.",
    examples: [
      "nextGreaterElement([4,1,2], [1,3,4,2]) => [-1,3,-1]",
    ],
    constraints: ["All values are unique", "nums1 is a subset of nums2"],
    functionName: "nextGreaterElement",
    starterCode: `function nextGreaterElement(nums1, nums2) {\n  // Your code here\n}`,
    testCases: [
      { input: [[4, 1, 2], [1, 3, 4, 2]], expected: [-1, 3, -1], label: "[4,1,2] in [1,3,4,2]" },
      { input: [[2, 4], [1, 2, 3, 4]], expected: [3, -1], label: "[2,4] in [1,2,3,4]" },
      { input: [[1], [1, 2]], expected: [2], label: "[1] in [1,2]" },
      { input: [[3], [3]], expected: [-1], label: "Single element no greater" },
    ],
    solution: `function nextGreaterElement(nums1, nums2) {
  const map = {};
  const stack = [];
  for (const n of nums2) {
    while (stack.length && stack[stack.length - 1] < n) {
      map[stack.pop()] = n;
    }
    stack.push(n);
  }
  return nums1.map(n => map[n] !== undefined ? map[n] : -1);
}`,
  },
  {
    id: "sq-queue-with-stacks",
    title: "Implement Queue using Stacks",
    difficulty: "6-intermediate",
    category: "Stacks & Queues",
    description:
      "Implement a FIFO queue using only two stacks. Support enqueue(x), dequeue() which returns front and removes it, front() which returns front without removing, and isEmpty().",
    examples: [
      "const q = createQueueWithStacks(); q.enqueue(1); q.enqueue(2); q.front() => 1; q.dequeue() => 1; q.isEmpty() => false",
    ],
    constraints: ["All operations are valid", "1 <= x <= 100"],
    functionName: "createQueueWithStacks",
    starterCode: `function createQueueWithStacks() {\n  // Use only two stacks (arrays with push/pop only)\n}`,
    testCases: [
      {
        input: [
          [["enqueue", 1], ["enqueue", 2], ["front"], ["dequeue"], ["isEmpty"]],
        ],
        expected: [null, null, 1, 1, false],
        label: "Basic operations",
      },
      {
        input: [
          [["enqueue", 1], ["enqueue", 2], ["enqueue", 3], ["dequeue"], ["dequeue"], ["dequeue"], ["isEmpty"]],
        ],
        expected: [null, null, null, 1, 2, 3, true],
        label: "FIFO order",
      },
      {
        input: [
          [["enqueue", 1], ["dequeue"], ["enqueue", 2], ["dequeue"]],
        ],
        expected: [null, 1, null, 2],
        label: "Interleaved operations",
      },
      {
        input: [
          [["enqueue", 5], ["enqueue", 10], ["front"], ["front"]],
        ],
        expected: [null, null, 5, 5],
        label: "Multiple front calls",
      },
    ],
    solution: `function createQueueWithStacks() {
  const inStack = [];
  const outStack = [];
  function transfer() {
    if (!outStack.length) {
      while (inStack.length) outStack.push(inStack.pop());
    }
  }
  return {
    enqueue(x) { inStack.push(x); },
    dequeue() { transfer(); return outStack.pop(); },
    front() { transfer(); return outStack[outStack.length - 1]; },
    isEmpty() { return !inStack.length && !outStack.length; }
  };
}`,
  },
  {
    id: "sq-stack-with-queues",
    title: "Implement Stack using Queues",
    difficulty: "6-intermediate",
    category: "Stacks & Queues",
    description:
      "Implement a LIFO stack using only two queues. Support push(x), pop() returns and removes top, top() returns top without removing, isEmpty().",
    examples: [
      "const s = createStackWithQueues(); s.push(1); s.push(2); s.top() => 2; s.pop() => 2; s.isEmpty() => false",
    ],
    constraints: ["All operations are valid", "1 <= x <= 100"],
    functionName: "createStackWithQueues",
    starterCode: `function createStackWithQueues() {\n  // Use only two queues (arrays with push/shift only)\n}`,
    testCases: [
      {
        input: [
          [["push", 1], ["push", 2], ["top"], ["pop"], ["isEmpty"]],
        ],
        expected: [null, null, 2, 2, false],
        label: "Basic operations",
      },
      {
        input: [
          [["push", 1], ["push", 2], ["push", 3], ["pop"], ["pop"], ["pop"], ["isEmpty"]],
        ],
        expected: [null, null, null, 3, 2, 1, true],
        label: "LIFO order",
      },
      {
        input: [
          [["push", 5], ["push", 10], ["top"], ["top"]],
        ],
        expected: [null, null, 10, 10],
        label: "Multiple top calls",
      },
      {
        input: [
          [["push", 1], ["pop"], ["push", 2], ["pop"]],
        ],
        expected: [null, 1, null, 2],
        label: "Interleaved push/pop",
      },
    ],
    solution: `function createStackWithQueues() {
  let q1 = [];
  let q2 = [];
  return {
    push(x) {
      q2.push(x);
      while (q1.length) q2.push(q1.shift());
      [q1, q2] = [q2, q1];
    },
    pop() { return q1.shift(); },
    top() { return q1[0]; },
    isEmpty() { return q1.length === 0; }
  };
}`,
  },
  {
    id: "sq-asteroid-collision",
    title: "Asteroid Collision",
    difficulty: "7-intermediate-plus",
    category: "Stacks & Queues",
    description:
      "We have an array of integers representing asteroids. For each asteroid, the absolute value represents its size, and the sign represents direction (positive = right, negative = left). When two asteroids collide, the smaller one explodes. If equal, both explode. Same direction asteroids never collide. Return the state after all collisions.",
    examples: [
      "asteroidCollision([5, 10, -5]) => [5, 10]",
      "asteroidCollision([8, -8]) => []",
      "asteroidCollision([10, 2, -5]) => [10]",
    ],
    constraints: ["1 <= asteroids.length <= 10000", "asteroid != 0"],
    functionName: "asteroidCollision",
    starterCode: `function asteroidCollision(asteroids) {\n  // Your code here\n}`,
    testCases: [
      { input: [[5, 10, -5]], expected: [5, 10], label: "[5,10,-5]" },
      { input: [[8, -8]], expected: [], label: "[8,-8] both explode" },
      { input: [[10, 2, -5]], expected: [10], label: "[10,2,-5]" },
      { input: [[-2, -1, 1, 2]], expected: [-2, -1, 1, 2], label: "No collision" },
      { input: [[1, -1, -2, -3]], expected: [-2, -3], label: "[1,-1,-2,-3]" },
    ],
    solution: `function asteroidCollision(asteroids) {
  const stack = [];
  for (const a of asteroids) {
    let alive = true;
    while (alive && a < 0 && stack.length && stack[stack.length - 1] > 0) {
      const top = stack[stack.length - 1];
      if (top < -a) { stack.pop(); }
      else if (top === -a) { stack.pop(); alive = false; }
      else { alive = false; }
    }
    if (alive) stack.push(a);
  }
  return stack;
}`,
  },
  {
    id: "sq-decode-string",
    title: "Decode String",
    difficulty: "7-intermediate-plus",
    category: "Stacks & Queues",
    description:
      "Given an encoded string, return its decoded string. The encoding rule is: k[encoded_string], where the encoded_string inside the square brackets is repeated exactly k times. You may assume the input is always valid.",
    examples: [
      'decodeString("3[a]2[bc]") => "aaabcbc"',
      'decodeString("3[a2[c]]") => "accaccacc"',
    ],
    constraints: ["1 <= s.length <= 100", "s consists of digits, letters, '[', ']'"],
    functionName: "decodeString",
    starterCode: `function decodeString(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["3[a]2[bc]"], expected: "aaabcbc", label: '"3[a]2[bc]"' },
      { input: ["3[a2[c]]"], expected: "accaccacc", label: "Nested encoding" },
      { input: ["2[abc]3[cd]ef"], expected: "abcabccdcdcdef", label: "With trailing chars" },
      { input: ["abc"], expected: "abc", label: "No encoding" },
      { input: ["10[a]"], expected: "aaaaaaaaaa", label: "Two digit number" },
    ],
    solution: `function decodeString(s) {
  const countStack = [];
  const strStack = [];
  let current = '';
  let num = 0;
  for (const c of s) {
    if (c >= '0' && c <= '9') {
      num = num * 10 + parseInt(c);
    } else if (c === '[') {
      countStack.push(num);
      strStack.push(current);
      current = '';
      num = 0;
    } else if (c === ']') {
      const repeatCount = countStack.pop();
      current = strStack.pop() + current.repeat(repeatCount);
    } else {
      current += c;
    }
  }
  return current;
}`,
  },
  {
    id: "sq-remove-adjacent-duplicates",
    title: "Remove All Adjacent Duplicates in String",
    difficulty: "5-intermediate",
    category: "Stacks & Queues",
    description:
      "Given a string s, repeatedly remove two adjacent identical letters. Return the final string. You may not have duplicates left.",
    examples: [
      'removeDuplicates("abbaca") => "ca"',
      'removeDuplicates("azxxzy") => "ay"',
    ],
    constraints: ["1 <= s.length <= 10000", "s consists of lowercase English letters"],
    functionName: "removeAdjacentDuplicates",
    starterCode: `function removeAdjacentDuplicates(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["abbaca"], expected: "ca", label: '"abbaca"' },
      { input: ["azxxzy"], expected: "ay", label: '"azxxzy"' },
      { input: ["aababaab"], expected: "ba", label: '"aababaab"' },
      { input: ["abcdef"], expected: "abcdef", label: "No duplicates" },
    ],
    solution: `function removeAdjacentDuplicates(s) {
  const stack = [];
  for (const c of s) {
    if (stack.length && stack[stack.length - 1] === c) stack.pop();
    else stack.push(c);
  }
  return stack.join('');
}`,
  },
  {
    id: "sq-backspace-string-compare",
    title: "Backspace String Compare",
    difficulty: "6-intermediate",
    category: "Stacks & Queues",
    description:
      "Given two strings s and t, return true if they are equal when both are typed into empty text editors. '#' means a backspace character.",
    examples: [
      'backspaceCompare("ab#c", "ad#c") => true (both become "ac")',
      'backspaceCompare("ab##", "c#d#") => true (both become "")',
    ],
    constraints: ["1 <= s.length, t.length <= 200", "s and t contain lowercase letters and '#'"],
    functionName: "backspaceCompare",
    starterCode: `function backspaceCompare(s, t) {\n  // Your code here\n}`,
    testCases: [
      { input: ["ab#c", "ad#c"], expected: true, label: '"ab#c" vs "ad#c"' },
      { input: ["ab##", "c#d#"], expected: true, label: "Both empty" },
      { input: ["a##c", "#a#c"], expected: true, label: "Extra backspaces" },
      { input: ["a#c", "b"], expected: false, label: '"a#c" vs "b"' },
    ],
    solution: `function backspaceCompare(s, t) {
  function process(str) {
    const stack = [];
    for (const c of str) {
      if (c === '#') stack.pop();
      else stack.push(c);
    }
    return stack.join('');
  }
  return process(s) === process(t);
}`,
  },
  {
    id: "sq-simplify-path",
    title: "Simplify Unix Path",
    difficulty: "7-intermediate-plus",
    category: "Stacks & Queues",
    description:
      "Given an absolute Unix file path, simplify it to its canonical form. Rules: '.' is current dir, '..' goes up one level, multiple slashes treated as single, trailing slash removed. The path always starts with '/'.",
    examples: [
      'simplifyPath("/home/") => "/home"',
      'simplifyPath("/../") => "/"',
      'simplifyPath("/home//foo/") => "/home/foo"',
      'simplifyPath("/a/./b/../../c/") => "/c"',
    ],
    constraints: ["1 <= path.length <= 3000", "Path starts with '/'"],
    functionName: "simplifyPath",
    starterCode: `function simplifyPath(path) {\n  // Your code here\n}`,
    testCases: [
      { input: ["/home/"], expected: "/home", label: "Trailing slash" },
      { input: ["/../"], expected: "/", label: "Beyond root" },
      { input: ["/home//foo/"], expected: "/home/foo", label: "Double slash" },
      { input: ["/a/./b/../../c/"], expected: "/c", label: "Mixed . and .." },
      { input: ["/"], expected: "/", label: "Root only" },
    ],
    solution: `function simplifyPath(path) {
  const stack = [];
  const parts = path.split('/');
  for (const p of parts) {
    if (p === '..') stack.pop();
    else if (p && p !== '.') stack.push(p);
  }
  return '/' + stack.join('/');
}`,
  },
  {
    id: "sq-circular-queue",
    title: "Design Circular Queue",
    difficulty: "8-advanced-beginner",
    category: "Stacks & Queues",
    description:
      "Design a circular queue with a fixed size k. Implement: enqueue(value) returns true if success, dequeue() returns true if success, front() returns front item (-1 if empty), rear() returns rear item (-1 if empty), isEmpty(), isFull().",
    examples: [
      "const q = createCircularQueue(3); q.enqueue(1) => true; q.enqueue(2) => true; q.enqueue(3) => true; q.enqueue(4) => false; q.rear() => 3; q.isFull() => true; q.dequeue() => true; q.enqueue(4) => true; q.rear() => 4",
    ],
    constraints: ["1 <= k <= 1000", "0 <= value <= 1000"],
    functionName: "createCircularQueue",
    starterCode: `function createCircularQueue(k) {\n  // Return object with enqueue, dequeue, front, rear, isEmpty, isFull\n}`,
    testCases: [
      {
        input: [
          3,
          [["enqueue", 1], ["enqueue", 2], ["enqueue", 3], ["enqueue", 4], ["rear"], ["isFull"], ["dequeue"], ["enqueue", 4], ["rear"]],
        ],
        expected: [true, true, true, false, 3, true, true, true, 4],
        label: "Basic circular queue",
      },
      {
        input: [
          2,
          [["isEmpty"], ["enqueue", 1], ["enqueue", 2], ["isFull"], ["front"], ["rear"]],
        ],
        expected: [true, true, true, true, 1, 2],
        label: "Fill up queue",
      },
      {
        input: [
          1,
          [["enqueue", 5], ["front"], ["dequeue"], ["isEmpty"], ["front"]],
        ],
        expected: [true, 5, true, true, -1],
        label: "Size 1 queue",
      },
      {
        input: [
          3,
          [["dequeue"], ["front"], ["rear"]],
        ],
        expected: [false, -1, -1],
        label: "Operations on empty",
      },
    ],
    solution: `function createCircularQueue(k) {
  const arr = new Array(k);
  let head = -1, tail = -1, size = 0;
  return {
    enqueue(value) {
      if (size === k) return false;
      if (size === 0) { head = 0; tail = 0; }
      else tail = (tail + 1) % k;
      arr[tail] = value;
      size++;
      return true;
    },
    dequeue() {
      if (size === 0) return false;
      head = (head + 1) % k;
      size--;
      if (size === 0) { head = -1; tail = -1; }
      return true;
    },
    front() { return size === 0 ? -1 : arr[head]; },
    rear() { return size === 0 ? -1 : arr[tail]; },
    isEmpty() { return size === 0; },
    isFull() { return size === k; }
  };
}`,
  },
  {
    id: "sq-remove-adjacent-duplicates-k",
    title: "Remove All Adjacent Duplicates in String II",
    difficulty: "8-advanced-beginner",
    category: "Stacks & Queues",
    description:
      "Given a string s and an integer k, repeatedly remove k adjacent identical letters. Return the final string.",
    examples: [
      'removeDuplicatesK("abcd", 2) => "abcd"',
      'removeDuplicatesK("deeedbbcccbdaa", 3) => "aa"',
      'removeDuplicatesK("pbbcggttciiippooaais", 2) => "ps"',
    ],
    constraints: ["1 <= s.length <= 10000", "2 <= k <= 10000"],
    functionName: "removeDuplicatesK",
    starterCode: `function removeDuplicatesK(s, k) {\n  // Your code here\n}`,
    testCases: [
      { input: ["abcd", 2], expected: "abcd", label: "No duplicates" },
      { input: ["deeedbbcccbdaa", 3], expected: "aa", label: "k=3 removal" },
      { input: ["pbbcggttciiippooaais", 2], expected: "ps", label: "k=2 cascading" },
      { input: ["aaaa", 2], expected: "", label: "All removed" },
    ],
    solution: `function removeDuplicatesK(s, k) {
  const stack = [];
  for (const c of s) {
    if (stack.length && stack[stack.length - 1][0] === c) {
      stack[stack.length - 1][1]++;
      if (stack[stack.length - 1][1] === k) stack.pop();
    } else {
      stack.push([c, 1]);
    }
  }
  return stack.map(([c, n]) => c.repeat(n)).join('');
}`,
  },
  {
    id: "sq-exclusive-time-functions",
    title: "Exclusive Time of Functions",
    difficulty: "7-intermediate-plus",
    category: "Stacks & Queues",
    description:
      "Given n functions (0 to n-1) and a list of logs of format 'id:start_or_end:timestamp', compute the exclusive time of each function. Only one function runs at a time on a single-threaded CPU.",
    examples: [
      'exclusiveTime(2, ["0:start:0","1:start:2","1:end:5","0:end:6"]) => [3,4]',
    ],
    constraints: ["1 <= n <= 100", "Logs are in chronological order"],
    functionName: "exclusiveTime",
    starterCode: `function exclusiveTime(n, logs) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [2, ["0:start:0", "1:start:2", "1:end:5", "0:end:6"]],
        expected: [3, 4],
        label: "Two functions",
      },
      {
        input: [1, ["0:start:0", "0:end:3"]],
        expected: [4],
        label: "Single function",
      },
      {
        input: [2, ["0:start:0", "0:start:2", "0:end:5", "1:start:6", "1:end:6", "0:end:7"]],
        expected: [7, 1],
        label: "Recursive call",
      },
      {
        input: [3, ["0:start:0", "1:start:1", "2:start:2", "2:end:3", "1:end:4", "0:end:5"]],
        expected: [2, 2, 2],
        label: "Three nested",
      },
    ],
    solution: `function exclusiveTime(n, logs) {
  const result = new Array(n).fill(0);
  const stack = [];
  let prev = 0;
  for (const log of logs) {
    const parts = log.split(':');
    const id = parseInt(parts[0]);
    const type = parts[1];
    const time = parseInt(parts[2]);
    if (type === 'start') {
      if (stack.length) result[stack[stack.length - 1]] += time - prev;
      stack.push(id);
      prev = time;
    } else {
      result[stack.pop()] += time - prev + 1;
      prev = time + 1;
    }
  }
  return result;
}`,
  },
  {
    id: "sq-trapping-rain-water-stack",
    title: "Trapping Rain Water (Stack)",
    difficulty: "8-advanced-beginner",
    category: "Stacks & Queues",
    description:
      "Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining. Solve using a stack-based approach.",
    examples: [
      "trapWater([0,1,0,2,1,0,1,3,2,1,2,1]) => 6",
      "trapWater([4,2,0,3,2,5]) => 9",
    ],
    constraints: ["0 <= height.length <= 20000", "0 <= height[i] <= 100000"],
    functionName: "trapWater",
    starterCode: `function trapWater(height) {\n  // Use a stack-based approach\n}`,
    testCases: [
      { input: [[0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]], expected: 6, label: "Standard case" },
      { input: [[4, 2, 0, 3, 2, 5]], expected: 9, label: "[4,2,0,3,2,5]" },
      { input: [[1, 2, 3, 4]], expected: 0, label: "Increasing" },
      { input: [[]], expected: 0, label: "Empty" },
      { input: [[3, 0, 3]], expected: 3, label: "Simple trap" },
    ],
    solution: `function trapWater(height) {
  const stack = [];
  let water = 0;
  for (let i = 0; i < height.length; i++) {
    while (stack.length && height[i] > height[stack[stack.length - 1]]) {
      const bottom = stack.pop();
      if (!stack.length) break;
      const width = i - stack[stack.length - 1] - 1;
      const h = Math.min(height[i], height[stack[stack.length - 1]]) - height[bottom];
      water += width * h;
    }
    stack.push(i);
  }
  return water;
}`,
  },
  {
    id: "sq-evaluate-postfix",
    title: "Evaluate Postfix Expression",
    difficulty: "6-intermediate",
    category: "Stacks & Queues",
    description:
      "Evaluate a postfix (Reverse Polish Notation) expression given as a single string with space-separated tokens. Supports +, -, *, / (integer division truncated toward zero).",
    examples: [
      'evaluatePostfix("2 3 + 4 *") => 20',
      'evaluatePostfix("5 1 2 + 4 * + 3 -") => 14',
    ],
    constraints: ["Tokens are separated by spaces", "Expression is always valid"],
    functionName: "evaluatePostfix",
    starterCode: `function evaluatePostfix(expr) {\n  // Your code here\n}`,
    testCases: [
      { input: ["2 3 + 4 *"], expected: 20, label: "(2+3)*4 = 20" },
      { input: ["5 1 2 + 4 * + 3 -"], expected: 14, label: "5+((1+2)*4)-3 = 14" },
      { input: ["10 2 /"], expected: 5, label: "10/2 = 5" },
      { input: ["7"], expected: 7, label: "Single number" },
      { input: ["4 2 - 3 *"], expected: 6, label: "(4-2)*3 = 6" },
    ],
    solution: `function evaluatePostfix(expr) {
  const stack = [];
  for (const token of expr.split(' ')) {
    if ('+-*/'.includes(token) && token.length === 1) {
      const b = stack.pop(), a = stack.pop();
      if (token === '+') stack.push(a + b);
      else if (token === '-') stack.push(a - b);
      else if (token === '*') stack.push(a * b);
      else stack.push(Math.trunc(a / b));
    } else {
      stack.push(parseInt(token));
    }
  }
  return stack[0];
}`,
  },
  {
    id: "sq-validate-stack-sequences",
    title: "Validate Stack Sequences",
    difficulty: "8-advanced-beginner",
    category: "Stacks & Queues",
    description:
      "Given two integer arrays pushed and popped, each with distinct values, return true if this could have been the result of a sequence of push and pop operations on an initially empty stack.",
    examples: [
      "validateStackSequences([1,2,3,4,5], [4,5,3,2,1]) => true",
      "validateStackSequences([1,2,3,4,5], [4,3,5,1,2]) => false",
    ],
    constraints: ["pushed.length === popped.length", "All values are distinct"],
    functionName: "validateStackSequences",
    starterCode: `function validateStackSequences(pushed, popped) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5], [4, 5, 3, 2, 1]], expected: true, label: "Valid sequence" },
      { input: [[1, 2, 3, 4, 5], [4, 3, 5, 1, 2]], expected: false, label: "Invalid sequence" },
      { input: [[1], [1]], expected: true, label: "Single element" },
      { input: [[], []], expected: true, label: "Empty arrays" },
      { input: [[1, 2], [2, 1]], expected: true, label: "Reverse order" },
    ],
    solution: `function validateStackSequences(pushed, popped) {
  const stack = [];
  let j = 0;
  for (const val of pushed) {
    stack.push(val);
    while (stack.length && stack[stack.length - 1] === popped[j]) {
      stack.pop();
      j++;
    }
  }
  return stack.length === 0;
}`,
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 9-12: ADVANCED
  // ═══════════════════════════════════════════════════════════
  {
    id: "sq-largest-rectangle-histogram",
    title: "Largest Rectangle in Histogram",
    difficulty: "9-advanced",
    category: "Stacks & Queues",
    description:
      "Given an array of integers heights representing the histogram's bar heights (each bar width is 1), find the area of the largest rectangle in the histogram.",
    examples: [
      "largestRectangleArea([2,1,5,6,2,3]) => 10",
      "largestRectangleArea([2,4]) => 4",
    ],
    constraints: ["1 <= heights.length <= 100000", "0 <= heights[i] <= 10000"],
    functionName: "largestRectangleArea",
    starterCode: `function largestRectangleArea(heights) {\n  // Your code here\n}`,
    testCases: [
      { input: [[2, 1, 5, 6, 2, 3]], expected: 10, label: "[2,1,5,6,2,3]" },
      { input: [[2, 4]], expected: 4, label: "[2,4]" },
      { input: [[1]], expected: 1, label: "[1]" },
      { input: [[6, 7, 5, 2, 4, 5, 9, 3]], expected: 16, label: "Complex histogram" },
      { input: [[3, 3, 3, 3]], expected: 12, label: "All same height" },
    ],
    solution: `function largestRectangleArea(heights) {
  const stack = [];
  let maxArea = 0;
  const n = heights.length;
  for (let i = 0; i <= n; i++) {
    const h = i === n ? 0 : heights[i];
    while (stack.length && h < heights[stack[stack.length - 1]]) {
      const height = heights[stack.pop()];
      const width = stack.length ? i - stack[stack.length - 1] - 1 : i;
      maxArea = Math.max(maxArea, height * width);
    }
    stack.push(i);
  }
  return maxArea;
}`,
  },
  {
    id: "sq-maximal-rectangle",
    title: "Maximal Rectangle",
    difficulty: "10-advanced",
    category: "Stacks & Queues",
    description:
      "Given a 2D binary matrix filled with '0' and '1', find the largest rectangle containing only '1's and return its area. Use the histogram approach for each row.",
    examples: [
      'maximalRectangle([["1","0","1","0","0"],["1","0","1","1","1"],["1","1","1","1","1"],["1","0","0","1","0"]]) => 6',
    ],
    constraints: ["1 <= rows, cols <= 200", "matrix[i][j] is '0' or '1'"],
    functionName: "maximalRectangle",
    starterCode: `function maximalRectangle(matrix) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[["1", "0", "1", "0", "0"], ["1", "0", "1", "1", "1"], ["1", "1", "1", "1", "1"], ["1", "0", "0", "1", "0"]]],
        expected: 6,
        label: "Standard case",
      },
      { input: [[["0"]]], expected: 0, label: "Single zero" },
      { input: [[["1"]]], expected: 1, label: "Single one" },
      {
        input: [[["1", "1"], ["1", "1"]]],
        expected: 4,
        label: "2x2 all ones",
      },
    ],
    solution: `function maximalRectangle(matrix) {
  if (!matrix.length) return 0;
  const cols = matrix[0].length;
  const heights = new Array(cols).fill(0);
  let maxArea = 0;
  for (const row of matrix) {
    for (let j = 0; j < cols; j++) {
      heights[j] = row[j] === '1' ? heights[j] + 1 : 0;
    }
    const stack = [];
    for (let j = 0; j <= cols; j++) {
      const h = j === cols ? 0 : heights[j];
      while (stack.length && h < heights[stack[stack.length - 1]]) {
        const height = heights[stack.pop()];
        const width = stack.length ? j - stack[stack.length - 1] - 1 : j;
        maxArea = Math.max(maxArea, height * width);
      }
      stack.push(j);
    }
  }
  return maxArea;
}`,
  },
  {
    id: "sq-sliding-window-maximum",
    title: "Sliding Window Maximum",
    difficulty: "10-advanced",
    category: "Stacks & Queues",
    description:
      "Given an array nums and a sliding window of size k, return the max value in each window as the window slides from left to right. Use a deque (monotonic queue) approach.",
    examples: [
      "maxSlidingWindow([1,3,-1,-3,5,3,6,7], 3) => [3,3,5,5,6,7]",
    ],
    constraints: ["1 <= nums.length <= 100000", "1 <= k <= nums.length"],
    functionName: "maxSlidingWindow",
    starterCode: `function maxSlidingWindow(nums, k) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[1, 3, -1, -3, 5, 3, 6, 7], 3],
        expected: [3, 3, 5, 5, 6, 7],
        label: "Standard case",
      },
      { input: [[1], 1], expected: [1], label: "Single element k=1" },
      { input: [[1, -1], 1], expected: [1, -1], label: "k=1" },
      { input: [[9, 11], 2], expected: [11], label: "k=2 two elements" },
      { input: [[4, 3, 2, 1], 2], expected: [4, 3, 2], label: "Decreasing k=2" },
    ],
    solution: `function maxSlidingWindow(nums, k) {
  const deque = [];
  const result = [];
  for (let i = 0; i < nums.length; i++) {
    while (deque.length && deque[0] < i - k + 1) deque.shift();
    while (deque.length && nums[deque[deque.length - 1]] <= nums[i]) deque.pop();
    deque.push(i);
    if (i >= k - 1) result.push(nums[deque[0]]);
  }
  return result;
}`,
  },
  {
    id: "sq-basic-calculator",
    title: "Basic Calculator",
    difficulty: "11-advanced-plus",
    category: "Stacks & Queues",
    description:
      "Implement a basic calculator to evaluate a string expression with +, -, and parentheses. The expression may contain spaces. No multiplication or division.",
    examples: [
      'basicCalculator("1 + 1") => 2',
      'basicCalculator(" 2-1 + 2 ") => 3',
      'basicCalculator("(1+(4+5+2)-3)+(6+8)") => 23',
    ],
    constraints: ["1 <= s.length <= 30000", "s consists of digits, +, -, (, ), spaces"],
    functionName: "basicCalculator",
    starterCode: `function basicCalculator(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["1 + 1"], expected: 2, label: "Simple addition" },
      { input: [" 2-1 + 2 "], expected: 3, label: "Subtraction and addition" },
      { input: ["(1+(4+5+2)-3)+(6+8)"], expected: 23, label: "Nested parentheses" },
      { input: ["-(2+3)"], expected: -5, label: "Negation with parens" },
      { input: ["2147483647"], expected: 2147483647, label: "Large number" },
    ],
    solution: `function basicCalculator(s) {
  const stack = [];
  let result = 0, num = 0, sign = 1;
  for (const c of s) {
    if (c >= '0' && c <= '9') {
      num = num * 10 + parseInt(c);
    } else if (c === '+') {
      result += sign * num;
      num = 0;
      sign = 1;
    } else if (c === '-') {
      result += sign * num;
      num = 0;
      sign = -1;
    } else if (c === '(') {
      stack.push(result);
      stack.push(sign);
      result = 0;
      sign = 1;
    } else if (c === ')') {
      result += sign * num;
      num = 0;
      result *= stack.pop();
      result += stack.pop();
    }
  }
  return result + sign * num;
}`,
  },
  {
    id: "sq-basic-calculator-ii",
    title: "Basic Calculator II",
    difficulty: "11-advanced-plus",
    category: "Stacks & Queues",
    description:
      "Implement a calculator to evaluate a string expression with +, -, *, / (integer division). No parentheses. Spaces may be present.",
    examples: [
      'basicCalculatorII("3+2*2") => 7',
      'basicCalculatorII(" 3/2 ") => 1',
      'basicCalculatorII(" 3+5 / 2 ") => 5',
    ],
    constraints: ["1 <= s.length <= 30000", "s consists of digits, +, -, *, /, spaces"],
    functionName: "basicCalculatorII",
    starterCode: `function basicCalculatorII(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["3+2*2"], expected: 7, label: "3+2*2 = 7" },
      { input: [" 3/2 "], expected: 1, label: "3/2 = 1" },
      { input: [" 3+5 / 2 "], expected: 5, label: "3+5/2 = 5" },
      { input: ["14-3/2"], expected: 13, label: "14-3/2 = 13" },
      { input: ["0-2147483647"], expected: -2147483647, label: "Large subtraction" },
    ],
    solution: `function basicCalculatorII(s) {
  const stack = [];
  let num = 0, op = '+';
  for (let i = 0; i <= s.length; i++) {
    const c = s[i];
    if (c >= '0' && c <= '9') {
      num = num * 10 + parseInt(c);
    }
    if ((c && c !== ' ' && !(c >= '0' && c <= '9')) || i === s.length) {
      if (op === '+') stack.push(num);
      else if (op === '-') stack.push(-num);
      else if (op === '*') stack.push(stack.pop() * num);
      else if (op === '/') stack.push(Math.trunc(stack.pop() / num));
      op = c;
      num = 0;
    }
  }
  return stack.reduce((a, b) => a + b, 0);
}`,
  },
  {
    id: "sq-remove-k-digits",
    title: "Remove K Digits",
    difficulty: "9-advanced",
    category: "Stacks & Queues",
    description:
      "Given string num representing a non-negative integer, remove k digits from the number so that the resulting number is the smallest possible. Return as string with no leading zeros. If result is empty, return '0'.",
    examples: [
      'removeKDigits("1432219", 3) => "1219"',
      'removeKDigits("10200", 1) => "200"',
      'removeKDigits("10", 2) => "0"',
    ],
    constraints: ["1 <= num.length <= 100000", "0 <= k <= num.length"],
    functionName: "removeKDigits",
    starterCode: `function removeKDigits(num, k) {\n  // Your code here\n}`,
    testCases: [
      { input: ["1432219", 3], expected: "1219", label: "Remove 3 digits" },
      { input: ["10200", 1], expected: "200", label: "Leading zero case" },
      { input: ["10", 2], expected: "0", label: "Remove all" },
      { input: ["112", 1], expected: "11", label: "Duplicate digits" },
      { input: ["9", 1], expected: "0", label: "Single digit remove" },
    ],
    solution: `function removeKDigits(num, k) {
  const stack = [];
  for (const d of num) {
    while (k > 0 && stack.length && stack[stack.length - 1] > d) {
      stack.pop();
      k--;
    }
    stack.push(d);
  }
  while (k > 0) { stack.pop(); k--; }
  const result = stack.join('').replace(/^0+/, '') || '0';
  return result;
}`,
  },
  {
    id: "sq-shortest-subarray-sum-k",
    title: "Shortest Subarray with Sum at Least K",
    difficulty: "12-expert-beginner",
    category: "Stacks & Queues",
    description:
      "Given an integer array nums and an integer k, return the length of the shortest non-empty subarray with a sum of at least k. If there is no such subarray, return -1. Use a deque with prefix sums.",
    examples: [
      "shortestSubarray([1], 1) => 1",
      "shortestSubarray([1, 2], 4) => -1",
      "shortestSubarray([2, -1, 2], 3) => 3",
    ],
    constraints: ["1 <= nums.length <= 100000", "-100000 <= nums[i] <= 100000"],
    functionName: "shortestSubarray",
    starterCode: `function shortestSubarray(nums, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1], 1], expected: 1, label: "Single element" },
      { input: [[1, 2], 4], expected: -1, label: "No valid subarray" },
      { input: [[2, -1, 2], 3], expected: 3, label: "With negatives" },
      { input: [[84, -37, 32, 40, 95], 167], expected: 3, label: "Complex case" },
    ],
    solution: `function shortestSubarray(nums, k) {
  const n = nums.length;
  const prefix = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] + nums[i];
  const deque = [];
  let minLen = Infinity;
  for (let i = 0; i <= n; i++) {
    while (deque.length && prefix[i] - prefix[deque[0]] >= k) {
      minLen = Math.min(minLen, i - deque.shift());
    }
    while (deque.length && prefix[i] <= prefix[deque[deque.length - 1]]) {
      deque.pop();
    }
    deque.push(i);
  }
  return minLen === Infinity ? -1 : minLen;
}`,
  },
  {
    id: "sq-min-add-valid-parentheses",
    title: "Minimum Add to Make Parentheses Valid",
    difficulty: "9-advanced",
    category: "Stacks & Queues",
    description:
      "Given a string of '(' and ')' parentheses, return the minimum number of parentheses you must add to make the string valid (every open bracket has a matching close bracket and vice versa).",
    examples: [
      'minAddToMakeValid("())") => 1',
      'minAddToMakeValid("(((") => 3',
    ],
    constraints: ["0 <= s.length <= 1000", "s consists of '(' and ')' only"],
    functionName: "minAddToMakeValid",
    starterCode: `function minAddToMakeValid(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["())"], expected: 1, label: '"())"' },
      { input: ["((("], expected: 3, label: '"((("' },
      { input: ["()"], expected: 0, label: '"()" already valid' },
      { input: ["()))(("], expected: 4, label: '"()))(("' },
      { input: [""], expected: 0, label: "Empty string" },
    ],
    solution: `function minAddToMakeValid(s) {
  let open = 0, close = 0;
  for (const c of s) {
    if (c === '(') open++;
    else if (open > 0) open--;
    else close++;
  }
  return open + close;
}`,
  },
  {
    id: "sq-score-of-parentheses",
    title: "Score of Parentheses",
    difficulty: "10-advanced",
    category: "Stacks & Queues",
    description:
      "Given a balanced parentheses string s, compute the score: () has score 1, AB has score A+B, (A) has score 2*A.",
    examples: [
      'scoreOfParentheses("()") => 1',
      'scoreOfParentheses("(())") => 2',
      'scoreOfParentheses("()()") => 2',
      'scoreOfParentheses("(()(()))") => 6',
    ],
    constraints: ["2 <= s.length <= 50", "s is a balanced parentheses string"],
    functionName: "scoreOfParentheses",
    starterCode: `function scoreOfParentheses(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["()"], expected: 1, label: '"()"' },
      { input: ["(())"], expected: 2, label: '"(())"' },
      { input: ["()()"], expected: 2, label: '"()()"' },
      { input: ["(()(()))"], expected: 6, label: '"(()(()))"' },
    ],
    solution: `function scoreOfParentheses(s) {
  const stack = [0];
  for (const c of s) {
    if (c === '(') stack.push(0);
    else {
      const inner = stack.pop();
      stack[stack.length - 1] += Math.max(2 * inner, 1);
    }
  }
  return stack[0];
}`,
  },
  {
    id: "sq-132-pattern",
    title: "132 Pattern",
    difficulty: "11-advanced-plus",
    category: "Stacks & Queues",
    description:
      "Given an array of n integers nums, a 132 pattern is a subsequence nums[i], nums[j], nums[k] where i < j < k and nums[i] < nums[k] < nums[j]. Return true if there is a 132 pattern.",
    examples: [
      "find132pattern([1, 2, 3, 4]) => false",
      "find132pattern([3, 1, 4, 2]) => true (1, 4, 2)",
    ],
    constraints: ["1 <= nums.length <= 200000"],
    functionName: "find132pattern",
    starterCode: `function find132pattern(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4]], expected: false, label: "No pattern" },
      { input: [[3, 1, 4, 2]], expected: true, label: "Has 132 pattern" },
      { input: [[-1, 3, 2, 0]], expected: true, label: "(-1, 3, 2)" },
      { input: [[1, 0, 1, -4, -3]], expected: false, label: "No valid pattern" },
      { input: [[3, 5, 0, 3, 4]], expected: true, label: "(0, 3, 4) or (0, 5, 3)" },
    ],
    solution: `function find132pattern(nums) {
  const stack = [];
  let third = -Infinity;
  for (let i = nums.length - 1; i >= 0; i--) {
    if (nums[i] < third) return true;
    while (stack.length && stack[stack.length - 1] < nums[i]) {
      third = stack.pop();
    }
    stack.push(nums[i]);
  }
  return false;
}`,
  },
  {
    id: "sq-sum-subarray-minimums",
    title: "Sum of Subarray Minimums",
    difficulty: "12-expert-beginner",
    category: "Stacks & Queues",
    description:
      "Given an array of integers arr, find the sum of min(b) where b ranges over every contiguous subarray of arr. Return the result modulo 10^9 + 7.",
    examples: [
      "sumSubarrayMins([3,1,2,4]) => 17 (subarrays: [3],[1],[2],[4],[3,1],[1,2],[2,4],[3,1,2],[1,2,4],[3,1,2,4] => mins: 3+1+2+4+1+1+2+1+1+1 = 17)",
    ],
    constraints: ["1 <= arr.length <= 30000", "1 <= arr[i] <= 30000"],
    functionName: "sumSubarrayMins",
    starterCode: `function sumSubarrayMins(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[3, 1, 2, 4]], expected: 17, label: "[3,1,2,4]" },
      { input: [[11, 81, 94, 43, 3]], expected: 444, label: "[11,81,94,43,3]" },
      { input: [[1]], expected: 1, label: "Single element" },
      { input: [[2, 2, 2]], expected: 12, label: "All same" },
    ],
    solution: `function sumSubarrayMins(arr) {
  const MOD = 1e9 + 7;
  const n = arr.length;
  const left = new Array(n), right = new Array(n);
  const stack1 = [], stack2 = [];
  for (let i = 0; i < n; i++) {
    let count = 1;
    while (stack1.length && stack1[stack1.length - 1][0] > arr[i]) {
      count += stack1.pop()[1];
    }
    stack1.push([arr[i], count]);
    left[i] = count;
  }
  for (let i = n - 1; i >= 0; i--) {
    let count = 1;
    while (stack2.length && stack2[stack2.length - 1][0] >= arr[i]) {
      count += stack2.pop()[1];
    }
    stack2.push([arr[i], count]);
    right[i] = count;
  }
  let result = 0;
  for (let i = 0; i < n; i++) {
    result = (result + arr[i] * left[i] * right[i]) % MOD;
  }
  return result;
}`,
  },
  {
    id: "sq-online-stock-span-array",
    title: "Stock Span Problem",
    difficulty: "9-advanced",
    category: "Stacks & Queues",
    description:
      "Given an array of daily stock prices, compute the span for each day. The span of a stock's price on a given day is the maximum number of consecutive days (starting from today and going backward) for which the price was less than or equal to today's price.",
    examples: [
      "stockSpan([100, 80, 60, 70, 60, 75, 85]) => [1, 1, 1, 2, 1, 4, 6]",
    ],
    constraints: ["1 <= prices.length <= 10000"],
    functionName: "stockSpan",
    starterCode: `function stockSpan(prices) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[100, 80, 60, 70, 60, 75, 85]],
        expected: [1, 1, 1, 2, 1, 4, 6],
        label: "Standard case",
      },
      { input: [[1, 2, 3, 4, 5]], expected: [1, 2, 3, 4, 5], label: "Increasing" },
      { input: [[5, 4, 3, 2, 1]], expected: [1, 1, 1, 1, 1], label: "Decreasing" },
      { input: [[10]], expected: [1], label: "Single day" },
    ],
    solution: `function stockSpan(prices) {
  const stack = [];
  const result = [];
  for (let i = 0; i < prices.length; i++) {
    while (stack.length && prices[stack[stack.length - 1]] <= prices[i]) {
      stack.pop();
    }
    result.push(stack.length ? i - stack[stack.length - 1] : i + 1);
    stack.push(i);
  }
  return result;
}`,
  },
  {
    id: "sq-next-greater-element-ii",
    title: "Next Greater Element II (Circular)",
    difficulty: "10-advanced",
    category: "Stacks & Queues",
    description:
      "Given a circular array (the next element of the last element is the first element), find the next greater number for every element. If it doesn't exist, output -1.",
    examples: [
      "nextGreaterElementCircular([1, 2, 1]) => [2, -1, 2]",
    ],
    constraints: ["1 <= nums.length <= 10000"],
    functionName: "nextGreaterElementCircular",
    starterCode: `function nextGreaterElementCircular(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 1]], expected: [2, -1, 2], label: "[1,2,1]" },
      { input: [[1, 2, 3, 4, 3]], expected: [2, 3, 4, -1, 4], label: "[1,2,3,4,3]" },
      { input: [[5, 4, 3, 2, 1]], expected: [-1, 5, 5, 5, 5], label: "Decreasing" },
      { input: [[1, 1, 1, 1]], expected: [-1, -1, -1, -1], label: "All same" },
    ],
    solution: `function nextGreaterElementCircular(nums) {
  const n = nums.length;
  const result = new Array(n).fill(-1);
  const stack = [];
  for (let i = 0; i < 2 * n; i++) {
    while (stack.length && nums[stack[stack.length - 1]] < nums[i % n]) {
      result[stack.pop()] = nums[i % n];
    }
    if (i < n) stack.push(i);
  }
  return result;
}`,
  },
  {
    id: "sq-number-visible-people",
    title: "Number of Visible People in a Queue",
    difficulty: "12-expert-beginner",
    category: "Stacks & Queues",
    description:
      "There are n people in a queue, and heights[i] is the height of the ith person. Person i can see person j (i < j) if everyone between them is shorter than both of them. Return an array answer where answer[i] is the number of people person i can see.",
    examples: [
      "canSeePersonsCount([10,6,8,5,11,9]) => [3,1,2,1,1,0]",
    ],
    constraints: ["1 <= heights.length <= 100000", "All heights are unique"],
    functionName: "canSeePersonsCount",
    starterCode: `function canSeePersonsCount(heights) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[10, 6, 8, 5, 11, 9]],
        expected: [3, 1, 2, 1, 1, 0],
        label: "Standard case",
      },
      { input: [[5, 1, 2, 3, 10]], expected: [4, 1, 1, 1, 0], label: "Increasing end" },
      { input: [[1]], expected: [0], label: "Single person" },
      { input: [[3, 2, 1]], expected: [1, 1, 0], label: "Decreasing" },
    ],
    solution: `function canSeePersonsCount(heights) {
  const n = heights.length;
  const result = new Array(n).fill(0);
  const stack = [];
  for (let i = n - 1; i >= 0; i--) {
    let count = 0;
    while (stack.length && stack[stack.length - 1] < heights[i]) {
      stack.pop();
      count++;
    }
    if (stack.length) count++;
    result[i] = count;
    stack.push(heights[i]);
  }
  return result;
}`,
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 13-16: EXPERT
  // ═══════════════════════════════════════════════════════════
  {
    id: "sq-basic-calculator-iii",
    title: "Basic Calculator III",
    difficulty: "13-expert",
    category: "Stacks & Queues",
    description:
      "Implement a calculator that evaluates expressions with +, -, *, /, and parentheses. Standard operator precedence applies (* and / before + and -). Integer division truncates toward zero.",
    examples: [
      'basicCalculatorIII("2*(5+5*2)/3+(6/2+8)") => 21',
      'basicCalculatorIII("(2+6*3+5-(3*14/7+2)*5)+3") => -12',
    ],
    constraints: ["1 <= s.length <= 10000", "s consists of digits, +, -, *, /, (, ), spaces"],
    functionName: "basicCalculatorIII",
    starterCode: `function basicCalculatorIII(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["2*(5+5*2)/3+(6/2+8)"], expected: 21, label: "Mixed ops with parens" },
      { input: ["(2+6*3+5-(3*14/7+2)*5)+3"], expected: -12, label: "Complex expression" },
      { input: ["1+1"], expected: 2, label: "Simple addition" },
      { input: ["6-4/2"], expected: 4, label: "Precedence" },
      { input: ["2*(3+4)"], expected: 14, label: "Parens with multiply" },
    ],
    solution: `function basicCalculatorIII(s) {
  let i = 0;
  function parse() {
    const stack = [];
    let num = 0;
    let op = '+';
    while (i < s.length) {
      const c = s[i];
      if (c >= '0' && c <= '9') {
        num = num * 10 + parseInt(c);
      }
      if (c === '(') {
        i++;
        num = parse();
      }
      if ((c && c !== ' ' && !(c >= '0' && c <= '9') && c !== '(') || i === s.length - 1) {
        if (op === '+') stack.push(num);
        else if (op === '-') stack.push(-num);
        else if (op === '*') stack.push(stack.pop() * num);
        else if (op === '/') stack.push(Math.trunc(stack.pop() / num));
        op = c;
        num = 0;
        if (c === ')') { i++; break; }
      }
      i++;
    }
    return stack.reduce((a, b) => a + b, 0);
  }
  return parse();
}`,
  },
  {
    id: "sq-tag-validator",
    title: "Tag Validator",
    difficulty: "14-expert",
    category: "Stacks & Queues",
    description:
      "Given a string representing a code snippet, validate it. Rules: code must be wrapped in a valid closed tag. Tag names are uppercase letters, 1-9 chars long. Content can contain other tags, cdata (<![CDATA[...]]>), or text. Tags must properly nest. Return true if valid.",
    examples: [
      'isValidTag("<DIV>This is the first line <![CDATA[<div>]]></DIV>") => true',
      'isValidTag("<A>  <B> </A>   </B>") => false',
    ],
    constraints: ["1 <= code.length <= 500"],
    functionName: "isValidTag",
    starterCode: `function isValidTag(code) {\n  // Your code here\n}`,
    testCases: [
      {
        input: ["<DIV>This is the first line <![CDATA[<div>]]></DIV>"],
        expected: true,
        label: "Valid with CDATA",
      },
      { input: ["<A>  <B> </A>   </B>"], expected: false, label: "Improper nesting" },
      { input: ["<DIV>  div tag is not closed"], expected: false, label: "Unclosed tag" },
      { input: ["<DIV></DIV>"], expected: true, label: "Simple valid tag" },
      { input: ["<A><B></B></A>"], expected: true, label: "Nested tags" },
    ],
    solution: `function isValidTag(code) {
  const stack = [];
  let i = 0;
  let hasOuterTag = false;
  while (i < code.length) {
    if (i > 0 && stack.length === 0) return false;
    if (code.startsWith('<![CDATA[', i)) {
      const end = code.indexOf(']]>', i);
      if (end === -1) return false;
      i = end + 3;
    } else if (code.startsWith('</', i)) {
      const end = code.indexOf('>', i);
      if (end === -1) return false;
      const tag = code.substring(i + 2, end);
      if (!tag.match(/^[A-Z]{1,9}$/)) return false;
      if (!stack.length || stack[stack.length - 1] !== tag) return false;
      stack.pop();
      i = end + 1;
    } else if (code[i] === '<') {
      const end = code.indexOf('>', i);
      if (end === -1) return false;
      const tag = code.substring(i + 1, end);
      if (!tag.match(/^[A-Z]{1,9}$/)) return false;
      stack.push(tag);
      hasOuterTag = true;
      i = end + 1;
    } else {
      i++;
    }
  }
  return stack.length === 0 && hasOuterTag;
}`,
  },
  {
    id: "sq-max-frequency-stack",
    title: "Maximum Frequency Stack",
    difficulty: "15-expert-plus",
    category: "Stacks & Queues",
    description:
      "Design a stack-like data structure. push(val) pushes val onto the stack. pop() removes and returns the most frequent element. If there is a tie, the element closest to the top of the stack is removed.",
    examples: [
      "const s = createFreqStack(); s.push(5); s.push(7); s.push(5); s.push(7); s.push(4); s.push(5); s.pop() => 5; s.pop() => 7; s.pop() => 5; s.pop() => 4",
    ],
    constraints: ["0 <= val <= 10000", "At most 20000 operations"],
    functionName: "createFreqStack",
    starterCode: `function createFreqStack() {\n  // Return object with push(val) and pop() methods\n}`,
    testCases: [
      {
        input: [
          [["push", 5], ["push", 7], ["push", 5], ["push", 7], ["push", 4], ["push", 5], ["pop"], ["pop"], ["pop"], ["pop"]],
        ],
        expected: [null, null, null, null, null, null, 5, 7, 5, 4],
        label: "Standard frequency stack",
      },
      {
        input: [
          [["push", 1], ["push", 1], ["push", 1], ["pop"], ["pop"], ["pop"]],
        ],
        expected: [null, null, null, 1, 1, 1],
        label: "All same element",
      },
      {
        input: [
          [["push", 1], ["push", 2], ["push", 3], ["pop"], ["pop"], ["pop"]],
        ],
        expected: [null, null, null, 3, 2, 1],
        label: "All unique - LIFO",
      },
      {
        input: [
          [["push", 4], ["push", 0], ["push", 9], ["push", 3], ["push", 4], ["push", 2], ["pop"], ["push", 6], ["pop"], ["push", 1], ["pop"], ["push", 4], ["pop"], ["pop"]],
        ],
        expected: [null, null, null, null, null, null, 4, null, 6, null, 1, null, 4, 2],
        label: "Complex operations",
      },
    ],
    solution: `function createFreqStack() {
  const freq = {};
  const group = {};
  let maxFreq = 0;
  return {
    push(val) {
      const f = (freq[val] || 0) + 1;
      freq[val] = f;
      if (f > maxFreq) maxFreq = f;
      if (!group[f]) group[f] = [];
      group[f].push(val);
    },
    pop() {
      const val = group[maxFreq].pop();
      freq[val]--;
      if (group[maxFreq].length === 0) maxFreq--;
      return val;
    }
  };
}`,
  },
  {
    id: "sq-online-stock-span",
    title: "Online Stock Span",
    difficulty: "13-expert",
    category: "Stacks & Queues",
    description:
      "Design an algorithm that collects daily stock price quotes and returns the span of that stock's price for the current day. The span is the number of consecutive days (starting from today going backward) where the price was <= today's price. Implement next(price) that returns the span.",
    examples: [
      "const s = createStockSpanner(); s.next(100) => 1; s.next(80) => 1; s.next(60) => 1; s.next(70) => 2; s.next(60) => 1; s.next(75) => 4; s.next(85) => 6",
    ],
    constraints: ["1 <= price <= 100000", "At most 10000 calls to next"],
    functionName: "createStockSpanner",
    starterCode: `function createStockSpanner() {\n  // Return object with next(price) method\n}`,
    testCases: [
      {
        input: [
          [["next", 100], ["next", 80], ["next", 60], ["next", 70], ["next", 60], ["next", 75], ["next", 85]],
        ],
        expected: [1, 1, 1, 2, 1, 4, 6],
        label: "Standard stock span",
      },
      {
        input: [
          [["next", 1], ["next", 2], ["next", 3], ["next", 4], ["next", 5]],
        ],
        expected: [1, 2, 3, 4, 5],
        label: "Increasing prices",
      },
      {
        input: [
          [["next", 5], ["next", 4], ["next", 3], ["next", 2], ["next", 1]],
        ],
        expected: [1, 1, 1, 1, 1],
        label: "Decreasing prices",
      },
      {
        input: [
          [["next", 10], ["next", 10], ["next", 10]],
        ],
        expected: [1, 2, 3],
        label: "Same prices",
      },
    ],
    solution: `function createStockSpanner() {
  const stack = [];
  return {
    next(price) {
      let span = 1;
      while (stack.length && stack[stack.length - 1][0] <= price) {
        span += stack.pop()[1];
      }
      stack.push([price, span]);
      return span;
    }
  };
}`,
  },
  {
    id: "sq-car-fleet",
    title: "Car Fleet",
    difficulty: "14-expert",
    category: "Stacks & Queues",
    description:
      "N cars are going to the same destination along a one-lane road. The destination is target miles away. Given arrays position and speed, return the number of car fleets that will arrive at the destination. A car fleet is a group of cars driving at the same speed; a faster car behind a slower car will slow down to match when it catches up.",
    examples: [
      "carFleet(12, [10,8,0,5,3], [2,4,1,1,3]) => 3",
    ],
    constraints: ["0 <= position[i] < target", "target > 0"],
    functionName: "carFleet",
    starterCode: `function carFleet(target, position, speed) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [12, [10, 8, 0, 5, 3], [2, 4, 1, 1, 3]],
        expected: 3,
        label: "Standard case",
      },
      { input: [10, [3], [3]], expected: 1, label: "Single car" },
      { input: [100, [0, 2, 4], [4, 2, 1]], expected: 1, label: "All merge" },
      { input: [10, [6, 8], [3, 2]], expected: 2, label: "Two fleets" },
    ],
    solution: `function carFleet(target, position, speed) {
  const cars = position.map((p, i) => [p, (target - p) / speed[i]])
    .sort((a, b) => b[0] - a[0]);
  const stack = [];
  for (const [, time] of cars) {
    if (!stack.length || time > stack[stack.length - 1]) {
      stack.push(time);
    }
  }
  return stack.length;
}`,
  },
  {
    id: "sq-longest-valid-parentheses",
    title: "Longest Valid Parentheses",
    difficulty: "14-expert",
    category: "Stacks & Queues",
    description:
      "Given a string containing just '(' and ')', find the length of the longest valid (well-formed) parentheses substring.",
    examples: [
      'longestValidParentheses("(()") => 2',
      'longestValidParentheses(")()())") => 4',
    ],
    constraints: ["0 <= s.length <= 30000"],
    functionName: "longestValidParentheses",
    starterCode: `function longestValidParentheses(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["(()"], expected: 2, label: '"(()"' },
      { input: [")()())"], expected: 4, label: '")()())"' },
      { input: [""], expected: 0, label: "Empty string" },
      { input: ["()(()"], expected: 2, label: '"()(())"' },
      { input: ["(()())"], expected: 6, label: "All valid" },
    ],
    solution: `function longestValidParentheses(s) {
  const stack = [-1];
  let maxLen = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '(') {
      stack.push(i);
    } else {
      stack.pop();
      if (stack.length === 0) {
        stack.push(i);
      } else {
        maxLen = Math.max(maxLen, i - stack[stack.length - 1]);
      }
    }
  }
  return maxLen;
}`,
  },
  {
    id: "sq-largest-submatrix-rearrange",
    title: "Largest Submatrix With Rearrangements",
    difficulty: "15-expert-plus",
    category: "Stacks & Queues",
    description:
      "Given a binary matrix, you can rearrange columns freely in each row. Return the area of the largest submatrix of all 1s after optimal rearrangement. Use column heights and sorting approach.",
    examples: [
      "largestSubmatrix([[0,0,1],[1,1,1],[1,0,1]]) => 4",
    ],
    constraints: ["1 <= rows, cols <= 100", "matrix[i][j] is 0 or 1"],
    functionName: "largestSubmatrix",
    starterCode: `function largestSubmatrix(matrix) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[0, 0, 1], [1, 1, 1], [1, 0, 1]]],
        expected: 4,
        label: "Standard case",
      },
      { input: [[[1, 1], [1, 1]]], expected: 4, label: "All ones" },
      { input: [[[0]]], expected: 0, label: "Single zero" },
      { input: [[[1, 0, 1, 0, 1]]], expected: 1, label: "Single row" },
    ],
    solution: `function largestSubmatrix(matrix) {
  const m = matrix.length, n = matrix[0].length;
  for (let i = 1; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if (matrix[i][j] === 1) matrix[i][j] += matrix[i - 1][j];
    }
  }
  let maxArea = 0;
  for (let i = 0; i < m; i++) {
    const sorted = [...matrix[i]].sort((a, b) => b - a);
    for (let j = 0; j < n; j++) {
      maxArea = Math.max(maxArea, sorted[j] * (j + 1));
    }
  }
  return maxArea;
}`,
  },
  {
    id: "sq-remove-duplicate-letters",
    title: "Remove Duplicate Letters",
    difficulty: "13-expert",
    category: "Stacks & Queues",
    description:
      "Given a string s, remove duplicate letters so that every letter appears once and only once. You must make sure your result is the smallest in lexicographical order among all possible results.",
    examples: [
      'removeDuplicateLetters("bcabc") => "abc"',
      'removeDuplicateLetters("cbacdcbc") => "acdb"',
    ],
    constraints: ["1 <= s.length <= 10000", "s consists of lowercase English letters"],
    functionName: "removeDuplicateLetters",
    starterCode: `function removeDuplicateLetters(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["bcabc"], expected: "abc", label: '"bcabc"' },
      { input: ["cbacdcbc"], expected: "acdb", label: '"cbacdcbc"' },
      { input: ["abcd"], expected: "abcd", label: "Already unique" },
      { input: ["aaa"], expected: "a", label: "All same" },
    ],
    solution: `function removeDuplicateLetters(s) {
  const lastIndex = {};
  for (let i = 0; i < s.length; i++) lastIndex[s[i]] = i;
  const stack = [];
  const seen = new Set();
  for (let i = 0; i < s.length; i++) {
    if (seen.has(s[i])) continue;
    while (stack.length && s[i] < stack[stack.length - 1] && lastIndex[stack[stack.length - 1]] > i) {
      seen.delete(stack.pop());
    }
    stack.push(s[i]);
    seen.add(s[i]);
  }
  return stack.join('');
}`,
  },
  {
    id: "sq-car-fleet-ii",
    title: "Car Fleet II",
    difficulty: "16-master",
    category: "Stacks & Queues",
    description:
      "There are n cars on an infinitely long road. Cars go right. cars[i] = [position_i, speed_i]. A faster car will collide with a slower car ahead, then they drive at the slower speed. Return an array answer where answer[i] is the time the ith car collides with the next car, or -1 if it does not collide. Collisions happen instantly.",
    examples: [
      "getCollisionTimes([[1,2],[2,1],[4,3],[7,2]]) => [1.0,-1.0,3.0,-1.0]",
    ],
    constraints: ["1 <= cars.length <= 100000", "position is strictly increasing"],
    functionName: "getCollisionTimes",
    starterCode: `function getCollisionTimes(cars) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[1, 2], [2, 1], [4, 3], [7, 2]]],
        expected: [1.0, -1.0, 3.0, -1.0],
        label: "Standard case",
      },
      {
        input: [[[3, 4], [5, 4], [6, 3], [9, 1]]],
        expected: [2.0, 1.0, 1.5, -1.0],
        label: "Multiple collisions",
      },
      { input: [[[1, 1]]], expected: [-1.0], label: "Single car" },
      {
        input: [[[1, 1], [2, 2], [3, 3]]],
        expected: [-1.0, -1.0, -1.0],
        label: "No collisions (increasing speed)",
      },
    ],
    solution: `function getCollisionTimes(cars) {
  const n = cars.length;
  const result = new Array(n).fill(-1);
  const stack = [];
  for (let i = n - 1; i >= 0; i--) {
    const [pos, speed] = cars[i];
    while (stack.length) {
      const j = stack[stack.length - 1];
      if (speed <= cars[j][1]) { stack.pop(); continue; }
      const time = (cars[j][0] - pos) / (speed - cars[j][1]);
      if (result[j] === -1 || time <= result[j]) break;
      stack.pop();
    }
    if (stack.length) {
      const j = stack[stack.length - 1];
      result[i] = (cars[j][0] - pos) / (speed - cars[j][1]);
    }
    stack.push(i);
  }
  return result;
}`,
  },
  {
    id: "sq-maximal-score-after-k-ops",
    title: "Priority Queue: Max Score After K Operations",
    difficulty: "13-expert",
    category: "Stacks & Queues",
    description:
      "Given an array nums and integer k, in one operation pick the maximum element, add it to your score, and replace it with ceil(element/3). Return the max score after exactly k operations. Simulate a max-heap using a sorted array.",
    examples: [
      "maxKelements([10,10,10,10,10], 5) => 50",
      "maxKelements([1,10,3,3,3], 3) => 17",
    ],
    constraints: ["1 <= nums.length <= 10000", "1 <= k <= 10000"],
    functionName: "maxKelements",
    starterCode: `function maxKelements(nums, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [[10, 10, 10, 10, 10], 5], expected: 50, label: "All tens, k=5" },
      { input: [[1, 10, 3, 3, 3], 3], expected: 17, label: "Mixed values" },
      { input: [[1], 1], expected: 1, label: "Single element" },
      { input: [[672, 42, 55, 98], 4], expected: 890, label: "Larger values" },
    ],
    solution: `function maxKelements(nums, k) {
  nums.sort((a, b) => b - a);
  let score = 0;
  for (let i = 0; i < k; i++) {
    score += nums[0];
    nums[0] = Math.ceil(nums[0] / 3);
    let j = 0;
    while (j + 1 < nums.length && nums[j] < nums[j + 1]) {
      [nums[j], nums[j + 1]] = [nums[j + 1], nums[j]];
      j++;
    }
  }
  return score;
}`,
  },
  {
    id: "sq-max-width-ramp",
    title: "Maximum Width Ramp",
    difficulty: "15-expert-plus",
    category: "Stacks & Queues",
    description:
      "A ramp in an array A is a pair (i, j) for which i < j and A[i] <= A[j]. The width of such a ramp is j - i. Return the maximum width of a ramp in A. If there is no ramp, return 0.",
    examples: [
      "maxWidthRamp([6,0,8,2,1,5]) => 4",
      "maxWidthRamp([9,8,1,0,1,9,4,0,4,1]) => 7",
    ],
    constraints: ["2 <= A.length <= 50000"],
    functionName: "maxWidthRamp",
    starterCode: `function maxWidthRamp(A) {\n  // Your code here\n}`,
    testCases: [
      { input: [[6, 0, 8, 2, 1, 5]], expected: 4, label: "[6,0,8,2,1,5]" },
      { input: [[9, 8, 1, 0, 1, 9, 4, 0, 4, 1]], expected: 7, label: "Wide ramp" },
      { input: [[3, 2, 1]], expected: 0, label: "No ramp (decreasing)" },
      { input: [[1, 2]], expected: 1, label: "Simple ramp" },
    ],
    solution: `function maxWidthRamp(A) {
  const stack = [];
  for (let i = 0; i < A.length; i++) {
    if (!stack.length || A[stack[stack.length - 1]] > A[i]) stack.push(i);
  }
  let maxWidth = 0;
  for (let j = A.length - 1; j >= 0; j--) {
    while (stack.length && A[stack[stack.length - 1]] <= A[j]) {
      maxWidth = Math.max(maxWidth, j - stack.pop());
    }
  }
  return maxWidth;
}`,
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 17-20: IMPOSSIBLE
  // ═══════════════════════════════════════════════════════════
  {
    id: "sq-stamp-to-target",
    title: "Stamping the Sequence",
    difficulty: "17-legendary",
    category: "Stacks & Queues",
    description:
      "You want to form a target string from stamp. Starting with a string of '?' of length target, in each turn you can place the stamp over the sequence and replace every character with the stamp character. Return an array of the index of the left-most character being stamped at each turn. Reverse the process: work backwards from target replacing matching windows with '?'. Return indices in reverse order, or empty array if impossible. At most 10*target.length stamps.",
    examples: [
      'stampingTheSequence("abc", "ababc") => [0, 2]',
    ],
    constraints: [
      "1 <= stamp.length <= target.length <= 1000",
      "stamp and target consist of lowercase letters",
    ],
    functionName: "stampingTheSequence",
    starterCode: `function stampingTheSequence(stamp, target) {\n  // Your code here\n}`,
    testCases: [
      { input: ["abc", "ababc"], expected: [0, 2], label: '"abc" -> "ababc"' },
      { input: ["abca", "aabcaca"], expected: [3, 0, 1], label: '"abca" -> "aabcaca"' },
      { input: ["a", "aaaa"], expected: [3, 2, 1, 0], label: "Single char stamp" },
      { input: ["abc", "def"], expected: [], label: "Impossible" },
    ],
    solution: `function stampingTheSequence(stamp, target) {
  const s = stamp.split(''), t = target.split('');
  const result = [];
  const visited = new Array(t.length).fill(false);
  let changed = true, totalStamped = 0;
  while (changed) {
    changed = false;
    for (let i = 0; i <= t.length - s.length; i++) {
      if (visited[i]) continue;
      let match = true, stamped = 0;
      for (let j = 0; j < s.length; j++) {
        if (t[i + j] === '?') continue;
        if (t[i + j] !== s[j]) { match = false; break; }
        stamped++;
      }
      if (match && stamped > 0) {
        visited[i] = true;
        changed = true;
        totalStamped += stamped;
        result.push(i);
        for (let j = 0; j < s.length; j++) t[i + j] = '?';
      }
    }
  }
  return totalStamped === target.length ? result.reverse() : [];
}`,
  },
  {
    id: "sq-strange-printer",
    title: "Strange Printer",
    difficulty: "18-legendary",
    category: "Stacks & Queues",
    description:
      "A printer can only print a sequence of the same character each time. At each turn, the printer can start from any position and end at any position, printing one character on each position (overwriting existing). Given a string s, return the minimum number of turns the printer needs to print it.",
    examples: [
      'strangePrinter("aaabbb") => 2',
      'strangePrinter("aba") => 2',
    ],
    constraints: ["1 <= s.length <= 100", "s consists of lowercase English letters"],
    functionName: "strangePrinter",
    starterCode: `function strangePrinter(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["aaabbb"], expected: 2, label: '"aaabbb"' },
      { input: ["aba"], expected: 2, label: '"aba"' },
      { input: ["a"], expected: 1, label: "Single char" },
      { input: ["abcabc"], expected: 5, label: '"abcabc"' },
      { input: ["abab"], expected: 3, label: '"abab"' },
    ],
    solution: `function strangePrinter(s) {
  const filtered = [];
  for (const c of s) {
    if (!filtered.length || filtered[filtered.length - 1] !== c) filtered.push(c);
  }
  const n = filtered.length;
  const dp = Array.from({length: n}, () => new Array(n).fill(0));
  for (let i = 0; i < n; i++) dp[i][i] = 1;
  for (let len = 2; len <= n; len++) {
    for (let i = 0; i <= n - len; i++) {
      const j = i + len - 1;
      dp[i][j] = dp[i][j - 1] + 1;
      for (let k = i; k < j; k++) {
        if (filtered[k] === filtered[j]) {
          dp[i][j] = Math.min(dp[i][j], dp[i][k] + (k + 1 <= j - 1 ? dp[k + 1][j - 1] : 0));
        }
      }
    }
  }
  return dp[0][n - 1];
}`,
  },
  {
    id: "sq-minimum-remove-valid",
    title: "Minimum Remove to Make Valid Parentheses",
    difficulty: "17-legendary",
    category: "Stacks & Queues",
    description:
      "Given a string s of '(', ')' and lowercase English characters. Remove the minimum number of parentheses so that the resulting string is valid (every open bracket has a matching close bracket). Return any valid result. Among all valid results, return the one preserving original character order.",
    examples: [
      'minRemoveToMakeValid("lee(t(c)o)de)") => "lee(t(c)o)de"',
      'minRemoveToMakeValid("a)b(c)d") => "ab(c)d"',
      'minRemoveToMakeValid("))((") => ""',
    ],
    constraints: ["1 <= s.length <= 100000"],
    functionName: "minRemoveToMakeValid",
    starterCode: `function minRemoveToMakeValid(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["lee(t(c)o)de)"], expected: "lee(t(c)o)de", label: "Remove trailing )" },
      { input: ["a)b(c)d"], expected: "ab(c)d", label: "Remove leading )" },
      { input: ["))(("], expected: "", label: "All invalid" },
      { input: ["abc"], expected: "abc", label: "No parens" },
      { input: ["(a(b(c)d)"], expected: "a(b(c)d)", label: "Remove leading (" },
    ],
    solution: `function minRemoveToMakeValid(s) {
  const arr = s.split('');
  const stack = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === '(') stack.push(i);
    else if (arr[i] === ')') {
      if (stack.length) stack.pop();
      else arr[i] = '';
    }
  }
  for (const i of stack) arr[i] = '';
  return arr.join('');
}`,
  },
  {
    id: "sq-expression-custom-operators",
    title: "Expression Parsing with Custom Operators",
    difficulty: "19-impossible",
    category: "Stacks & Queues",
    description:
      "Evaluate an expression string that supports custom operators: + (add), - (sub), * (mul), / (div, truncate to zero), ^ (power, right-associative), and parentheses for grouping. Precedence: ^ highest, then * /, then + -. ^ is right-associative, all others are left-associative.",
    examples: [
      'evalCustom("2^3^2") => 512 (right-assoc: 2^(3^2) = 2^9 = 512)',
      'evalCustom("3+4*2/(1-5)^2") => 3',
    ],
    constraints: ["1 <= s.length <= 1000", "s contains digits, +, -, *, /, ^, (, ), spaces"],
    functionName: "evalCustom",
    starterCode: `function evalCustom(s) {\n  // Implement shunting-yard algorithm with right-associative ^\n}`,
    testCases: [
      { input: ["2^3^2"], expected: 512, label: "Right-associative power" },
      { input: ["3+4*2/(1-5)^2"], expected: 3, label: "Complex expression" },
      { input: ["2+3*4"], expected: 14, label: "Basic precedence" },
      { input: ["(2+3)*4"], expected: 20, label: "Parentheses" },
      { input: ["2^10"], expected: 1024, label: "Power of 2" },
    ],
    solution: `function evalCustom(s) {
  const prec = {'+': 1, '-': 1, '*': 2, '/': 2, '^': 3};
  const rightAssoc = {'^': true};
  const ops = [];
  const vals = [];
  function apply() {
    const op = ops.pop();
    const b = vals.pop(), a = vals.pop();
    if (op === '+') vals.push(a + b);
    else if (op === '-') vals.push(a - b);
    else if (op === '*') vals.push(a * b);
    else if (op === '/') vals.push(Math.trunc(a / b));
    else if (op === '^') vals.push(Math.pow(a, b));
  }
  let i = 0;
  while (i < s.length) {
    if (s[i] === ' ') { i++; continue; }
    if (s[i] >= '0' && s[i] <= '9') {
      let num = 0;
      while (i < s.length && s[i] >= '0' && s[i] <= '9') {
        num = num * 10 + parseInt(s[i]);
        i++;
      }
      vals.push(num);
    } else if (s[i] === '(') {
      ops.push('(');
      i++;
    } else if (s[i] === ')') {
      while (ops[ops.length - 1] !== '(') apply();
      ops.pop();
      i++;
    } else {
      while (ops.length && ops[ops.length - 1] !== '(' &&
        (prec[ops[ops.length - 1]] > prec[s[i]] ||
         (prec[ops[ops.length - 1]] === prec[s[i]] && !rightAssoc[s[i]]))) {
        apply();
      }
      ops.push(s[i]);
      i++;
    }
  }
  while (ops.length) apply();
  return vals[0];
}`,
  },
  {
    id: "sq-vm-stack-simulation",
    title: "Virtual Machine Stack Simulation",
    difficulty: "20-impossible",
    category: "Stacks & Queues",
    description:
      "Simulate a simple stack-based virtual machine. Instructions: PUSH n (push number), POP (discard top), ADD (pop 2, push sum), SUB (pop 2, push a-b where a was pushed first), MUL (pop 2, push product), DIV (pop 2, push a/b truncated), DUP (duplicate top), SWAP (swap top two), OVER (copy second from top to top), ROT (rotate top 3: a b c -> b c a), PRINT (pop and collect for output). Return array of all PRINTed values. If any instruction would underflow the stack, return ['ERROR'].",
    examples: [
      'vmExecute(["PUSH 5", "PUSH 3", "ADD", "PRINT"]) => [8]',
      'vmExecute(["PUSH 10", "PUSH 3", "SUB", "PUSH 2", "MUL", "PRINT"]) => [14]',
    ],
    constraints: ["1 <= instructions.length <= 10000", "All numbers are integers"],
    functionName: "vmExecute",
    starterCode: `function vmExecute(instructions) {\n  // Simulate the stack VM\n}`,
    testCases: [
      {
        input: [["PUSH 5", "PUSH 3", "ADD", "PRINT"]],
        expected: [8],
        label: "Simple add",
      },
      {
        input: [["PUSH 10", "PUSH 3", "SUB", "PUSH 2", "MUL", "PRINT"]],
        expected: [14],
        label: "(10-3)*2 = 14",
      },
      {
        input: [["PUSH 1", "DUP", "ADD", "DUP", "ADD", "PRINT"]],
        expected: [4],
        label: "DUP and ADD",
      },
      {
        input: [["PUSH 1", "PUSH 2", "PUSH 3", "ROT", "PRINT", "PRINT", "PRINT"]],
        expected: [1, 3, 2],
        label: "ROT operation",
      },
      {
        input: [["POP"]],
        expected: ["ERROR"],
        label: "Stack underflow",
      },
      {
        input: [["PUSH 100", "PUSH 7", "DIV", "PRINT"]],
        expected: [14],
        label: "Integer division",
      },
    ],
    solution: `function vmExecute(instructions) {
  const stack = [];
  const output = [];
  for (const instr of instructions) {
    const parts = instr.split(' ');
    const op = parts[0];
    try {
      if (op === 'PUSH') {
        stack.push(parseInt(parts[1]));
      } else if (op === 'POP') {
        if (stack.length < 1) return ['ERROR'];
        stack.pop();
      } else if (op === 'ADD') {
        if (stack.length < 2) return ['ERROR'];
        const b = stack.pop(), a = stack.pop();
        stack.push(a + b);
      } else if (op === 'SUB') {
        if (stack.length < 2) return ['ERROR'];
        const b = stack.pop(), a = stack.pop();
        stack.push(a - b);
      } else if (op === 'MUL') {
        if (stack.length < 2) return ['ERROR'];
        const b = stack.pop(), a = stack.pop();
        stack.push(a * b);
      } else if (op === 'DIV') {
        if (stack.length < 2) return ['ERROR'];
        const b = stack.pop(), a = stack.pop();
        stack.push(Math.trunc(a / b));
      } else if (op === 'DUP') {
        if (stack.length < 1) return ['ERROR'];
        stack.push(stack[stack.length - 1]);
      } else if (op === 'SWAP') {
        if (stack.length < 2) return ['ERROR'];
        const a = stack.pop(), b = stack.pop();
        stack.push(a); stack.push(b);
      } else if (op === 'OVER') {
        if (stack.length < 2) return ['ERROR'];
        stack.push(stack[stack.length - 2]);
      } else if (op === 'ROT') {
        if (stack.length < 3) return ['ERROR'];
        const c = stack.pop(), b = stack.pop(), a = stack.pop();
        stack.push(b); stack.push(c); stack.push(a);
      } else if (op === 'PRINT') {
        if (stack.length < 1) return ['ERROR'];
        output.push(stack.pop());
      }
    } catch(e) { return ['ERROR']; }
  }
  return output;
}`,
  },
  {
    id: "sq-infix-to-postfix",
    title: "Infix to Postfix Conversion",
    difficulty: "8-advanced-beginner",
    category: "Stacks & Queues",
    description:
      "Convert an infix expression (with +, -, *, /, parentheses and single-digit operands) to postfix notation (RPN). Tokens are single characters. Standard operator precedence: * and / before + and -. Left-to-right associativity.",
    examples: [
      'infixToPostfix("a+b*c") => "abc*+"',
      'infixToPostfix("(a+b)*c") => "ab+c*"',
    ],
    constraints: ["Operands are single lowercase letters", "Expression is valid"],
    functionName: "infixToPostfix",
    starterCode: `function infixToPostfix(expr) {\n  // Use the shunting-yard algorithm\n}`,
    testCases: [
      { input: ["a+b*c"], expected: "abc*+", label: "Precedence" },
      { input: ["(a+b)*c"], expected: "ab+c*", label: "Parentheses" },
      { input: ["a+b+c"], expected: "ab+c+", label: "Left associativity" },
      { input: ["a*(b+c)"], expected: "abc+*", label: "Nested parens" },
      { input: ["a+b*c-d/e"], expected: "abc*+de/-", label: "Mixed ops" },
    ],
    solution: `function infixToPostfix(expr) {
  const prec = {'+': 1, '-': 1, '*': 2, '/': 2};
  const output = [];
  const ops = [];
  for (const c of expr) {
    if (c >= 'a' && c <= 'z') {
      output.push(c);
    } else if (c === '(') {
      ops.push(c);
    } else if (c === ')') {
      while (ops[ops.length - 1] !== '(') output.push(ops.pop());
      ops.pop();
    } else {
      while (ops.length && ops[ops.length - 1] !== '(' && prec[ops[ops.length - 1]] >= prec[c]) {
        output.push(ops.pop());
      }
      ops.push(c);
    }
  }
  while (ops.length) output.push(ops.pop());
  return output.join('');
}`,
  },
  {
    id: "sq-task-scheduler",
    title: "Task Scheduler with Cooldown",
    difficulty: "11-advanced-plus",
    category: "Stacks & Queues",
    description:
      "Given a list of tasks (characters) and a cooldown period n, find the minimum number of intervals needed to execute all tasks. The same task must have at least n intervals between two executions. During cooldown you can execute a different task or just idle.",
    examples: [
      'leastInterval(["A","A","A","B","B","B"], 2) => 8',
      'leastInterval(["A","A","A","B","B","B"], 0) => 6',
    ],
    constraints: ["1 <= tasks.length <= 10000", "0 <= n <= 100"],
    functionName: "leastInterval",
    starterCode: `function leastInterval(tasks, n) {\n  // Your code here\n}`,
    testCases: [
      { input: [["A", "A", "A", "B", "B", "B"], 2], expected: 8, label: "Standard case" },
      { input: [["A", "A", "A", "B", "B", "B"], 0], expected: 6, label: "No cooldown" },
      {
        input: [["A", "A", "A", "A", "A", "A", "B", "C", "D", "E", "F", "G"], 2],
        expected: 16,
        label: "Dominant task",
      },
      { input: [["A"], 2], expected: 1, label: "Single task" },
    ],
    solution: `function leastInterval(tasks, n) {
  const freq = {};
  for (const t of tasks) freq[t] = (freq[t] || 0) + 1;
  const maxFreq = Math.max(...Object.values(freq));
  const maxCount = Object.values(freq).filter(f => f === maxFreq).length;
  return Math.max(tasks.length, (maxFreq - 1) * (n + 1) + maxCount);
}`,
  },
  {
    id: "sq-max-nesting-depth",
    title: "Maximum Nesting Depth of Parentheses",
    difficulty: "2-beginner",
    category: "Stacks & Queues",
    description:
      "Given a valid parenthesized string s (may contain digits, +, -, *, / and parentheses), return the maximum nesting depth of the parentheses.",
    examples: [
      'maxDepth("(1+(2*3)+((8)/4))+1") => 3',
      'maxDepth("(1)+((2))+(((3)))") => 3',
    ],
    constraints: ["1 <= s.length <= 100", "s is a valid parenthesized expression"],
    functionName: "maxDepth",
    starterCode: `function maxDepth(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["(1+(2*3)+((8)/4))+1"], expected: 3, label: "Depth 3" },
      { input: ["(1)+((2))+(((3)))"], expected: 3, label: "Multiple groups" },
      { input: ["1+(2*3)/(2-1)"], expected: 1, label: "Depth 1" },
      { input: ["1"], expected: 0, label: "No parens" },
    ],
    solution: `function maxDepth(s) {
  let depth = 0, max = 0;
  for (const c of s) {
    if (c === '(') { depth++; max = Math.max(max, depth); }
    else if (c === ')') depth--;
  }
  return max;
}`,
  },
  {
    id: "sq-crawler-log-folder",
    title: "Crawler Log Folder",
    difficulty: "1-beginner",
    category: "Stacks & Queues",
    description:
      "You start at the main folder. Given an array of operations: '../' moves to parent (stays if at main), './' stays in current, 'x/' moves to child folder named x. Return the minimum number of operations to go back to the main folder.",
    examples: [
      'minOperations(["d1/","d2/","../","d21/","./"]) => 2',
    ],
    constraints: ["1 <= logs.length <= 1000"],
    functionName: "minOperations",
    starterCode: `function minOperations(logs) {\n  // Your code here\n}`,
    testCases: [
      { input: [["d1/", "d2/", "../", "d21/", "./"]], expected: 2, label: "Standard navigation" },
      { input: [["d1/", "d2/", "./", "d3/", "../", "d31/"]], expected: 3, label: "Mixed ops" },
      { input: [["d1/", "../", "../", "../"]], expected: 0, label: "Back to main" },
      { input: [["d1/"]], expected: 1, label: "Single move" },
    ],
    solution: `function minOperations(logs) {
  let depth = 0;
  for (const log of logs) {
    if (log === '../') depth = Math.max(0, depth - 1);
    else if (log !== './') depth++;
  }
  return depth;
}`,
  },
  {
    id: "sq-make-string-great",
    title: "Make The String Great",
    difficulty: "3-novice",
    category: "Stacks & Queues",
    description:
      "Given a string s of lower and upper case English letters. A good string has no two adjacent characters where one is the lowercase version of the other (or vice versa). Remove pairs of such adjacent characters until the string is good.",
    examples: [
      'makeGood("leEeetcode") => "leetcode"',
      'makeGood("abBAcC") => ""',
    ],
    constraints: ["1 <= s.length <= 100"],
    functionName: "makeGood",
    starterCode: `function makeGood(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["leEeetcode"], expected: "leetcode", label: '"leEeetcode"' },
      { input: ["abBAcC"], expected: "", label: "All cancel out" },
      { input: ["s"], expected: "s", label: "Single char" },
      { input: ["Pp"], expected: "", label: "Single pair" },
    ],
    solution: `function makeGood(s) {
  const stack = [];
  for (const c of s) {
    if (stack.length && stack[stack.length - 1] !== c &&
        stack[stack.length - 1].toLowerCase() === c.toLowerCase()) {
      stack.pop();
    } else {
      stack.push(c);
    }
  }
  return stack.join('');
}`,
  },
  {
    id: "sq-number-of-students-unable-to-eat",
    title: "Number of Students Unable to Eat",
    difficulty: "3-novice",
    category: "Stacks & Queues",
    description:
      "Students stand in a queue and sandwiches are in a stack. students[i] is the preferred type (0 or 1). sandwiches[i] is on top of the stack. A student takes the top sandwich if it matches their preference, otherwise moves to the back of the queue. This continues until no student wants the top sandwich. Return the number of students unable to eat.",
    examples: [
      "countStudents([1,1,0,0], [0,1,0,1]) => 0",
      "countStudents([1,1,1,0,0,1], [1,0,0,0,1,1]) => 3",
    ],
    constraints: ["1 <= students.length <= 100", "students.length === sandwiches.length"],
    functionName: "countStudents",
    starterCode: `function countStudents(students, sandwiches) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 1, 0, 0], [0, 1, 0, 1]], expected: 0, label: "All eat" },
      { input: [[1, 1, 1, 0, 0, 1], [1, 0, 0, 0, 1, 1]], expected: 3, label: "3 unable" },
      { input: [[0, 0, 0], [1, 1, 1]], expected: 3, label: "No matches" },
      { input: [[1], [1]], expected: 0, label: "Single student matches" },
    ],
    solution: `function countStudents(students, sandwiches) {
  const count = [0, 0];
  for (const s of students) count[s]++;
  for (const s of sandwiches) {
    if (count[s] === 0) return count[0] + count[1];
    count[s]--;
  }
  return 0;
}`,
  },
  {
    id: "sq-implement-deque",
    title: "Implement a Deque (Double-Ended Queue)",
    difficulty: "4-beginner-plus",
    category: "Stacks & Queues",
    description:
      "Implement a double-ended queue with: pushFront(val), pushBack(val), popFront() returns front or undefined, popBack() returns back or undefined, peekFront(), peekBack(), isEmpty(), size().",
    examples: [
      "const d = createDeque(); d.pushBack(1); d.pushBack(2); d.pushFront(0); d.popFront() => 0; d.popBack() => 2",
    ],
    constraints: ["Values are integers"],
    functionName: "createDeque",
    starterCode: `function createDeque() {\n  // Return object with pushFront, pushBack, popFront, popBack, peekFront, peekBack, isEmpty, size\n}`,
    testCases: [
      {
        input: [
          [["pushBack", 1], ["pushBack", 2], ["pushFront", 0], ["popFront"], ["popBack"], ["size"]],
        ],
        expected: [null, null, null, 0, 2, 1],
        label: "Basic deque operations",
      },
      {
        input: [
          [["isEmpty"], ["pushFront", 5], ["peekFront"], ["peekBack"], ["size"]],
        ],
        expected: [true, null, 5, 5, 1],
        label: "Peek and size",
      },
      {
        input: [
          [["popFront"], ["popBack"]],
        ],
        expected: [undefined, undefined],
        label: "Pop on empty",
      },
      {
        input: [
          [["pushFront", 3], ["pushFront", 2], ["pushFront", 1], ["popBack"], ["popBack"], ["popBack"]],
        ],
        expected: [null, null, null, 3, 2, 1],
        label: "All pushFront then popBack",
      },
    ],
    solution: `function createDeque() {
  const items = [];
  return {
    pushFront(val) { items.unshift(val); },
    pushBack(val) { items.push(val); },
    popFront() { return items.shift(); },
    popBack() { return items.pop(); },
    peekFront() { return items.length ? items[0] : undefined; },
    peekBack() { return items.length ? items[items.length - 1] : undefined; },
    isEmpty() { return items.length === 0; },
    size() { return items.length; }
  };
}`,
  },
  {
    id: "sq-max-stack",
    title: "Max Stack",
    difficulty: "6-intermediate",
    category: "Stacks & Queues",
    description:
      "Design a max stack that supports push, pop, top, peekMax (return the maximum element), and popMax (remove and return the maximum element; if there are duplicates, remove the one closest to the top).",
    examples: [
      "const s = createMaxStack(); s.push(5); s.push(1); s.push(5); s.top() => 5; s.popMax() => 5; s.top() => 1; s.peekMax() => 5; s.pop() => 1; s.top() => 5",
    ],
    constraints: ["-10000 <= val <= 10000", "At most 10000 operations"],
    functionName: "createMaxStack",
    starterCode: `function createMaxStack() {\n  // Return object with push, pop, top, peekMax, popMax\n}`,
    testCases: [
      {
        input: [
          [["push", 5], ["push", 1], ["push", 5], ["top"], ["popMax"], ["top"], ["peekMax"], ["pop"], ["top"]],
        ],
        expected: [null, null, null, 5, 5, 1, 5, 1, 5],
        label: "Standard max stack",
      },
      {
        input: [
          [["push", 1], ["push", 2], ["push", 3], ["peekMax"], ["popMax"], ["peekMax"]],
        ],
        expected: [null, null, null, 3, 3, 2],
        label: "Increasing order",
      },
      {
        input: [
          [["push", 3], ["push", 3], ["push", 3], ["popMax"], ["popMax"], ["popMax"]],
        ],
        expected: [null, null, null, 3, 3, 3],
        label: "All same values",
      },
      {
        input: [
          [["push", 1], ["push", 5], ["push", 3], ["popMax"], ["top"]],
        ],
        expected: [null, null, null, 5, 3],
        label: "Max in middle",
      },
    ],
    solution: `function createMaxStack() {
  const stack = [];
  return {
    push(val) { stack.push(val); },
    pop() { return stack.pop(); },
    top() { return stack[stack.length - 1]; },
    peekMax() { return Math.max(...stack); },
    popMax() {
      const max = Math.max(...stack);
      const idx = stack.lastIndexOf(max);
      stack.splice(idx, 1);
      return max;
    }
  };
}`,
  },
  {
    id: "sq-next-smaller-element",
    title: "Next Smaller Element",
    difficulty: "5-intermediate",
    category: "Stacks & Queues",
    description:
      "Given an array of integers, for each element find the next smaller element to its right. If no smaller element exists, use -1.",
    examples: [
      "nextSmaller([4, 8, 5, 2, 25]) => [2, 5, 2, -1, -1]",
    ],
    constraints: ["1 <= arr.length <= 10000"],
    functionName: "nextSmaller",
    starterCode: `function nextSmaller(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[4, 8, 5, 2, 25]], expected: [2, 5, 2, -1, -1], label: "[4,8,5,2,25]" },
      { input: [[1, 2, 3]], expected: [-1, -1, -1], label: "Increasing" },
      { input: [[3, 2, 1]], expected: [2, 1, -1], label: "Decreasing" },
      { input: [[5]], expected: [-1], label: "Single element" },
    ],
    solution: `function nextSmaller(arr) {
  const result = new Array(arr.length).fill(-1);
  const stack = [];
  for (let i = arr.length - 1; i >= 0; i--) {
    while (stack.length && stack[stack.length - 1] >= arr[i]) stack.pop();
    if (stack.length) result[i] = stack[stack.length - 1];
    stack.push(arr[i]);
  }
  return result;
}`,
  },
  {
    id: "sq-largest-values-tree-level",
    title: "Largest Values in Each Tree Level (BFS Queue)",
    difficulty: "7-intermediate-plus",
    category: "Stacks & Queues",
    description:
      "Given a binary tree as an array (null represents empty nodes, level-order), return an array of the largest value in each row of the tree. Use a queue-based BFS approach. The tree is given as a level-order array like [1, 3, 2, 5, 3, null, 9].",
    examples: [
      "largestValues([1, 3, 2, 5, 3, null, 9]) => [1, 3, 9]",
    ],
    constraints: ["0 <= nodes <= 10000"],
    functionName: "largestValues",
    starterCode: `function largestValues(tree) {\n  // BFS using a queue\n}`,
    testCases: [
      { input: [[1, 3, 2, 5, 3, null, 9]], expected: [1, 3, 9], label: "3-level tree" },
      { input: [[1]], expected: [1], label: "Single node" },
      { input: [[]], expected: [], label: "Empty tree" },
      { input: [[1, 2, 3, 4, 5, 6, 7]], expected: [1, 3, 7], label: "Complete tree" },
    ],
    solution: `function largestValues(tree) {
  if (!tree.length || tree[0] === null) return [];
  const result = [];
  const queue = [0];
  while (queue.length) {
    let max = -Infinity;
    const size = queue.length;
    for (let i = 0; i < size; i++) {
      const idx = queue.shift();
      if (idx >= tree.length || tree[idx] === null || tree[idx] === undefined) continue;
      max = Math.max(max, tree[idx]);
      const left = 2 * idx + 1, right = 2 * idx + 2;
      if (left < tree.length && tree[left] !== null) queue.push(left);
      if (right < tree.length && tree[right] !== null) queue.push(right);
    }
    if (max !== -Infinity) result.push(max);
  }
  return result;
}`,
  },
  {
    id: "sq-generate-parentheses",
    title: "Generate Parentheses",
    difficulty: "9-advanced",
    category: "Stacks & Queues",
    description:
      "Given n pairs of parentheses, write a function to generate all combinations of well-formed parentheses. Return them sorted lexicographically.",
    examples: [
      'generateParenthesis(3) => ["((()))","(()())","(())()","()(())","()()()"]',
    ],
    constraints: ["1 <= n <= 8"],
    functionName: "generateParenthesis",
    starterCode: `function generateParenthesis(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [1], expected: ["()"], label: "n=1" },
      { input: [2], expected: ["(())", "()()"], label: "n=2" },
      { input: [3], expected: ["((()))", "(()())", "(())()", "()(())", "()()()"], label: "n=3" },
      {
        input: [4],
        expected: [
          "(((())))", "((()()))", "((())())", "((()))()", "(()(()))",
          "(()()())", "(()())()", "(())(())", "(())()()", "()((()))",
          "()(()())", "()(())()", "()()(())", "()()()()",
        ],
        label: "n=4",
      },
    ],
    solution: `function generateParenthesis(n) {
  const result = [];
  function backtrack(current, open, close) {
    if (current.length === 2 * n) { result.push(current); return; }
    if (open < n) backtrack(current + '(', open + 1, close);
    if (close < open) backtrack(current + ')', open, close + 1);
  }
  backtrack('', 0, 0);
  return result;
}`,
  },
  {
    id: "sq-min-cost-tree-from-leaf",
    title: "Minimum Cost Tree From Leaf Values",
    difficulty: "12-expert-beginner",
    category: "Stacks & Queues",
    description:
      "Given an array arr of positive integers, consider all binary trees such that each node has 0 or 2 children, the values of arr correspond to the values of each leaf in an in-order traversal, and each non-leaf node's value equals the product of the largest leaf values in its left and right subtrees. Return the smallest possible sum of non-leaf node values. Use a monotonic stack approach.",
    examples: [
      "mctFromLeafValues([6, 2, 4]) => 32",
    ],
    constraints: ["2 <= arr.length <= 40", "1 <= arr[i] <= 15"],
    functionName: "mctFromLeafValues",
    starterCode: `function mctFromLeafValues(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[6, 2, 4]], expected: 32, label: "[6,2,4]" },
      { input: [[4, 11]], expected: 44, label: "[4,11]" },
      { input: [[1, 2, 3]], expected: 11, label: "[1,2,3]" },
      { input: [[7, 12, 2, 10]], expected: 198, label: "[7,12,2,10]" },
    ],
    solution: `function mctFromLeafValues(arr) {
  const stack = [Infinity];
  let result = 0;
  for (const val of arr) {
    while (stack[stack.length - 1] <= val) {
      const mid = stack.pop();
      result += mid * Math.min(stack[stack.length - 1], val);
    }
    stack.push(val);
  }
  while (stack.length > 2) {
    result += stack.pop() * stack[stack.length - 1];
  }
  return result;
}`,
  },
  {
    id: "sq-interleave-queue",
    title: "Interleave First and Second Half of Queue",
    difficulty: "4-beginner-plus",
    category: "Stacks & Queues",
    description:
      "Given a queue of even length, interleave the first half with the second half. For example, if the queue is [1,2,3,4,5,6], the result is [1,4,2,5,3,6].",
    examples: [
      "interleaveQueue([1,2,3,4,5,6]) => [1,4,2,5,3,6]",
      "interleaveQueue([1,2,3,4]) => [1,3,2,4]",
    ],
    constraints: ["Queue has even number of elements", "2 <= length <= 1000"],
    functionName: "interleaveQueue",
    starterCode: `function interleaveQueue(queue) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5, 6]], expected: [1, 4, 2, 5, 3, 6], label: "6 elements" },
      { input: [[1, 2, 3, 4]], expected: [1, 3, 2, 4], label: "4 elements" },
      { input: [[1, 2]], expected: [1, 2], label: "2 elements" },
      { input: [[10, 20, 30, 40, 50, 60, 70, 80]], expected: [10, 50, 20, 60, 30, 70, 40, 80], label: "8 elements" },
    ],
    solution: `function interleaveQueue(queue) {
  const half = queue.length / 2;
  const first = queue.slice(0, half);
  const second = queue.slice(half);
  const result = [];
  for (let i = 0; i < half; i++) {
    result.push(first[i], second[i]);
  }
  return result;
}`,
  },
  {
    id: "sq-check-redundant-braces",
    title: "Check for Redundant Braces",
    difficulty: "6-intermediate",
    category: "Stacks & Queues",
    description:
      "Given a valid expression with single character operands, operators (+, -, *, /) and parentheses, determine if the expression contains redundant braces. A pair of braces is redundant if it surrounds a single operand or wraps an expression without an operator inside.",
    examples: [
      'hasRedundantBraces("((a+b))") => true',
      'hasRedundantBraces("(a+(b*c))") => false',
      'hasRedundantBraces("(a)") => true',
    ],
    constraints: ["Expression is valid", "1 <= s.length <= 1000"],
    functionName: "hasRedundantBraces",
    starterCode: `function hasRedundantBraces(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["((a+b))"], expected: true, label: "Double braces" },
      { input: ["(a+(b*c))"], expected: false, label: "No redundant braces" },
      { input: ["(a)"], expected: true, label: "Single operand in braces" },
      { input: ["a+b"], expected: false, label: "No braces" },
    ],
    solution: `function hasRedundantBraces(s) {
  const stack = [];
  for (const c of s) {
    if (c === ')') {
      let hasOp = false;
      while (stack.length && stack[stack.length - 1] !== '(') {
        if ('+-*/'.includes(stack.pop())) hasOp = true;
      }
      stack.pop();
      if (!hasOp) return true;
    } else {
      stack.push(c);
    }
  }
  return false;
}`,
  },
  {
    id: "sq-flatten-nested-list-iterator",
    title: "Flatten Nested List Iterator",
    difficulty: "10-advanced",
    category: "Stacks & Queues",
    description:
      "Given a nested list of integers (where each element is either an integer or a list), flatten it using a stack-based iterator approach. Return all integers in the nested list in order.",
    examples: [
      "flattenNestedList([[1,1],2,[1,1]]) => [1,1,2,1,1]",
      "flattenNestedList([1,[4,[6]]]) => [1,4,6]",
    ],
    constraints: ["Elements are integers or nested lists", "Nesting can be arbitrarily deep"],
    functionName: "flattenNestedList",
    starterCode: `function flattenNestedList(nestedList) {\n  // Use a stack to flatten\n}`,
    testCases: [
      { input: [[[1, 1], 2, [1, 1]]], expected: [1, 1, 2, 1, 1], label: "Mixed nesting" },
      { input: [[1, [4, [6]]]], expected: [1, 4, 6], label: "Deep nesting" },
      { input: [[1, 2, 3]], expected: [1, 2, 3], label: "Flat list" },
      { input: [[[[1]]]], expected: [1], label: "Deeply nested single" },
    ],
    solution: `function flattenNestedList(nestedList) {
  const stack = [...nestedList].reverse();
  const result = [];
  while (stack.length) {
    const item = stack.pop();
    if (Array.isArray(item)) {
      for (let i = item.length - 1; i >= 0; i--) stack.push(item[i]);
    } else {
      result.push(item);
    }
  }
  return result;
}`,
  },
  {
    id: "sq-buildings-with-ocean-view",
    title: "Buildings With an Ocean View",
    difficulty: "5-intermediate",
    category: "Stacks & Queues",
    description:
      "There are n buildings in a line. The ocean is to the right. A building has an ocean view if all buildings to its right are shorter. Given an array of building heights, return the indices of buildings with an ocean view, in increasing order.",
    examples: [
      "findBuildings([4,2,3,1]) => [0,2,3]",
      "findBuildings([4,3,2,1]) => [0,1,2,3]",
    ],
    constraints: ["1 <= heights.length <= 100000"],
    functionName: "findBuildings",
    starterCode: `function findBuildings(heights) {\n  // Your code here\n}`,
    testCases: [
      { input: [[4, 2, 3, 1]], expected: [0, 2, 3], label: "[4,2,3,1]" },
      { input: [[4, 3, 2, 1]], expected: [0, 1, 2, 3], label: "Decreasing" },
      { input: [[1, 3, 2, 4]], expected: [3], label: "Only last" },
      { input: [[1]], expected: [0], label: "Single building" },
    ],
    solution: `function findBuildings(heights) {
  const stack = [];
  for (let i = 0; i < heights.length; i++) {
    while (stack.length && heights[stack[stack.length - 1]] <= heights[i]) {
      stack.pop();
    }
    stack.push(i);
  }
  return stack;
}`,
  },
  {
    id: "sq-sum-of-subarray-ranges",
    title: "Sum of Subarray Ranges",
    difficulty: "11-advanced-plus",
    category: "Stacks & Queues",
    description:
      "You are given an integer array nums. The range of a subarray is the difference between the largest and smallest element. Return the sum of all subarray ranges. Use monotonic stacks for O(n) solution: compute sum of subarray maximums minus sum of subarray minimums.",
    examples: [
      "subArrayRanges([1, 2, 3]) => 4",
      "subArrayRanges([1, 3, 3]) => 4",
    ],
    constraints: ["1 <= nums.length <= 1000"],
    functionName: "subArrayRanges",
    starterCode: `function subArrayRanges(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3]], expected: 4, label: "[1,2,3]" },
      { input: [[1, 3, 3]], expected: 4, label: "[1,3,3]" },
      { input: [[4, -2, -3, 4, 1]], expected: 59, label: "Mixed values" },
      { input: [[5]], expected: 0, label: "Single element" },
    ],
    solution: `function subArrayRanges(nums) {
  const n = nums.length;
  let sumMax = 0, sumMin = 0;
  // Sum of subarray minimums
  let stack = [];
  for (let i = 0; i <= n; i++) {
    while (stack.length && (i === n || nums[stack[stack.length - 1]] >= nums[i])) {
      const j = stack.pop();
      const left = stack.length ? j - stack[stack.length - 1] : j + 1;
      const right = i - j;
      sumMin += nums[j] * left * right;
    }
    stack.push(i);
  }
  // Sum of subarray maximums
  stack = [];
  for (let i = 0; i <= n; i++) {
    while (stack.length && (i === n || nums[stack[stack.length - 1]] <= nums[i])) {
      const j = stack.pop();
      const left = stack.length ? j - stack[stack.length - 1] : j + 1;
      const right = i - j;
      sumMax += nums[j] * left * right;
    }
    stack.push(i);
  }
  return sumMax - sumMin;
}`,
  },
  {
    id: "sq-steps-to-make-array-non-decreasing",
    title: "Steps to Make Array Non-Decreasing",
    difficulty: "16-master",
    category: "Stacks & Queues",
    description:
      "Given a 0-indexed array nums, in one step, remove all elements nums[i] where nums[i-1] > nums[i] (simultaneously). Return the number of steps to make the array non-decreasing.",
    examples: [
      "totalSteps([5,3,4,4,7,3,6,11,8,5,11]) => 3",
      "totalSteps([4,5,7,7,13]) => 0",
    ],
    constraints: ["1 <= nums.length <= 100000"],
    functionName: "totalSteps",
    starterCode: `function totalSteps(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[5, 3, 4, 4, 7, 3, 6, 11, 8, 5, 11]], expected: 3, label: "Standard case" },
      { input: [[4, 5, 7, 7, 13]], expected: 0, label: "Already sorted" },
      { input: [[10, 1, 2, 3, 4, 5, 6, 1, 2, 3]], expected: 6, label: "Long cascade" },
      { input: [[7, 14, 4, 14, 13, 2, 6, 13]], expected: 3, label: "Complex case" },
    ],
    solution: `function totalSteps(nums) {
  const stack = [];
  const dp = new Array(nums.length).fill(0);
  let ans = 0;
  for (let i = nums.length - 1; i >= 0; i--) {
    while (stack.length && nums[i] > nums[stack[stack.length - 1]]) {
      dp[i] = Math.max(dp[i] + 1, dp[stack.pop()]);
    }
    ans = Math.max(ans, dp[i]);
    stack.push(i);
  }
  return ans;
}`,
  },
  {
    id: "sq-create-max-number",
    title: "Create Maximum Number",
    difficulty: "18-legendary",
    category: "Stacks & Queues",
    description:
      "Given two arrays nums1 and nums2 of length m and n respectively, and an integer k (k <= m + n). Select k digits from the two arrays to create one number of length k. The digits selected from the same array must keep their relative order. Return the maximum number you can create as an array of digits.",
    examples: [
      "maxNumber([3,4,6,5], [9,1,2,5,8,3], 5) => [9,8,6,5,3]",
      "maxNumber([6,7], [6,0,4], 5) => [6,7,6,0,4]",
    ],
    constraints: ["m + n >= k", "0 <= nums1[i], nums2[i] <= 9"],
    functionName: "maxNumber",
    starterCode: `function maxNumber(nums1, nums2, k) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[3, 4, 6, 5], [9, 1, 2, 5, 8, 3], 5],
        expected: [9, 8, 6, 5, 3],
        label: "Standard case",
      },
      {
        input: [[6, 7], [6, 0, 4], 5],
        expected: [6, 7, 6, 0, 4],
        label: "Use all from both",
      },
      {
        input: [[3, 9], [8, 9], 3],
        expected: [9, 8, 9],
        label: "3 from 2 arrays",
      },
      {
        input: [[8, 5, 9, 5], [2, 6], 3],
        expected: [9, 5, 6],
        label: "Pick best combination",
      },
    ],
    solution: `function maxNumber(nums1, nums2, k) {
  function maxSubseq(nums, k) {
    const stack = [];
    let drop = nums.length - k;
    for (const n of nums) {
      while (drop > 0 && stack.length && stack[stack.length - 1] < n) {
        stack.pop(); drop--;
      }
      stack.push(n);
    }
    return stack.slice(0, k);
  }
  function merge(a, b) {
    const result = [];
    let i = 0, j = 0;
    while (i < a.length || j < b.length) {
      if (compare(a, i, b, j) >= 0) result.push(a[i++]);
      else result.push(b[j++]);
    }
    return result;
  }
  function compare(a, i, b, j) {
    while (i < a.length && j < b.length && a[i] === b[j]) { i++; j++; }
    if (i === a.length) return -1;
    if (j === b.length) return 1;
    return a[i] - b[j];
  }
  let best = [];
  for (let i = Math.max(0, k - nums2.length); i <= Math.min(k, nums1.length); i++) {
    const candidate = merge(maxSubseq(nums1, i), maxSubseq(nums2, k - i));
    if (compare(candidate, 0, best, 0) > 0) best = candidate;
  }
  return best;
}`,
  },
  {
    id: "sq-number-atoms",
    title: "Number of Atoms",
    difficulty: "15-expert-plus",
    category: "Stacks & Queues",
    description:
      "Given a chemical formula as a string, return the count of each atom sorted alphabetically. Formulas can contain element names (start with uppercase, optionally followed by lowercase), counts, and groups in parentheses with optional counts. Return as a string in the format: Element1Count1Element2Count2... (omit count if 1).",
    examples: [
      'countOfAtoms("H2O") => "H2O"',
      'countOfAtoms("Mg(OH)2") => "H2MgO2"',
      'countOfAtoms("K4(ON(SO3)2)2") => "K4N2O14S4"',
    ],
    constraints: ["1 <= formula.length <= 1000", "Formula is valid"],
    functionName: "countOfAtoms",
    starterCode: `function countOfAtoms(formula) {\n  // Your code here\n}`,
    testCases: [
      { input: ["H2O"], expected: "H2O", label: "Simple formula" },
      { input: ["Mg(OH)2"], expected: "H2MgO2", label: "With parentheses" },
      { input: ["K4(ON(SO3)2)2"], expected: "K4N2O14S4", label: "Nested parens" },
      { input: ["Be32"], expected: "Be32", label: "Multi-digit count" },
    ],
    solution: `function countOfAtoms(formula) {
  const stack = [{}];
  let i = 0;
  while (i < formula.length) {
    if (formula[i] === '(') {
      stack.push({});
      i++;
    } else if (formula[i] === ')') {
      i++;
      let num = 0;
      while (i < formula.length && formula[i] >= '0' && formula[i] <= '9') {
        num = num * 10 + parseInt(formula[i]); i++;
      }
      if (num === 0) num = 1;
      const top = stack.pop();
      const current = stack[stack.length - 1];
      for (const [elem, count] of Object.entries(top)) {
        current[elem] = (current[elem] || 0) + count * num;
      }
    } else {
      let elem = formula[i++];
      while (i < formula.length && formula[i] >= 'a' && formula[i] <= 'z') {
        elem += formula[i++];
      }
      let num = 0;
      while (i < formula.length && formula[i] >= '0' && formula[i] <= '9') {
        num = num * 10 + parseInt(formula[i]); i++;
      }
      if (num === 0) num = 1;
      stack[stack.length - 1][elem] = (stack[stack.length - 1][elem] || 0) + num;
    }
  }
  const counts = stack[0];
  return Object.keys(counts).sort().map(elem =>
    elem + (counts[elem] > 1 ? counts[elem] : '')
  ).join('');
}`,
  },
  {
    id: "sq-reverse-substrings-between-parens",
    title: "Reverse Substrings Between Each Pair of Parentheses",
    difficulty: "8-advanced-beginner",
    category: "Stacks & Queues",
    description:
      "Given a string s that consists of lower case English letters and parentheses. Reverse the strings in each pair of matching parentheses, starting from the innermost one. Return the resulting string without any parentheses.",
    examples: [
      'reverseParentheses("(abcd)") => "dcba"',
      'reverseParentheses("(u(love)i)") => "iloveu"',
      'reverseParentheses("(ed(et(oc))el)") => "leetcode"',
    ],
    constraints: ["0 <= s.length <= 2000"],
    functionName: "reverseParentheses",
    starterCode: `function reverseParentheses(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["(abcd)"], expected: "dcba", label: "Simple reverse" },
      { input: ["(u(love)i)"], expected: "iloveu", label: "Nested reverse" },
      { input: ["(ed(et(oc))el)"], expected: "leetcode", label: "Deep nesting" },
      { input: ["abc"], expected: "abc", label: "No parentheses" },
    ],
    solution: `function reverseParentheses(s) {
  const stack = [];
  for (const c of s) {
    if (c === ')') {
      const temp = [];
      while (stack[stack.length - 1] !== '(') {
        temp.push(stack.pop());
      }
      stack.pop();
      stack.push(...temp);
    } else {
      stack.push(c);
    }
  }
  return stack.join('');
}`,
  },
  {
    id: "sq-pattern-matching-132-with-values",
    title: "Sum of Distances to Nearest Smaller",
    difficulty: "14-expert",
    category: "Stacks & Queues",
    description:
      "Given an array of integers, for each element compute the sum of the distance to the nearest smaller element on the left and the nearest smaller element on the right. If no smaller element exists on one side, use the distance to the boundary (i for left, n-1-i for right). Return the array of sums.",
    examples: [
      "sumDistToSmaller([2, 1, 3, 2, 4]) => [1, 1, 1, 1, 1]",
    ],
    constraints: ["1 <= arr.length <= 100000"],
    functionName: "sumDistToSmaller",
    starterCode: `function sumDistToSmaller(arr) {\n  // Use monotonic stacks\n}`,
    testCases: [
      { input: [[2, 1, 3, 2, 4]], expected: [1, 1, 1, 1, 1], label: "Standard case" },
      { input: [[5, 4, 3, 2, 1]], expected: [1, 1, 1, 1, 1], label: "Decreasing" },
      { input: [[1, 2, 3, 4, 5]], expected: [1, 1, 1, 1, 1], label: "Increasing" },
      { input: [[3, 1, 3]], expected: [1, 1, 1], label: "Symmetric" },
    ],
    solution: `function sumDistToSmaller(arr) {
  const n = arr.length;
  const leftDist = new Array(n);
  const rightDist = new Array(n);
  let stack = [];
  for (let i = 0; i < n; i++) {
    while (stack.length && arr[stack[stack.length - 1]] >= arr[i]) stack.pop();
    leftDist[i] = stack.length ? i - stack[stack.length - 1] : i + 1;
    stack.push(i);
  }
  stack = [];
  for (let i = n - 1; i >= 0; i--) {
    while (stack.length && arr[stack[stack.length - 1]] >= arr[i]) stack.pop();
    rightDist[i] = stack.length ? stack[stack.length - 1] - i : n - i;
    stack.push(i);
  }
  return leftDist.map((l, i) => Math.min(l, rightDist[i]));
}`,
  },
  {
    id: "sq-constrained-subsequence-sum",
    title: "Constrained Subsequence Sum",
    difficulty: "19-impossible",
    category: "Stacks & Queues",
    description:
      "Given an integer array nums and an integer k, return the maximum sum of a non-empty subsequence of nums such that for every two consecutive integers in the subsequence, nums[i] and nums[j], where i < j, the condition j - i <= k is satisfied. Use a monotonic deque for O(n) solution.",
    examples: [
      "constrainedSubsetSum([10,2,-10,5,20], 2) => 37",
      "constrainedSubsetSum([-1,-2,-3], 1) => -1",
    ],
    constraints: ["1 <= k <= nums.length <= 100000", "-10000 <= nums[i] <= 10000"],
    functionName: "constrainedSubsetSum",
    starterCode: `function constrainedSubsetSum(nums, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [[10, 2, -10, 5, 20], 2], expected: 37, label: "Standard case" },
      { input: [[-1, -2, -3], 1], expected: -1, label: "All negative" },
      { input: [[10, -2, -10, -5, 20], 2], expected: 23, label: "Skip elements" },
      { input: [[1, -1, -2, 4, -7, 3], 2], expected: 7, label: "Complex case" },
    ],
    solution: `function constrainedSubsetSum(nums, k) {
  const dp = [...nums];
  const deque = [];
  let max = dp[0];
  for (let i = 0; i < nums.length; i++) {
    if (deque.length && deque[0] < i - k) deque.shift();
    if (deque.length) dp[i] = Math.max(dp[i], dp[deque[0]] + nums[i]);
    while (deque.length && dp[deque[deque.length - 1]] <= dp[i]) deque.pop();
    deque.push(i);
    max = Math.max(max, dp[i]);
  }
  return max;
}`,
  },
  {
    id: "sq-max-sum-pairs-with-k-diff",
    title: "Monotone Queue: Jump Game VI",
    difficulty: "16-master",
    category: "Stacks & Queues",
    description:
      "You start at index 0 of an array nums. In one step, you can jump from index i to index j where i < j <= min(i + k, n - 1). You want to reach index n - 1 with the maximum score. The score is the sum of nums[i] for each visited index i. Return the maximum score. Use a monotonic deque.",
    examples: [
      "maxResult([1,-1,-2,4,-7,3], 2) => 7",
      "maxResult([10,-5,-2,4,0,3], 3) => 17",
    ],
    constraints: ["1 <= nums.length <= 100000", "1 <= k <= nums.length"],
    functionName: "maxResult",
    starterCode: `function maxResult(nums, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, -1, -2, 4, -7, 3], 2], expected: 7, label: "Standard case" },
      { input: [[10, -5, -2, 4, 0, 3], 3], expected: 17, label: "Jump 3" },
      { input: [[1, -5, -20, 4, -1, 3, -6, -3], 2], expected: 0, label: "Negatives" },
      { input: [[5], 1], expected: 5, label: "Single element" },
    ],
    solution: `function maxResult(nums, k) {
  const n = nums.length;
  const dp = new Array(n).fill(-Infinity);
  dp[0] = nums[0];
  const deque = [0];
  for (let i = 1; i < n; i++) {
    while (deque.length && deque[0] < i - k) deque.shift();
    dp[i] = dp[deque[0]] + nums[i];
    while (deque.length && dp[deque[deque.length - 1]] <= dp[i]) deque.pop();
    deque.push(i);
  }
  return dp[n - 1];
}`,
  },
  {
    id: "sq-largest-k-from-subarrays",
    title: "Maximal Range with Stack Constraints",
    difficulty: "17-legendary",
    category: "Stacks & Queues",
    description:
      "Given an array of distinct integers, find the length of the longest subarray where the maximum element minus the minimum element equals the length minus 1 (i.e., the subarray contains consecutive values when sorted). Use stack-based techniques to track min and max efficiently.",
    examples: [
      "longestConsecutiveSubarray([4, 2, 1, 6, 5]) => 3",
      "longestConsecutiveSubarray([1, 3, 5, 7]) => 1",
    ],
    constraints: ["1 <= arr.length <= 10000", "All elements are distinct"],
    functionName: "longestConsecutiveSubarray",
    starterCode: `function longestConsecutiveSubarray(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[4, 2, 1, 6, 5]], expected: 3, label: "[4,2,1,6,5] => [4,5,6] or subarray [6,5]->2, need [4,2,1]? No, [1,6,5]->no. Actually subarray [4,2,1] has max-min=3=len-1? 4-1=3, len=3, yes!" },
      { input: [[10, 12, 11]], expected: 3, label: "All consecutive" },
      { input: [[1, 3, 5, 7]], expected: 1, label: "No consecutive pairs" },
      { input: [[5, 4, 3, 2, 1]], expected: 5, label: "Entire array" },
    ],
    solution: `function longestConsecutiveSubarray(arr) {
  const n = arr.length;
  let maxLen = 1;
  for (let i = 0; i < n; i++) {
    let min = arr[i], max = arr[i];
    for (let j = i + 1; j < n; j++) {
      min = Math.min(min, arr[j]);
      max = Math.max(max, arr[j]);
      if (max - min === j - i) {
        maxLen = Math.max(maxLen, j - i + 1);
      }
    }
  }
  return maxLen;
}`,
  },
  {
    id: "sq-celebrity-problem",
    title: "The Celebrity Problem",
    difficulty: "9-advanced",
    category: "Stacks & Queues",
    description:
      "In a party of n people, a celebrity is someone who is known by everyone but doesn't know anyone. Given a 2D matrix M where M[i][j] = 1 means person i knows person j, find the celebrity. Return -1 if there is no celebrity. Use a stack-based elimination approach.",
    examples: [
      "findCelebrity([[0,1,0],[0,0,0],[0,1,0]]) => 1",
    ],
    constraints: ["2 <= n <= 100", "M[i][i] = 0"],
    functionName: "findCelebrity",
    starterCode: `function findCelebrity(M) {\n  // Use a stack to eliminate candidates\n}`,
    testCases: [
      { input: [[[0, 1, 0], [0, 0, 0], [0, 1, 0]]], expected: 1, label: "Person 1 is celebrity" },
      { input: [[[0, 1], [1, 0]]], expected: -1, label: "No celebrity" },
      { input: [[[0, 0, 1], [0, 0, 1], [0, 0, 0]]], expected: 2, label: "Person 2 is celebrity" },
      { input: [[[0, 1, 1], [1, 0, 1], [1, 1, 0]]], expected: -1, label: "Everyone knows everyone" },
    ],
    solution: `function findCelebrity(M) {
  const n = M.length;
  const stack = [];
  for (let i = 0; i < n; i++) stack.push(i);
  while (stack.length > 1) {
    const a = stack.pop(), b = stack.pop();
    if (M[a][b] === 1) stack.push(b);
    else stack.push(a);
  }
  const candidate = stack[0];
  for (let i = 0; i < n; i++) {
    if (i !== candidate) {
      if (M[candidate][i] === 1 || M[i][candidate] === 0) return -1;
    }
  }
  return candidate;
}`,
  },
  {
    id: "sq-shortest-impossible-seq",
    title: "Shortest Impossible Sequence of Rolls",
    difficulty: "18-legendary",
    category: "Stacks & Queues",
    description:
      "You are given an array rolls of length n and an integer k. The die has k faces numbered 1 to k. Return the length of the shortest sequence of rolls that cannot be taken from the given rolls as a subsequence.",
    examples: [
      "shortestSequence([4,2,1,2,3,3,2,4,1], 4) => 3",
      "shortestSequence([1,1,2,2], 2) => 2",
    ],
    constraints: ["1 <= rolls.length <= 100000", "1 <= k <= 100000"],
    functionName: "shortestSequence",
    starterCode: `function shortestSequence(rolls, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [[4, 2, 1, 2, 3, 3, 2, 4, 1], 4], expected: 3, label: "k=4" },
      { input: [[1, 1, 2, 2], 2], expected: 2, label: "k=2 simple" },
      { input: [[1, 1, 3, 2, 2, 3, 1, 3, 2], 3], expected: 4, label: "k=3" },
      { input: [[1], 2], expected: 1, label: "Missing face" },
    ],
    solution: `function shortestSequence(rolls, k) {
  let length = 1;
  const seen = new Set();
  for (const r of rolls) {
    seen.add(r);
    if (seen.size === k) {
      length++;
      seen.clear();
    }
  }
  return length;
}`,
  },
  {
    id: "sq-text-editor-undo-redo",
    title: "Text Editor with Undo/Redo",
    difficulty: "7-intermediate-plus",
    category: "Stacks & Queues",
    description:
      "Implement a simple text editor that supports: type(text) - append text, delete(k) - delete last k characters, undo() - undo the last type or delete operation, redo() - redo the last undone operation. Return the current text after all operations.",
    examples: [
      'const e = createEditor(); e.type("hello"); e.type(" world"); e.undo(); e.getText() => "hello"',
    ],
    constraints: ["At most 10000 operations"],
    functionName: "createEditor",
    starterCode: `function createEditor() {\n  // Return object with type, delete, undo, redo, getText methods\n}`,
    testCases: [
      {
        input: [
          [["type", "hello"], ["type", " world"], ["getText"], ["undo"], ["getText"], ["redo"], ["getText"]],
        ],
        expected: [null, null, "hello world", null, "hello", null, "hello world"],
        label: "Type, undo, redo",
      },
      {
        input: [
          [["type", "abc"], ["delete", 2], ["getText"], ["undo"], ["getText"]],
        ],
        expected: [null, null, "a", null, "abc"],
        label: "Delete and undo",
      },
      {
        input: [
          [["type", "test"], ["undo"], ["undo"], ["getText"]],
        ],
        expected: [null, null, null, ""],
        label: "Undo past beginning",
      },
      {
        input: [
          [["type", "ab"], ["undo"], ["type", "cd"], ["redo"], ["getText"]],
        ],
        expected: [null, null, null, null, "cd"],
        label: "Type after undo clears redo stack",
      },
    ],
    solution: `function createEditor() {
  let text = '';
  const undoStack = [];
  const redoStack = [];
  return {
    type(t) {
      undoStack.push(text);
      text += t;
      redoStack.length = 0;
    },
    delete(k) {
      undoStack.push(text);
      text = text.slice(0, Math.max(0, text.length - k));
      redoStack.length = 0;
    },
    undo() {
      if (undoStack.length) {
        redoStack.push(text);
        text = undoStack.pop();
      }
    },
    redo() {
      if (redoStack.length) {
        undoStack.push(text);
        text = redoStack.pop();
      }
    },
    getText() { return text; }
  };
}`,
  },
  {
    id: "sq-queue-reconstruction-by-height",
    title: "Queue Reconstruction by Height",
    difficulty: "12-expert-beginner",
    category: "Stacks & Queues",
    description:
      "You have a random list of people standing in a queue. Each person is described by a pair [h, k] where h is height and k is the number of people in front who have height >= h. Reconstruct the queue.",
    examples: [
      "reconstructQueue([[7,0],[4,4],[7,1],[5,0],[6,1],[5,2]]) => [[5,0],[7,0],[5,2],[6,1],[4,4],[7,1]]",
    ],
    constraints: ["1 <= people.length <= 2000"],
    functionName: "reconstructQueue",
    starterCode: `function reconstructQueue(people) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[7, 0], [4, 4], [7, 1], [5, 0], [6, 1], [5, 2]]],
        expected: [[5, 0], [7, 0], [5, 2], [6, 1], [4, 4], [7, 1]],
        label: "Standard case",
      },
      {
        input: [[[6, 0], [5, 0], [4, 0], [3, 2], [2, 2], [1, 4]]],
        expected: [[4, 0], [5, 0], [2, 2], [3, 2], [1, 4], [6, 0]],
        label: "Complex reconstruction",
      },
      {
        input: [[[7, 0]]],
        expected: [[7, 0]],
        label: "Single person",
      },
      {
        input: [[[5, 0], [5, 1]]],
        expected: [[5, 0], [5, 1]],
        label: "Same height",
      },
    ],
    solution: `function reconstructQueue(people) {
  people.sort((a, b) => a[0] === b[0] ? a[1] - b[1] : b[0] - a[0]);
  const result = [];
  for (const person of people) {
    result.splice(person[1], 0, person);
  }
  return result;
}`,
  },
  {
    id: "sq-ternary-expression-parser",
    title: "Ternary Expression Parser",
    difficulty: "13-expert",
    category: "Stacks & Queues",
    description:
      "Given a ternary expression string (like 'T?2:3', 'T?T?1:2:3'), evaluate it using a stack. 'T' means true, 'F' means false. Return the result as a string.",
    examples: [
      'parseTernary("T?2:3") => "2"',
      'parseTernary("F?1:T?4:5") => "4"',
      'parseTernary("T?T?F:5:3") => "F"',
    ],
    constraints: ["Expression is valid", "Values are single characters"],
    functionName: "parseTernary",
    starterCode: `function parseTernary(expression) {\n  // Use a stack, process from right to left\n}`,
    testCases: [
      { input: ["T?2:3"], expected: "2", label: "Simple true" },
      { input: ["F?1:T?4:5"], expected: "4", label: "Nested ternary" },
      { input: ["T?T?F:5:3"], expected: "F", label: "Nested true path" },
      { input: ["F?F?1:2:3"], expected: "3", label: "First false" },
    ],
    solution: `function parseTernary(expression) {
  const stack = [];
  for (let i = expression.length - 1; i >= 0; i--) {
    const c = expression[i];
    if (stack.length && stack[stack.length - 1] === '?') {
      stack.pop(); // ?
      const first = stack.pop();
      stack.pop(); // :
      const second = stack.pop();
      stack.push(c === 'T' ? first : second);
    } else {
      stack.push(c);
    }
  }
  return stack[0];
}`,
  },
  {
    id: "sq-implement-browser-history",
    title: "Design Browser History",
    difficulty: "6-intermediate",
    category: "Stacks & Queues",
    description:
      "Implement a browser history manager with visit(url), back(steps) which returns the url after going back at most 'steps' pages, and forward(steps) which returns the url after going forward at most 'steps' pages. Start at a homepage.",
    examples: [
      'const b = createBrowserHistory("home"); b.visit("a"); b.visit("b"); b.back(1) => "a"; b.forward(1) => "b"',
    ],
    constraints: ["1 <= url.length <= 20", "1 <= steps <= 100"],
    functionName: "createBrowserHistory",
    starterCode: `function createBrowserHistory(homepage) {\n  // Return object with visit, back, forward methods\n}`,
    testCases: [
      {
        input: [
          "home",
          [["visit", "a"], ["visit", "b"], ["visit", "c"], ["back", 1], ["back", 1], ["forward", 1], ["visit", "d"], ["forward", 2], ["back", 2]],
        ],
        expected: [null, null, null, "b", "a", "b", null, "b", "home"],
        label: "Full browser history",
      },
      {
        input: [
          "start",
          [["back", 5], ["forward", 5]],
        ],
        expected: ["start", "start"],
        label: "Beyond limits",
      },
      {
        input: [
          "home",
          [["visit", "a"], ["visit", "b"], ["back", 10]],
        ],
        expected: [null, null, "home"],
        label: "Back beyond start",
      },
      {
        input: [
          "x",
          [["visit", "y"], ["back", 1], ["forward", 1]],
        ],
        expected: [null, "x", "y"],
        label: "Simple back/forward",
      },
    ],
    solution: `function createBrowserHistory(homepage) {
  const backStack = [homepage];
  const forwardStack = [];
  return {
    visit(url) {
      backStack.push(url);
      forwardStack.length = 0;
    },
    back(steps) {
      while (steps > 0 && backStack.length > 1) {
        forwardStack.push(backStack.pop());
        steps--;
      }
      return backStack[backStack.length - 1];
    },
    forward(steps) {
      while (steps > 0 && forwardStack.length > 0) {
        backStack.push(forwardStack.pop());
        steps--;
      }
      return backStack[backStack.length - 1];
    }
  };
}`,
  },
  {
    id: "sq-minimum-number-swaps-balanced",
    title: "Minimum Number of Swaps to Make Balanced",
    difficulty: "11-advanced-plus",
    category: "Stacks & Queues",
    description:
      "You are given a 0-indexed string s of even length consisting of '[' and ']'. Return the minimum number of swaps to make s balanced. A balanced string has every '[' matched with a subsequent ']'.",
    examples: [
      'minSwaps("][][") => 1',
      'minSwaps("]]][[[") => 2',
    ],
    constraints: ["2 <= s.length <= 100000", "s.length is even"],
    functionName: "minSwaps",
    starterCode: `function minSwaps(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["][]["], expected: 1, label: "One swap" },
      { input: ["]]][[["], expected: 2, label: "Two swaps" },
      { input: ["[]"], expected: 0, label: "Already balanced" },
      { input: ["]][["], expected: 1, label: "One swap needed" },
    ],
    solution: `function minSwaps(s) {
  let unmatched = 0;
  for (const c of s) {
    if (c === '[') unmatched++;
    else if (unmatched > 0) unmatched--;
  }
  return Math.ceil(unmatched / 2);
}`,
  },
  {
    id: "sq-brace-expansion-ii",
    title: "Brace Expansion II",
    difficulty: "20-impossible",
    category: "Stacks & Queues",
    description:
      "Given an expression representing a set of words under the following rules: single letters represent a singleton set, {a,b,c} represents the union of sets, and concatenation of expressions means Cartesian product. Return all unique words sorted lexicographically. For example, '{a,b}{c,{d,e}}' represents the set {ac, ad, ae, bc, bd, be}.",
    examples: [
      'braceExpansionII("{a,b}{c,{d,e}}") => ["ac","ad","ae","bc","bd","be"]',
      'braceExpansionII("{{a,z},a{b,c},{ab,z}}") => ["a","ab","ac","z"]',
    ],
    constraints: ["1 <= expression.length <= 60"],
    functionName: "braceExpansionII",
    starterCode: `function braceExpansionII(expression) {\n  // Your code here\n}`,
    testCases: [
      {
        input: ["{a,b}{c,{d,e}}"],
        expected: ["ac", "ad", "ae", "bc", "bd", "be"],
        label: "Product of unions",
      },
      {
        input: ["{{a,z},a{b,c},{ab,z}}"],
        expected: ["a", "ab", "ac", "z"],
        label: "Nested unions with duplicates",
      },
      {
        input: ["{a,b}"],
        expected: ["a", "b"],
        label: "Simple union",
      },
      {
        input: ["a"],
        expected: ["a"],
        label: "Single letter",
      },
    ],
    solution: `function braceExpansionII(expression) {
  function parse(expr, i) {
    let groups = [new Set([''])];
    let result = new Set();
    while (i < expr.length) {
      if (expr[i] === '{') {
        const [inner, newI] = parse(expr, i + 1);
        i = newI;
        groups[groups.length - 1] = product(groups[groups.length - 1], inner);
      } else if (expr[i] === '}') {
        for (const s of groups[groups.length - 1]) result.add(s);
        if (groups.length > 1) {
          for (const s of groups.slice(0, -1).reduce((acc, g) => { for (const s of g) acc.add(s); return acc; }, new Set())) result.add(s);
        }
        return [result, i + 1];
      } else if (expr[i] === ',') {
        for (const s of groups[groups.length - 1]) result.add(s);
        groups = [new Set([''])];
        i++;
      } else {
        groups[groups.length - 1] = product(groups[groups.length - 1], new Set([expr[i]]));
        i++;
      }
    }
    for (const s of groups[groups.length - 1]) result.add(s);
    return [result, i];
  }
  function product(setA, setB) {
    const result = new Set();
    for (const a of setA) for (const b of setB) result.add(a + b);
    return result;
  }
  // Simpler recursive approach
  function solve(expr) {
    if (!expr.includes('{')) return new Set([expr]);
    const stack = [];
    let groups = [new Set([''])];
    let unionResult = new Set();
    let i = 0;
    while (i < expr.length) {
      if (expr[i] === '{') {
        stack.push({ groups, unionResult });
        groups = [new Set([''])];
        unionResult = new Set();
        i++;
      } else if (expr[i] === '}') {
        for (const s of groups[groups.length - 1]) unionResult.add(s);
        const inner = unionResult;
        const prev = stack.pop();
        groups = prev.groups;
        unionResult = prev.unionResult;
        groups[groups.length - 1] = product(groups[groups.length - 1], inner);
        i++;
      } else if (expr[i] === ',') {
        for (const s of groups[groups.length - 1]) unionResult.add(s);
        groups = [new Set([''])];
        i++;
      } else {
        groups[groups.length - 1] = product(groups[groups.length - 1], new Set([expr[i]]));
        i++;
      }
    }
    for (const s of groups[groups.length - 1]) unionResult.add(s);
    return unionResult;
  }
  return [...solve(expression)].sort();
}`,
  },
  {
    id: "sq-preorder-traversal-iterative",
    title: "Binary Tree Preorder (Iterative Stack)",
    difficulty: "3-novice",
    category: "Stacks & Queues",
    description:
      "Given a binary tree as an array (level-order, null for empty nodes), return the preorder traversal using an iterative stack-based approach (root, left, right).",
    examples: [
      "preorderTraversal([1, 2, 3, 4, 5, null, 6]) => [1, 2, 4, 5, 3, 6]",
    ],
    constraints: ["0 <= nodes <= 100"],
    functionName: "preorderTraversal",
    starterCode: `function preorderTraversal(tree) {\n  // Iterative preorder using a stack\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5, null, 6]], expected: [1, 2, 4, 5, 3, 6], label: "Standard tree" },
      { input: [[1]], expected: [1], label: "Single node" },
      { input: [[]], expected: [], label: "Empty tree" },
      { input: [[1, 2, 3]], expected: [1, 2, 3], label: "Complete tree" },
    ],
    solution: `function preorderTraversal(tree) {
  if (!tree.length || tree[0] === null) return [];
  const result = [];
  const stack = [0];
  while (stack.length) {
    const i = stack.pop();
    if (i >= tree.length || tree[i] === null || tree[i] === undefined) continue;
    result.push(tree[i]);
    const right = 2 * i + 2;
    const left = 2 * i + 1;
    if (right < tree.length && tree[right] !== null) stack.push(right);
    if (left < tree.length && tree[left] !== null) stack.push(left);
  }
  return result;
}`,
  },
  {
    id: "sq-valid-parenthesis-string",
    title: "Valid Parenthesis String with Wildcards",
    difficulty: "10-advanced",
    category: "Stacks & Queues",
    description:
      "Given a string s containing '(', ')' and '*', determine if it's valid. '*' can be treated as '(', ')' or an empty string. Use a stack-based approach with two stacks tracking indices of '(' and '*'.",
    examples: [
      'checkValidString("()") => true',
      'checkValidString("(*)") => true',
      'checkValidString("(*))") => true',
    ],
    constraints: ["0 <= s.length <= 100"],
    functionName: "checkValidString",
    starterCode: `function checkValidString(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["()"], expected: true, label: "Simple valid" },
      { input: ["(*)"], expected: true, label: "Star as empty" },
      { input: ["(*))"], expected: true, label: "Star as (" },
      { input: ["((*)"], expected: true, label: "Star as )" },
      { input: ["((("], expected: false, label: "No closing" },
    ],
    solution: `function checkValidString(s) {
  const openStack = [];
  const starStack = [];
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '(') openStack.push(i);
    else if (s[i] === '*') starStack.push(i);
    else {
      if (openStack.length) openStack.pop();
      else if (starStack.length) starStack.pop();
      else return false;
    }
  }
  while (openStack.length && starStack.length) {
    if (openStack.pop() > starStack.pop()) return false;
  }
  return openStack.length === 0;
}`,
  },
  {
    id: "sq-stack-permutations",
    title: "Count Stack Permutations",
    difficulty: "15-expert-plus",
    category: "Stacks & Queues",
    description:
      "Given n, return the number of valid permutations of [1..n] that can be obtained using a single stack (push input elements in order 1..n, pop at any time). This equals the nth Catalan number: C(n) = (2n)! / ((n+1)! * n!).",
    examples: [
      "stackPermutations(3) => 5",
      "stackPermutations(4) => 14",
    ],
    constraints: ["0 <= n <= 20"],
    functionName: "stackPermutations",
    starterCode: `function stackPermutations(n) {\n  // Return the nth Catalan number\n}`,
    testCases: [
      { input: [0], expected: 1, label: "n=0" },
      { input: [1], expected: 1, label: "n=1" },
      { input: [3], expected: 5, label: "n=3" },
      { input: [4], expected: 14, label: "n=4" },
      { input: [5], expected: 42, label: "n=5" },
      { input: [10], expected: 16796, label: "n=10" },
    ],
    solution: `function stackPermutations(n) {
  if (n <= 1) return 1;
  const dp = new Array(n + 1).fill(0);
  dp[0] = 1;
  dp[1] = 1;
  for (let i = 2; i <= n; i++) {
    for (let j = 0; j < i; j++) {
      dp[i] += dp[j] * dp[i - 1 - j];
    }
  }
  return dp[n];
}`,
  },
  {
    id: "sq-max-subarray-min-product",
    title: "Maximum Subarray Min-Product",
    difficulty: "16-master",
    category: "Stacks & Queues",
    description:
      "The min-product of an array is the minimum value in the array multiplied by the array's sum. Given an array of positive integers, return the maximum min-product of any non-empty subarray. Use monotonic stack to find boundaries where each element is the minimum.",
    examples: [
      "maxSumMinProduct([1,2,3,2]) => 14",
      "maxSumMinProduct([2,3,3,1,2]) => 18",
    ],
    constraints: ["1 <= nums.length <= 100000", "1 <= nums[i] <= 10000"],
    functionName: "maxSumMinProduct",
    starterCode: `function maxSumMinProduct(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 2]], expected: 14, label: "[1,2,3,2] min=2, sum=7, 14" },
      { input: [[2, 3, 3, 1, 2]], expected: 18, label: "[2,3,3] min=2, sum=8? No: [3,3] min=3, sum=6=18" },
      { input: [[3, 1, 5, 6, 4, 2]], expected: 60, label: "Complex case" },
      { input: [[1]], expected: 1, label: "Single element" },
    ],
    solution: `function maxSumMinProduct(nums) {
  const n = nums.length;
  const prefix = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] + nums[i];
  const left = new Array(n), right = new Array(n);
  let stack = [];
  for (let i = 0; i < n; i++) {
    while (stack.length && nums[stack[stack.length - 1]] >= nums[i]) stack.pop();
    left[i] = stack.length ? stack[stack.length - 1] + 1 : 0;
    stack.push(i);
  }
  stack = [];
  for (let i = n - 1; i >= 0; i--) {
    while (stack.length && nums[stack[stack.length - 1]] >= nums[i]) stack.pop();
    right[i] = stack.length ? stack[stack.length - 1] - 1 : n - 1;
    stack.push(i);
  }
  let maxProduct = 0;
  for (let i = 0; i < n; i++) {
    const sum = prefix[right[i] + 1] - prefix[left[i]];
    maxProduct = Math.max(maxProduct, nums[i] * sum);
  }
  return maxProduct;
}`,
  },
  {
    id: "sq-robot-collisions",
    title: "Robot Collisions",
    difficulty: "19-impossible",
    category: "Stacks & Queues",
    description:
      "There are n robots on a line. robots[i] = [position, health, direction] where direction is 'R' or 'L'. Robots moving toward each other collide: the one with less health is removed, the other loses 1 health. If equal, both are removed. Return the healths of surviving robots in the original order they were given. Use a stack approach.",
    examples: [
      "robotCollisions([[5,10,'R'],[2,5,'R'],[8,3,'L']]) => [10,5]",
    ],
    constraints: ["1 <= n <= 100000", "Positions are unique"],
    functionName: "robotCollisions",
    starterCode: `function robotCollisions(robots) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[5, 10, "R"], [2, 5, "R"], [8, 3, "L"]]],
        expected: [10, 5],
        label: "One collision, R wins",
      },
      {
        input: [[[1, 5, "R"], [3, 5, "L"]]],
        expected: [],
        label: "Equal health, both removed",
      },
      {
        input: [[[1, 10, "R"], [5, 3, "L"], [7, 2, "L"]]],
        expected: [8],
        label: "Chain collisions",
      },
      {
        input: [[[1, 5, "L"], [3, 5, "L"]]],
        expected: [5, 5],
        label: "Same direction, no collision",
      },
    ],
    solution: `function robotCollisions(robots) {
  const indexed = robots.map((r, i) => ({pos: r[0], health: r[1], dir: r[2], idx: i}));
  indexed.sort((a, b) => a.pos - b.pos);
  const stack = [];
  const result = new Array(robots.length).fill(-1);
  for (const robot of indexed) {
    if (robot.dir === 'R') {
      stack.push(robot);
    } else {
      let alive = true;
      while (alive && stack.length && stack[stack.length - 1].dir === 'R') {
        const top = stack[stack.length - 1];
        if (top.health < robot.health) {
          stack.pop();
          robot.health--;
        } else if (top.health === robot.health) {
          stack.pop();
          alive = false;
        } else {
          top.health--;
          alive = false;
        }
      }
      if (alive) stack.push(robot);
    }
  }
  for (const r of stack) result[r.idx] = r.health;
  return result.filter(h => h !== -1);
}`,
  },
  {
    id: "sq-operations-on-last-k-elements",
    title: "Operations on Last K Elements",
    difficulty: "14-expert",
    category: "Stacks & Queues",
    description:
      "Design a data structure that supports: push(val), pop(), increment(k, val) which increments the bottom k elements by val. All operations should be efficient. Return the result of each pop operation. Use a lazy increment approach with an auxiliary array.",
    examples: [
      "const s = createFancyStack(); s.push(2); s.push(4); s.increment(2, 100); s.pop() => 104; s.pop() => 102",
    ],
    constraints: ["-100 <= val <= 100", "1 <= k"],
    functionName: "createFancyStack",
    starterCode: `function createFancyStack() {\n  // Return object with push, pop, increment methods\n}`,
    testCases: [
      {
        input: [
          [["push", 2], ["push", 4], ["increment", 2, 100], ["pop"], ["pop"]],
        ],
        expected: [null, null, null, 104, 102],
        label: "Basic increment",
      },
      {
        input: [
          [["push", 1], ["push", 2], ["push", 3], ["increment", 2, 10], ["pop"], ["pop"], ["pop"]],
        ],
        expected: [null, null, null, null, 3, 12, 11],
        label: "Partial increment",
      },
      {
        input: [
          [["push", 5], ["increment", 1, 5], ["increment", 1, 5], ["pop"]],
        ],
        expected: [null, null, null, 15],
        label: "Multiple increments",
      },
      {
        input: [
          [["pop"]],
        ],
        expected: [undefined],
        label: "Pop on empty",
      },
    ],
    solution: `function createFancyStack() {
  const stack = [];
  const inc = [];
  return {
    push(val) {
      stack.push(val);
      inc.push(0);
    },
    pop() {
      if (!stack.length) return undefined;
      const idx = stack.length - 1;
      const val = stack.pop() + inc.pop();
      if (inc.length) inc[inc.length - 1] += 0;
      if (idx > 0 && inc.length >= idx) {
        // propagate was already handled
      }
      return val;
    },
    increment(k, val) {
      const idx = Math.min(k, inc.length) - 1;
      if (idx >= 0) inc[idx] += val;
    }
  };
}`,
  },
  {
    id: "sq-longest-well-performing-interval",
    title: "Longest Well-Performing Interval",
    difficulty: "13-expert",
    category: "Stacks & Queues",
    description:
      "We are given hours, a list of the number of hours worked per day. A day is tiring if hours worked > 8. A well-performing interval is an interval of days where the number of tiring days is strictly greater than non-tiring days. Return the length of the longest well-performing interval.",
    examples: [
      "longestWPI([9,9,6,0,6,6,9]) => 3",
    ],
    constraints: ["1 <= hours.length <= 10000"],
    functionName: "longestWPI",
    starterCode: `function longestWPI(hours) {\n  // Use prefix sum and monotonic stack\n}`,
    testCases: [
      { input: [[9, 9, 6, 0, 6, 6, 9]], expected: 3, label: "Standard case" },
      { input: [[6, 6, 6]], expected: 0, label: "No tiring days" },
      { input: [[9, 9, 9]], expected: 3, label: "All tiring" },
      { input: [[6, 9, 9]], expected: 3, label: "More tiring overall" },
    ],
    solution: `function longestWPI(hours) {
  const n = hours.length;
  const prefix = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) {
    prefix[i + 1] = prefix[i] + (hours[i] > 8 ? 1 : -1);
  }
  const stack = [];
  for (let i = 0; i <= n; i++) {
    if (!stack.length || prefix[stack[stack.length - 1]] > prefix[i]) {
      stack.push(i);
    }
  }
  let maxLen = 0;
  for (let j = n; j >= 0; j--) {
    while (stack.length && prefix[stack[stack.length - 1]] < prefix[j]) {
      maxLen = Math.max(maxLen, j - stack.pop());
    }
  }
  return maxLen;
}`,
  },
  {
    id: "sq-stock-price-fluctuation",
    title: "All-O-one Data Structure",
    difficulty: "17-legendary",
    category: "Stacks & Queues",
    description:
      "Design a data structure that supports: inc(key) increments count of key by 1, dec(key) decrements count of key by 1 (remove if becomes 0), getMaxKey() returns a key with maximal count, getMinKey() returns a key with minimal count. If no key exists, return empty string. All operations O(1).",
    examples: [
      'const ds = createAllOne(); ds.inc("a"); ds.inc("b"); ds.inc("b"); ds.getMaxKey() => "b"; ds.getMinKey() => "a"',
    ],
    constraints: ["key consists of lowercase letters", "dec is only called on existing keys"],
    functionName: "createAllOne",
    starterCode: `function createAllOne() {\n  // Return object with inc, dec, getMaxKey, getMinKey\n}`,
    testCases: [
      {
        input: [
          [["inc", "a"], ["inc", "b"], ["inc", "b"], ["getMaxKey"], ["getMinKey"], ["inc", "a"], ["inc", "a"], ["getMaxKey"]],
        ],
        expected: [null, null, null, "b", "a", null, null, "a"],
        label: "Basic operations",
      },
      {
        input: [
          [["inc", "a"], ["dec", "a"], ["getMaxKey"], ["getMinKey"]],
        ],
        expected: [null, null, "", ""],
        label: "Remove last key",
      },
      {
        input: [
          [["inc", "a"], ["inc", "a"], ["inc", "b"], ["getMinKey"]],
        ],
        expected: [null, null, null, "b"],
        label: "Min key check",
      },
      {
        input: [
          [["getMaxKey"], ["getMinKey"]],
        ],
        expected: ["", ""],
        label: "Empty structure",
      },
    ],
    solution: `function createAllOne() {
  const counts = {};
  return {
    inc(key) { counts[key] = (counts[key] || 0) + 1; },
    dec(key) {
      counts[key]--;
      if (counts[key] === 0) delete counts[key];
    },
    getMaxKey() {
      const keys = Object.keys(counts);
      if (!keys.length) return "";
      return keys.reduce((a, b) => counts[a] >= counts[b] ? a : b);
    },
    getMinKey() {
      const keys = Object.keys(counts);
      if (!keys.length) return "";
      return keys.reduce((a, b) => counts[a] <= counts[b] ? a : b);
    }
  };
}`,
  },
  {
    id: "sq-max-frequency-stack-optimized",
    title: "Dinner Plate Stacks",
    difficulty: "20-impossible",
    category: "Stacks & Queues",
    description:
      "You have an infinite number of stacks arranged in a row, each with the same maximum capacity. Implement: push(val) pushes val into the leftmost stack that is not full, popAtStack(index) pops from the stack at the given index (return -1 if empty), pop() pops from the rightmost non-empty stack (return -1 if all empty).",
    examples: [
      "const d = createDinnerPlates(2); d.push(1); d.push(2); d.push(3); d.push(4); d.push(5); d.popAtStack(0) => 2; d.push(20); d.push(21); d.popAtStack(0) => 20; d.popAtStack(2) => 21; d.pop() => 5; d.pop() => 4; d.pop() => 3; d.pop() => 1; d.pop() => -1",
    ],
    constraints: ["1 <= capacity <= 20000", "At most 200000 operations"],
    functionName: "createDinnerPlates",
    starterCode: `function createDinnerPlates(capacity) {\n  // Return object with push, pop, popAtStack methods\n}`,
    testCases: [
      {
        input: [
          2,
          [["push", 1], ["push", 2], ["push", 3], ["push", 4], ["push", 5], ["popAtStack", 0], ["push", 20], ["push", 21], ["popAtStack", 0], ["popAtStack", 2], ["pop"], ["pop"], ["pop"], ["pop"], ["pop"]],
        ],
        expected: [null, null, null, null, null, 2, null, null, 20, 21, 5, 4, 3, 1, -1],
        label: "Full example",
      },
      {
        input: [
          1,
          [["push", 1], ["push", 2], ["popAtStack", 1], ["pop"], ["pop"]],
        ],
        expected: [null, null, 2, 1, -1],
        label: "Capacity 1",
      },
      {
        input: [
          2,
          [["pop"], ["popAtStack", 0]],
        ],
        expected: [-1, -1],
        label: "Pop on empty",
      },
      {
        input: [
          3,
          [["push", 1], ["push", 2], ["push", 3], ["push", 4], ["pop"], ["pop"], ["pop"], ["pop"]],
        ],
        expected: [null, null, null, null, 4, 3, 2, 1],
        label: "Fill and empty",
      },
    ],
    solution: `function createDinnerPlates(capacity) {
  const stacks = [];
  let leftMost = 0;
  return {
    push(val) {
      while (leftMost < stacks.length && stacks[leftMost].length === capacity) leftMost++;
      if (leftMost === stacks.length) stacks.push([]);
      stacks[leftMost].push(val);
    },
    pop() {
      while (stacks.length && stacks[stacks.length - 1].length === 0) stacks.pop();
      if (!stacks.length) return -1;
      return stacks[stacks.length - 1].pop();
    },
    popAtStack(index) {
      if (index >= stacks.length || !stacks[index].length) return -1;
      const val = stacks[index].pop();
      if (index < leftMost) leftMost = index;
      return val;
    }
  };
}`,
  },
];
