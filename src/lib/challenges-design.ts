import type { Challenge } from "./challenges";

export const designChallenges: Challenge[] = [
  // ═══════════════════════════════════════════════════════════
  // LEVEL 1-BEGINNER  (Stack, Queue basics)
  // ═══════════════════════════════════════════════════════════
  {
    id: "design-stack",
    title: "Implement Stack",
    difficulty: "1-beginner",
    category: "Design",
    description:
      "Implement a stack data structure supporting push, pop, peek, and isEmpty. Your function receives an array of operations and returns the collected results. push returns null, pop returns the removed element (or -1 if empty), peek returns the top (or -1 if empty), isEmpty returns a boolean.",
    examples: [
      'runStack([["push",5],["push",3],["peek"],["pop"],["pop"],["isEmpty"]]) => [null,null,3,3,5,true]',
    ],
    constraints: [
      "Operations: push(val), pop(), peek(), isEmpty()",
      "Return -1 for pop/peek on empty stack",
    ],
    functionName: "runStack",
    starterCode: `function runStack(operations) {\n  // Implement a stack and process each operation\n  // Return an array of results\n}`,
    testCases: [
      {
        input: [[["push", 5], ["push", 3], ["peek"], ["pop"], ["pop"], ["isEmpty"]]],
        expected: [null, null, 3, 3, 5, true],
        label: "Basic push/pop/peek",
      },
      {
        input: [[["isEmpty"], ["pop"], ["push", 1], ["isEmpty"], ["peek"]]],
        expected: [true, -1, null, false, 1],
        label: "Empty stack operations",
      },
      {
        input: [[["push", 10], ["push", 20], ["push", 30], ["pop"], ["pop"], ["pop"], ["pop"]]],
        expected: [null, null, null, 30, 20, 10, -1],
        label: "Multiple pops including empty",
      },
    ],
    solution: `function runStack(operations) {
  const stack = [];
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "push") { stack.push(args[0]); results.push(null); }
    else if (cmd === "pop") { results.push(stack.length ? stack.pop() : -1); }
    else if (cmd === "peek") { results.push(stack.length ? stack[stack.length - 1] : -1); }
    else if (cmd === "isEmpty") { results.push(stack.length === 0); }
  }
  return results;
}`,
  },
  {
    id: "design-queue",
    title: "Implement Queue",
    difficulty: "1-beginner",
    category: "Design",
    description:
      "Implement a queue supporting enqueue, dequeue, front, and isEmpty. enqueue returns null, dequeue returns the removed element (or -1 if empty), front returns the front element (or -1 if empty), isEmpty returns a boolean.",
    examples: [
      'runQueue([["enqueue",1],["enqueue",2],["front"],["dequeue"],["front"]]) => [null,null,1,1,2]',
    ],
    constraints: [
      "Operations: enqueue(val), dequeue(), front(), isEmpty()",
      "Return -1 for dequeue/front on empty queue",
    ],
    functionName: "runQueue",
    starterCode: `function runQueue(operations) {\n  // Implement a queue and process each operation\n  // Return an array of results\n}`,
    testCases: [
      {
        input: [[["enqueue", 1], ["enqueue", 2], ["front"], ["dequeue"], ["front"]]],
        expected: [null, null, 1, 1, 2],
        label: "Basic enqueue/dequeue",
      },
      {
        input: [[["isEmpty"], ["dequeue"], ["enqueue", 5], ["isEmpty"], ["dequeue"], ["isEmpty"]]],
        expected: [true, -1, null, false, 5, true],
        label: "Empty queue operations",
      },
      {
        input: [[["enqueue", 10], ["enqueue", 20], ["enqueue", 30], ["dequeue"], ["dequeue"], ["dequeue"], ["dequeue"]]],
        expected: [null, null, null, 10, 20, 30, -1],
        label: "FIFO order verification",
      },
    ],
    solution: `function runQueue(operations) {
  const queue = [];
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "enqueue") { queue.push(args[0]); results.push(null); }
    else if (cmd === "dequeue") { results.push(queue.length ? queue.shift() : -1); }
    else if (cmd === "front") { results.push(queue.length ? queue[0] : -1); }
    else if (cmd === "isEmpty") { results.push(queue.length === 0); }
  }
  return results;
}`,
  },
  {
    id: "design-stack-with-array",
    title: "Stack Using Fixed Array",
    difficulty: "1-beginner",
    category: "Design",
    description:
      "Implement a stack with a fixed-size array of given capacity. push returns true if successful, false if full. pop returns removed element or -1 if empty. isFull and isEmpty return booleans. First operation is always ['init', capacity].",
    examples: [
      'runFixedStack([["init",3],["push",1],["push",2],["push",3],["push",4],["isFull"]]) => [null,true,true,true,false,true]',
    ],
    constraints: [
      "First operation is init(capacity)",
      "push returns false when full",
    ],
    functionName: "runFixedStack",
    starterCode: `function runFixedStack(operations) {\n  // Implement a fixed-size stack\n  // Return an array of results\n}`,
    testCases: [
      {
        input: [[["init", 3], ["push", 1], ["push", 2], ["push", 3], ["push", 4], ["isFull"]]],
        expected: [null, true, true, true, false, true],
        label: "Push to full stack",
      },
      {
        input: [[["init", 2], ["push", 5], ["push", 10], ["pop"], ["push", 15], ["pop"], ["pop"], ["isEmpty"]]],
        expected: [null, true, true, 10, true, 15, 5, true],
        label: "Pop and re-push",
      },
      {
        input: [[["init", 1], ["isEmpty"], ["push", 42], ["isEmpty"], ["isFull"], ["pop"], ["isEmpty"]]],
        expected: [null, true, true, false, true, 42, true],
        label: "Capacity 1 stack",
      },
    ],
    solution: `function runFixedStack(operations) {
  let arr, top, capacity;
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "init") { capacity = args[0]; arr = new Array(capacity); top = -1; results.push(null); }
    else if (cmd === "push") {
      if (top >= capacity - 1) { results.push(false); }
      else { arr[++top] = args[0]; results.push(true); }
    }
    else if (cmd === "pop") { results.push(top >= 0 ? arr[top--] : -1); }
    else if (cmd === "isFull") { results.push(top === capacity - 1); }
    else if (cmd === "isEmpty") { results.push(top === -1); }
  }
  return results;
}`,
  },
  {
    id: "design-queue-using-stacks",
    title: "Queue Using Two Stacks",
    difficulty: "2-beginner",
    category: "Design",
    description:
      "Implement a queue using only two stacks (arrays with push/pop). Support enqueue, dequeue, front, and isEmpty.",
    examples: [
      'runQueueStacks([["enqueue",1],["enqueue",2],["dequeue"],["enqueue",3],["front"]]) => [null,null,1,null,2]',
    ],
    constraints: [
      "You must only use push/pop on your internal arrays",
      "Amortized O(1) per operation",
    ],
    functionName: "runQueueStacks",
    starterCode: `function runQueueStacks(operations) {\n  // Implement a queue using two stacks\n}`,
    testCases: [
      {
        input: [[["enqueue", 1], ["enqueue", 2], ["dequeue"], ["enqueue", 3], ["front"]]],
        expected: [null, null, 1, null, 2],
        label: "Basic queue via stacks",
      },
      {
        input: [[["enqueue", 10], ["enqueue", 20], ["enqueue", 30], ["dequeue"], ["dequeue"], ["front"]]],
        expected: [null, null, null, 10, 20, 30],
        label: "Multiple dequeues",
      },
      {
        input: [[["isEmpty"], ["enqueue", 5], ["isEmpty"], ["dequeue"], ["isEmpty"]]],
        expected: [true, null, false, 5, true],
        label: "isEmpty checks",
      },
    ],
    solution: `function runQueueStacks(operations) {
  const s1 = [], s2 = [];
  const results = [];
  function transfer() { if (!s2.length) while (s1.length) s2.push(s1.pop()); }
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "enqueue") { s1.push(args[0]); results.push(null); }
    else if (cmd === "dequeue") { transfer(); results.push(s2.length ? s2.pop() : -1); }
    else if (cmd === "front") { transfer(); results.push(s2.length ? s2[s2.length - 1] : -1); }
    else if (cmd === "isEmpty") { results.push(s1.length === 0 && s2.length === 0); }
  }
  return results;
}`,
  },
  {
    id: "design-deque",
    title: "Implement Deque",
    difficulty: "2-beginner",
    category: "Design",
    description:
      "Implement a double-ended queue (deque) supporting pushFront, pushBack, popFront, popBack, front, back, isEmpty, and size. Pop/front/back return -1 if empty.",
    examples: [
      'runDeque([["pushBack",1],["pushFront",2],["front"],["back"],["popFront"],["popBack"]]) => [null,null,2,1,2,1]',
    ],
    constraints: ["All operations run in O(1) amortized time"],
    functionName: "runDeque",
    starterCode: `function runDeque(operations) {\n  // Implement a deque\n}`,
    testCases: [
      {
        input: [[["pushBack", 1], ["pushFront", 2], ["front"], ["back"], ["popFront"], ["popBack"]]],
        expected: [null, null, 2, 1, 2, 1],
        label: "Basic deque operations",
      },
      {
        input: [[["pushFront", 3], ["pushFront", 2], ["pushFront", 1], ["popBack"], ["popBack"], ["popBack"], ["isEmpty"]]],
        expected: [null, null, null, 3, 2, 1, true],
        label: "All pushFront then popBack",
      },
      {
        input: [[["isEmpty"], ["size"], ["popFront"], ["pushBack", 5], ["size"], ["front"], ["back"]]],
        expected: [true, 0, -1, null, 1, 5, 5],
        label: "Size and empty checks",
      },
    ],
    solution: `function runDeque(operations) {
  const arr = [];
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "pushFront") { arr.unshift(args[0]); results.push(null); }
    else if (cmd === "pushBack") { arr.push(args[0]); results.push(null); }
    else if (cmd === "popFront") { results.push(arr.length ? arr.shift() : -1); }
    else if (cmd === "popBack") { results.push(arr.length ? arr.pop() : -1); }
    else if (cmd === "front") { results.push(arr.length ? arr[0] : -1); }
    else if (cmd === "back") { results.push(arr.length ? arr[arr.length - 1] : -1); }
    else if (cmd === "isEmpty") { results.push(arr.length === 0); }
    else if (cmd === "size") { results.push(arr.length); }
  }
  return results;
}`,
  },
  {
    id: "design-circular-buffer",
    title: "Circular Buffer",
    difficulty: "3-beginner",
    category: "Design",
    description:
      "Implement a circular buffer (ring buffer) with fixed capacity. Support enqueue (returns true/false), dequeue (returns value or -1), front (returns value or -1), isFull, isEmpty. First operation is ['init', capacity].",
    examples: [
      'runCircularBuffer([["init",3],["enqueue",1],["enqueue",2],["enqueue",3],["enqueue",4],["isFull"],["dequeue"],["enqueue",4],["front"]]) => [null,true,true,true,false,true,1,true,2]',
    ],
    constraints: ["All operations O(1)", "1 <= capacity <= 1000"],
    functionName: "runCircularBuffer",
    starterCode: `function runCircularBuffer(operations) {\n  // Implement a circular buffer\n}`,
    testCases: [
      {
        input: [[["init", 3], ["enqueue", 1], ["enqueue", 2], ["enqueue", 3], ["enqueue", 4], ["isFull"], ["dequeue"], ["enqueue", 4], ["front"]]],
        expected: [null, true, true, true, false, true, 1, true, 2],
        label: "Full buffer then dequeue and re-enqueue",
      },
      {
        input: [[["init", 2], ["isEmpty"], ["dequeue"], ["enqueue", 10], ["enqueue", 20], ["front"], ["dequeue"], ["dequeue"], ["isEmpty"]]],
        expected: [null, true, -1, true, true, 10, 10, 20, true],
        label: "Empty buffer edge cases",
      },
      {
        input: [[["init", 1], ["enqueue", 5], ["isFull"], ["enqueue", 6], ["dequeue"], ["enqueue", 7], ["front"]]],
        expected: [null, true, true, false, 5, true, 7],
        label: "Capacity 1 circular buffer",
      },
    ],
    solution: `function runCircularBuffer(operations) {
  let buf, head, tail, count, cap;
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "init") { cap = args[0]; buf = new Array(cap); head = 0; tail = 0; count = 0; results.push(null); }
    else if (cmd === "enqueue") {
      if (count === cap) { results.push(false); }
      else { buf[tail] = args[0]; tail = (tail + 1) % cap; count++; results.push(true); }
    }
    else if (cmd === "dequeue") {
      if (count === 0) { results.push(-1); }
      else { const v = buf[head]; head = (head + 1) % cap; count--; results.push(v); }
    }
    else if (cmd === "front") { results.push(count > 0 ? buf[head] : -1); }
    else if (cmd === "isFull") { results.push(count === cap); }
    else if (cmd === "isEmpty") { results.push(count === 0); }
  }
  return results;
}`,
  },
  {
    id: "design-min-stack",
    title: "Min Stack",
    difficulty: "3-beginner",
    category: "Design",
    description:
      "Implement a stack that supports push, pop, top, and getMin in O(1) time. push returns null, pop returns the removed element, top returns the top, getMin returns the minimum. Return -1 for operations on empty stack (except getMin returns Infinity).",
    examples: [
      'runMinStack([["push",-2],["push",0],["push",-3],["getMin"],["pop"],["top"],["getMin"]]) => [null,null,null,-3,-3,0,-2]',
    ],
    constraints: ["All operations must be O(1)", "Values can be negative"],
    functionName: "runMinStack",
    starterCode: `function runMinStack(operations) {\n  // Implement a min stack\n}`,
    testCases: [
      {
        input: [[["push", -2], ["push", 0], ["push", -3], ["getMin"], ["pop"], ["top"], ["getMin"]]],
        expected: [null, null, null, -3, -3, 0, -2],
        label: "Classic min stack example",
      },
      {
        input: [[["push", 5], ["push", 3], ["push", 7], ["getMin"], ["pop"], ["getMin"], ["pop"], ["getMin"]]],
        expected: [null, null, null, 3, 7, 3, 3, 5],
        label: "Tracking min through pops",
      },
      {
        input: [[["push", 1], ["push", 1], ["push", 1], ["getMin"], ["pop"], ["getMin"]]],
        expected: [null, null, null, 1, 1, 1],
        label: "Duplicate minimum values",
      },
    ],
    solution: `function runMinStack(operations) {
  const stack = [];
  const minStack = [];
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "push") {
      stack.push(args[0]);
      minStack.push(minStack.length === 0 ? args[0] : Math.min(args[0], minStack[minStack.length - 1]));
      results.push(null);
    } else if (cmd === "pop") {
      minStack.pop();
      results.push(stack.length ? stack.pop() : -1);
    } else if (cmd === "top") {
      results.push(stack.length ? stack[stack.length - 1] : -1);
    } else if (cmd === "getMin") {
      results.push(minStack.length ? minStack[minStack.length - 1] : Infinity);
    }
  }
  return results;
}`,
  },
  {
    id: "design-max-stack",
    title: "Max Stack",
    difficulty: "3-beginner",
    category: "Design",
    description:
      "Implement a stack that supports push, pop, top, getMax, and popMax (removes and returns the maximum element; if there are duplicates, remove the topmost one). push returns null, pop/popMax return the removed element.",
    examples: [
      'runMaxStack([["push",5],["push",1],["push",5],["top"],["popMax"],["top"],["getMax"],["pop"],["top"]]) => [null,null,null,5,5,1,5,1,5]',
    ],
    constraints: ["popMax removes the top-most maximum element"],
    functionName: "runMaxStack",
    starterCode: `function runMaxStack(operations) {\n  // Implement a max stack with popMax\n}`,
    testCases: [
      {
        input: [[["push", 5], ["push", 1], ["push", 5], ["top"], ["popMax"], ["top"], ["getMax"], ["pop"], ["top"]]],
        expected: [null, null, null, 5, 5, 1, 5, 1, 5],
        label: "popMax removes topmost max",
      },
      {
        input: [[["push", 3], ["push", 2], ["push", 1], ["getMax"], ["popMax"], ["getMax"]]],
        expected: [null, null, null, 3, 3, 2],
        label: "Max at bottom of stack",
      },
      {
        input: [[["push", 10], ["push", 10], ["popMax"], ["popMax"]]],
        expected: [null, null, 10, 10],
        label: "Duplicate max values",
      },
    ],
    solution: `function runMaxStack(operations) {
  const stack = [];
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "push") { stack.push(args[0]); results.push(null); }
    else if (cmd === "pop") { results.push(stack.pop()); }
    else if (cmd === "top") { results.push(stack[stack.length - 1]); }
    else if (cmd === "getMax") { results.push(Math.max(...stack)); }
    else if (cmd === "popMax") {
      let maxVal = Math.max(...stack);
      let idx = stack.lastIndexOf(maxVal);
      stack.splice(idx, 1);
      results.push(maxVal);
    }
  }
  return results;
}`,
  },
  {
    id: "design-two-stacks-one-array",
    title: "Two Stacks in One Array",
    difficulty: "4-beginner",
    category: "Design",
    description:
      "Implement two stacks using a single fixed-size array. First operation is ['init', size]. Support push1(val), push2(val) (return true/false), pop1(), pop2() (return value or -1), peek1(), peek2() (return value or -1). Stack 1 grows from the left, stack 2 from the right.",
    examples: [
      'runTwoStacks([["init",5],["push1",1],["push2",2],["pop1"],["pop2"]]) => [null,true,true,1,2]',
    ],
    constraints: ["Space shared between both stacks", "Total elements <= array size"],
    functionName: "runTwoStacks",
    starterCode: `function runTwoStacks(operations) {\n  // Implement two stacks in one array\n}`,
    testCases: [
      {
        input: [[["init", 5], ["push1", 1], ["push2", 2], ["pop1"], ["pop2"]]],
        expected: [null, true, true, 1, 2],
        label: "Basic two stack operations",
      },
      {
        input: [[["init", 3], ["push1", 1], ["push1", 2], ["push2", 3], ["push1", 4], ["push2", 5]]],
        expected: [null, true, true, true, false, false],
        label: "Array full - both stacks fail",
      },
      {
        input: [[["init", 4], ["push1", 10], ["push1", 20], ["push2", 30], ["push2", 40], ["peek1"], ["peek2"], ["pop1"], ["pop2"]]],
        expected: [null, true, true, true, true, 20, 40, 20, 40],
        label: "Peek and pop both stacks",
      },
    ],
    solution: `function runTwoStacks(operations) {
  let arr, top1, top2, size;
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "init") { size = args[0]; arr = new Array(size); top1 = -1; top2 = size; results.push(null); }
    else if (cmd === "push1") {
      if (top1 + 1 < top2) { arr[++top1] = args[0]; results.push(true); }
      else results.push(false);
    }
    else if (cmd === "push2") {
      if (top2 - 1 > top1) { arr[--top2] = args[0]; results.push(true); }
      else results.push(false);
    }
    else if (cmd === "pop1") { results.push(top1 >= 0 ? arr[top1--] : -1); }
    else if (cmd === "pop2") { results.push(top2 < size ? arr[top2++] : -1); }
    else if (cmd === "peek1") { results.push(top1 >= 0 ? arr[top1] : -1); }
    else if (cmd === "peek2") { results.push(top2 < size ? arr[top2] : -1); }
  }
  return results;
}`,
  },
  {
    id: "design-stack-using-queue",
    title: "Stack Using Queues",
    difficulty: "4-beginner",
    category: "Design",
    description:
      "Implement a stack using only queue operations (push to back, pop from front, peek front, size). Support push, pop, top, isEmpty.",
    examples: [
      'runStackQueue([["push",1],["push",2],["top"],["pop"],["isEmpty"]]) => [null,null,2,2,false]',
    ],
    constraints: ["Only use queue operations internally"],
    functionName: "runStackQueue",
    starterCode: `function runStackQueue(operations) {\n  // Implement a stack using queue operations\n}`,
    testCases: [
      {
        input: [[["push", 1], ["push", 2], ["top"], ["pop"], ["isEmpty"]]],
        expected: [null, null, 2, 2, false],
        label: "Basic stack-via-queue",
      },
      {
        input: [[["push", 10], ["push", 20], ["push", 30], ["pop"], ["pop"], ["top"]]],
        expected: [null, null, null, 30, 20, 10],
        label: "LIFO order verification",
      },
      {
        input: [[["isEmpty"], ["push", 5], ["top"], ["pop"], ["isEmpty"]]],
        expected: [true, null, 5, 5, true],
        label: "Empty checks",
      },
    ],
    solution: `function runStackQueue(operations) {
  const q = [];
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "push") {
      q.push(args[0]);
      for (let i = 0; i < q.length - 1; i++) q.push(q.shift());
      results.push(null);
    }
    else if (cmd === "pop") { results.push(q.length ? q.shift() : -1); }
    else if (cmd === "top") { results.push(q.length ? q[0] : -1); }
    else if (cmd === "isEmpty") { results.push(q.length === 0); }
  }
  return results;
}`,
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 5-8  (Trie, Heap, HashMap, LinkedList, LRU Cache)
  // ═══════════════════════════════════════════════════════════
  {
    id: "design-trie",
    title: "Implement Trie (Prefix Tree)",
    difficulty: "5-intermediate",
    category: "Design",
    description:
      "Implement a trie with insert, search, and startsWith. insert(word) inserts a string, search(word) returns true if the exact word exists, startsWith(prefix) returns true if any word starts with the given prefix.",
    examples: [
      'runTrie([["insert","apple"],["search","apple"],["search","app"],["startsWith","app"],["insert","app"],["search","app"]]) => [null,true,false,true,null,true]',
    ],
    constraints: ["Words consist of lowercase English letters", "1 <= word.length <= 2000"],
    functionName: "runTrie",
    starterCode: `function runTrie(operations) {\n  // Implement a trie\n}`,
    testCases: [
      {
        input: [[["insert", "apple"], ["search", "apple"], ["search", "app"], ["startsWith", "app"], ["insert", "app"], ["search", "app"]]],
        expected: [null, true, false, true, null, true],
        label: "Classic trie example",
      },
      {
        input: [[["insert", "hello"], ["insert", "hell"], ["insert", "he"], ["search", "he"], ["search", "hel"], ["startsWith", "hel"]]],
        expected: [null, null, null, true, false, true],
        label: "Prefix relationships",
      },
      {
        input: [[["search", "abc"], ["startsWith", "a"], ["insert", "abc"], ["search", "abc"], ["startsWith", "ab"]]],
        expected: [false, false, null, true, true],
        label: "Search before insert",
      },
    ],
    solution: `function runTrie(operations) {
  const root = {};
  const results = [];
  function getNode(word) {
    let node = root;
    for (const c of word) {
      if (!node[c]) return null;
      node = node[c];
    }
    return node;
  }
  for (const op of operations) {
    const [cmd, arg] = op;
    if (cmd === "insert") {
      let node = root;
      for (const c of arg) { if (!node[c]) node[c] = {}; node = node[c]; }
      node.$ = true;
      results.push(null);
    } else if (cmd === "search") {
      const node = getNode(arg);
      results.push(node !== null && node.$ === true);
    } else if (cmd === "startsWith") {
      results.push(getNode(arg) !== null);
    }
  }
  return results;
}`,
  },
  {
    id: "design-min-heap",
    title: "Implement Min Heap / Priority Queue",
    difficulty: "5-intermediate",
    category: "Design",
    description:
      "Implement a min-heap (priority queue) supporting insert(val), extractMin() (returns and removes smallest, or -1 if empty), peek() (returns smallest or -1), and size().",
    examples: [
      'runMinHeap([["insert",3],["insert",1],["insert",2],["peek"],["extractMin"],["peek"]]) => [null,null,null,1,1,2]',
    ],
    constraints: ["insert and extractMin in O(log n)", "peek in O(1)"],
    functionName: "runMinHeap",
    starterCode: `function runMinHeap(operations) {\n  // Implement a min heap\n}`,
    testCases: [
      {
        input: [[["insert", 3], ["insert", 1], ["insert", 2], ["peek"], ["extractMin"], ["peek"]]],
        expected: [null, null, null, 1, 1, 2],
        label: "Basic heap operations",
      },
      {
        input: [[["insert", 5], ["insert", 3], ["insert", 8], ["insert", 1], ["extractMin"], ["extractMin"], ["extractMin"], ["extractMin"], ["extractMin"]]],
        expected: [null, null, null, null, 1, 3, 5, 8, -1],
        label: "Extract all then empty",
      },
      {
        input: [[["size"], ["insert", 10], ["size"], ["insert", 20], ["size"], ["extractMin"], ["size"]]],
        expected: [0, null, 1, null, 2, 10, 1],
        label: "Size tracking",
      },
    ],
    solution: `function runMinHeap(operations) {
  const heap = [];
  const results = [];
  function swap(i, j) { [heap[i], heap[j]] = [heap[j], heap[i]]; }
  function bubbleUp(i) {
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[p] <= heap[i]) break;
      swap(i, p); i = p;
    }
  }
  function sinkDown(i) {
    const n = heap.length;
    while (true) {
      let smallest = i, l = 2 * i + 1, r = 2 * i + 2;
      if (l < n && heap[l] < heap[smallest]) smallest = l;
      if (r < n && heap[r] < heap[smallest]) smallest = r;
      if (smallest === i) break;
      swap(i, smallest); i = smallest;
    }
  }
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "insert") { heap.push(args[0]); bubbleUp(heap.length - 1); results.push(null); }
    else if (cmd === "extractMin") {
      if (!heap.length) { results.push(-1); }
      else { const min = heap[0]; heap[0] = heap[heap.length - 1]; heap.pop(); sinkDown(0); results.push(min); }
    }
    else if (cmd === "peek") { results.push(heap.length ? heap[0] : -1); }
    else if (cmd === "size") { results.push(heap.length); }
  }
  return results;
}`,
  },
  {
    id: "design-max-heap",
    title: "Implement Max Heap",
    difficulty: "5-intermediate",
    category: "Design",
    description:
      "Implement a max-heap supporting insert(val), extractMax() (returns and removes largest, or -1 if empty), peek() (returns largest or -1), and size().",
    examples: [
      'runMaxHeap([["insert",1],["insert",3],["insert",2],["peek"],["extractMax"],["peek"]]) => [null,null,null,3,3,2]',
    ],
    constraints: ["insert and extractMax in O(log n)"],
    functionName: "runMaxHeap",
    starterCode: `function runMaxHeap(operations) {\n  // Implement a max heap\n}`,
    testCases: [
      {
        input: [[["insert", 1], ["insert", 3], ["insert", 2], ["peek"], ["extractMax"], ["peek"]]],
        expected: [null, null, null, 3, 3, 2],
        label: "Basic max heap",
      },
      {
        input: [[["insert", 10], ["insert", 20], ["insert", 5], ["extractMax"], ["insert", 15], ["extractMax"], ["extractMax"]]],
        expected: [null, null, null, 20, null, 15, 10],
        label: "Insert between extractions",
      },
      {
        input: [[["extractMax"], ["insert", 7], ["insert", 7], ["extractMax"], ["extractMax"], ["extractMax"]]],
        expected: [-1, null, null, 7, 7, -1],
        label: "Duplicates and empty",
      },
    ],
    solution: `function runMaxHeap(operations) {
  const heap = [];
  const results = [];
  function swap(i, j) { [heap[i], heap[j]] = [heap[j], heap[i]]; }
  function bubbleUp(i) {
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[p] >= heap[i]) break;
      swap(i, p); i = p;
    }
  }
  function sinkDown(i) {
    const n = heap.length;
    while (true) {
      let largest = i, l = 2 * i + 1, r = 2 * i + 2;
      if (l < n && heap[l] > heap[largest]) largest = l;
      if (r < n && heap[r] > heap[largest]) largest = r;
      if (largest === i) break;
      swap(i, largest); i = largest;
    }
  }
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "insert") { heap.push(args[0]); bubbleUp(heap.length - 1); results.push(null); }
    else if (cmd === "extractMax") {
      if (!heap.length) { results.push(-1); }
      else { const max = heap[0]; heap[0] = heap[heap.length - 1]; heap.pop(); sinkDown(0); results.push(max); }
    }
    else if (cmd === "peek") { results.push(heap.length ? heap[0] : -1); }
    else if (cmd === "size") { results.push(heap.length); }
  }
  return results;
}`,
  },
  {
    id: "design-hashmap",
    title: "Implement HashMap from Scratch",
    difficulty: "6-intermediate",
    category: "Design",
    description:
      "Implement a hash map from scratch (no using Map or Object as the main store). Support put(key, value), get(key) returns value or -1, remove(key) returns null. Use an array of buckets with chaining for collision handling.",
    examples: [
      'runHashMap([["put",1,10],["put",2,20],["get",1],["get",3],["remove",2],["get",2]]) => [null,null,10,-1,null,-1]',
    ],
    constraints: ["0 <= key, value <= 10^6", "Handle collisions with chaining"],
    functionName: "runHashMap",
    starterCode: `function runHashMap(operations) {\n  // Implement a hash map from scratch using an array of buckets\n}`,
    testCases: [
      {
        input: [[["put", 1, 10], ["put", 2, 20], ["get", 1], ["get", 3], ["remove", 2], ["get", 2]]],
        expected: [null, null, 10, -1, null, -1],
        label: "Basic put/get/remove",
      },
      {
        input: [[["put", 1, 1], ["put", 1, 2], ["get", 1], ["put", 1, 3], ["get", 1]]],
        expected: [null, null, 2, null, 3],
        label: "Overwrite existing key",
      },
      {
        input: [[["get", 99], ["remove", 99], ["put", 100, 200], ["get", 100], ["remove", 100], ["get", 100]]],
        expected: [-1, null, null, 200, null, -1],
        label: "Operations on missing keys",
      },
    ],
    solution: `function runHashMap(operations) {
  const SIZE = 1009;
  const buckets = Array.from({ length: SIZE }, () => []);
  function hash(key) { return key % SIZE; }
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "put") {
      const [key, val] = args;
      const b = buckets[hash(key)];
      const idx = b.findIndex(p => p[0] === key);
      if (idx >= 0) b[idx][1] = val;
      else b.push([key, val]);
      results.push(null);
    } else if (cmd === "get") {
      const b = buckets[hash(args[0])];
      const pair = b.find(p => p[0] === args[0]);
      results.push(pair ? pair[1] : -1);
    } else if (cmd === "remove") {
      const b = buckets[hash(args[0])];
      const idx = b.findIndex(p => p[0] === args[0]);
      if (idx >= 0) b.splice(idx, 1);
      results.push(null);
    }
  }
  return results;
}`,
  },
  {
    id: "design-hashset",
    title: "Implement HashSet from Scratch",
    difficulty: "6-intermediate",
    category: "Design",
    description:
      "Implement a hash set from scratch. Support add(val), remove(val) (both return null), and contains(val) (returns boolean).",
    examples: [
      'runHashSet([["add",1],["add",2],["contains",1],["contains",3],["remove",1],["contains",1]]) => [null,null,true,false,null,false]',
    ],
    constraints: ["0 <= val <= 10^6"],
    functionName: "runHashSet",
    starterCode: `function runHashSet(operations) {\n  // Implement a hash set from scratch\n}`,
    testCases: [
      {
        input: [[["add", 1], ["add", 2], ["contains", 1], ["contains", 3], ["remove", 1], ["contains", 1]]],
        expected: [null, null, true, false, null, false],
        label: "Basic set operations",
      },
      {
        input: [[["add", 5], ["add", 5], ["contains", 5], ["remove", 5], ["contains", 5]]],
        expected: [null, null, true, null, false],
        label: "Duplicate add and remove",
      },
      {
        input: [[["contains", 0], ["remove", 0], ["add", 0], ["contains", 0]]],
        expected: [false, null, null, true],
        label: "Operations on value 0",
      },
    ],
    solution: `function runHashSet(operations) {
  const SIZE = 1009;
  const buckets = Array.from({ length: SIZE }, () => []);
  function hash(val) { return val % SIZE; }
  const results = [];
  for (const op of operations) {
    const [cmd, val] = op;
    if (cmd === "add") {
      const b = buckets[hash(val)];
      if (!b.includes(val)) b.push(val);
      results.push(null);
    } else if (cmd === "remove") {
      const b = buckets[hash(val)];
      const idx = b.indexOf(val);
      if (idx >= 0) b.splice(idx, 1);
      results.push(null);
    } else if (cmd === "contains") {
      results.push(buckets[hash(val)].includes(val));
    }
  }
  return results;
}`,
  },
  {
    id: "design-singly-linked-list",
    title: "Implement Singly Linked List",
    difficulty: "6-intermediate",
    category: "Design",
    description:
      "Implement a singly linked list with addAtHead(val), addAtTail(val), addAtIndex(index, val), deleteAtIndex(index), and get(index). get returns the value at that index or -1 if invalid. Other operations return null.",
    examples: [
      'runLinkedList([["addAtHead",1],["addAtTail",3],["addAtIndex",1,2],["get",1],["deleteAtIndex",1],["get",1]]) => [null,null,null,2,null,3]',
    ],
    constraints: ["0 <= index <= 1000", "Indices are 0-based"],
    functionName: "runLinkedList",
    starterCode: `function runLinkedList(operations) {\n  // Implement a singly linked list\n}`,
    testCases: [
      {
        input: [[["addAtHead", 1], ["addAtTail", 3], ["addAtIndex", 1, 2], ["get", 1], ["deleteAtIndex", 1], ["get", 1]]],
        expected: [null, null, null, 2, null, 3],
        label: "Classic linked list example",
      },
      {
        input: [[["get", 0], ["addAtHead", 10], ["get", 0], ["addAtTail", 20], ["get", 1], ["deleteAtIndex", 0], ["get", 0]]],
        expected: [-1, null, 10, null, 20, null, 20],
        label: "Head and tail operations",
      },
      {
        input: [[["addAtHead", 1], ["addAtHead", 2], ["addAtHead", 3], ["get", 0], ["get", 1], ["get", 2], ["get", 3]]],
        expected: [null, null, null, 3, 2, 1, -1],
        label: "Multiple addAtHead",
      },
    ],
    solution: `function runLinkedList(operations) {
  class Node { constructor(val) { this.val = val; this.next = null; } }
  let head = null, size = 0;
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "get") {
      const idx = args[0];
      if (idx < 0 || idx >= size) { results.push(-1); continue; }
      let cur = head;
      for (let i = 0; i < idx; i++) cur = cur.next;
      results.push(cur.val);
    } else if (cmd === "addAtHead") {
      const node = new Node(args[0]);
      node.next = head; head = node; size++;
      results.push(null);
    } else if (cmd === "addAtTail") {
      const node = new Node(args[0]);
      if (!head) { head = node; } else { let cur = head; while (cur.next) cur = cur.next; cur.next = node; }
      size++; results.push(null);
    } else if (cmd === "addAtIndex") {
      const [idx, val] = args;
      if (idx < 0 || idx > size) { results.push(null); continue; }
      if (idx === 0) { const node = new Node(val); node.next = head; head = node; }
      else { let cur = head; for (let i = 0; i < idx - 1; i++) cur = cur.next; const node = new Node(val); node.next = cur.next; cur.next = node; }
      size++; results.push(null);
    } else if (cmd === "deleteAtIndex") {
      const idx = args[0];
      if (idx < 0 || idx >= size) { results.push(null); continue; }
      if (idx === 0) head = head.next;
      else { let cur = head; for (let i = 0; i < idx - 1; i++) cur = cur.next; cur.next = cur.next.next; }
      size--; results.push(null);
    }
  }
  return results;
}`,
  },
  {
    id: "design-doubly-linked-list",
    title: "Implement Doubly Linked List",
    difficulty: "7-intermediate",
    category: "Design",
    description:
      "Implement a doubly linked list with addAtHead(val), addAtTail(val), addAtIndex(index, val), deleteAtIndex(index), get(index), and getReverse(index) which returns the value at index from the end (0 = last element).",
    examples: [
      'runDoublyLinkedList([["addAtHead",1],["addAtTail",2],["addAtTail",3],["getReverse",0],["get",0]]) => [null,null,null,3,1]',
    ],
    constraints: ["O(n) get, O(1) add at head/tail"],
    functionName: "runDoublyLinkedList",
    starterCode: `function runDoublyLinkedList(operations) {\n  // Implement a doubly linked list\n}`,
    testCases: [
      {
        input: [[["addAtHead", 1], ["addAtTail", 2], ["addAtTail", 3], ["getReverse", 0], ["get", 0]]],
        expected: [null, null, null, 3, 1],
        label: "Forward and reverse get",
      },
      {
        input: [[["addAtTail", 10], ["addAtTail", 20], ["addAtHead", 5], ["get", 0], ["get", 1], ["get", 2], ["deleteAtIndex", 1], ["get", 1]]],
        expected: [null, null, null, 5, 10, 20, null, 20],
        label: "Delete middle element",
      },
      {
        input: [[["addAtHead", 1], ["addAtIndex", 1, 2], ["addAtIndex", 2, 3], ["getReverse", 0], ["getReverse", 1], ["getReverse", 2]]],
        expected: [null, null, null, 3, 2, 1],
        label: "Reverse index traversal",
      },
    ],
    solution: `function runDoublyLinkedList(operations) {
  class Node { constructor(val) { this.val = val; this.prev = null; this.next = null; } }
  const sentinel = { head: new Node(0), tail: new Node(0) };
  sentinel.head.next = sentinel.tail; sentinel.tail.prev = sentinel.head;
  let size = 0;
  const results = [];
  function getNodeAt(idx) { let cur = sentinel.head.next; for (let i = 0; i < idx; i++) cur = cur.next; return cur; }
  function addAfter(node, val) { const n = new Node(val); n.next = node.next; n.prev = node; node.next.prev = n; node.next = n; size++; }
  function removeNode(node) { node.prev.next = node.next; node.next.prev = node.prev; size--; }
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "addAtHead") { addAfter(sentinel.head, args[0]); results.push(null); }
    else if (cmd === "addAtTail") { addAfter(sentinel.tail.prev, args[0]); results.push(null); }
    else if (cmd === "addAtIndex") {
      const [idx, val] = args;
      if (idx < 0 || idx > size) { results.push(null); continue; }
      const prev = idx === 0 ? sentinel.head : getNodeAt(idx - 1);
      addAfter(prev, val); results.push(null);
    }
    else if (cmd === "deleteAtIndex") {
      if (args[0] < 0 || args[0] >= size) { results.push(null); continue; }
      removeNode(getNodeAt(args[0])); results.push(null);
    }
    else if (cmd === "get") {
      if (args[0] < 0 || args[0] >= size) { results.push(-1); }
      else results.push(getNodeAt(args[0]).val);
    }
    else if (cmd === "getReverse") {
      if (args[0] < 0 || args[0] >= size) { results.push(-1); }
      else { let cur = sentinel.tail.prev; for (let i = 0; i < args[0]; i++) cur = cur.prev; results.push(cur.val); }
    }
  }
  return results;
}`,
  },
  {
    id: "design-lru-cache",
    title: "LRU Cache (Design)",
    difficulty: "7-intermediate",
    category: "Design",
    description:
      "Implement a Least Recently Used (LRU) cache. Support init(capacity), put(key, value) (returns null), and get(key) (returns value or -1). When the cache exceeds capacity, evict the least recently used item. Both get and put count as 'use'.",
    examples: [
      'runLRUCache([["init",2],["put",1,1],["put",2,2],["get",1],["put",3,3],["get",2],["get",3]]) => [null,null,null,1,null,-1,3]',
    ],
    constraints: ["O(1) for both get and put", "1 <= capacity <= 3000"],
    functionName: "runLRUCache",
    starterCode: `function runLRUCache(operations) {\n  // Implement an LRU cache\n}`,
    testCases: [
      {
        input: [[["init", 2], ["put", 1, 1], ["put", 2, 2], ["get", 1], ["put", 3, 3], ["get", 2], ["get", 3]]],
        expected: [null, null, null, 1, null, -1, 3],
        label: "Classic LRU eviction",
      },
      {
        input: [[["init", 1], ["put", 1, 10], ["get", 1], ["put", 2, 20], ["get", 1], ["get", 2]]],
        expected: [null, null, 10, null, -1, 20],
        label: "Capacity 1 LRU",
      },
      {
        input: [[["init", 2], ["put", 1, 1], ["put", 2, 2], ["put", 1, 10], ["get", 1], ["put", 3, 3], ["get", 2], ["get", 1]]],
        expected: [null, null, null, null, 10, null, -1, 10],
        label: "Update refreshes usage",
      },
    ],
    solution: `function runLRUCache(operations) {
  let cap, map, head, tail;
  function makeNode(k, v) { return { key: k, val: v, prev: null, next: null }; }
  function remove(node) { node.prev.next = node.next; node.next.prev = node.prev; }
  function addToFront(node) { node.next = head.next; node.prev = head; head.next.prev = node; head.next = node; }
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "init") {
      cap = args[0]; map = new Map();
      head = makeNode(0, 0); tail = makeNode(0, 0);
      head.next = tail; tail.prev = head;
      results.push(null);
    } else if (cmd === "get") {
      if (map.has(args[0])) { const node = map.get(args[0]); remove(node); addToFront(node); results.push(node.val); }
      else results.push(-1);
    } else if (cmd === "put") {
      const [key, val] = args;
      if (map.has(key)) { const node = map.get(key); node.val = val; remove(node); addToFront(node); }
      else {
        const node = makeNode(key, val); map.set(key, node); addToFront(node);
        if (map.size > cap) { const lru = tail.prev; remove(lru); map.delete(lru.key); }
      }
      results.push(null);
    }
  }
  return results;
}`,
  },
  {
    id: "design-ordered-map",
    title: "Implement Ordered Map (BST-based)",
    difficulty: "8-intermediate",
    category: "Design",
    description:
      "Implement an ordered map backed by a binary search tree. Support put(key, val), get(key) (returns val or -1), remove(key), min() (returns smallest key or -1), max() (returns largest key or -1). All except get/min/max return null.",
    examples: [
      'runOrderedMap([["put",3,30],["put",1,10],["put",2,20],["min"],["max"],["get",2]]) => [null,null,null,1,3,20]',
    ],
    constraints: ["Keys are integers", "No duplicate keys"],
    functionName: "runOrderedMap",
    starterCode: `function runOrderedMap(operations) {\n  // Implement a BST-backed ordered map\n}`,
    testCases: [
      {
        input: [[["put", 3, 30], ["put", 1, 10], ["put", 2, 20], ["min"], ["max"], ["get", 2]]],
        expected: [null, null, null, 1, 3, 20],
        label: "Basic ordered map",
      },
      {
        input: [[["put", 5, 50], ["put", 3, 30], ["put", 7, 70], ["remove", 5], ["min"], ["max"], ["get", 5]]],
        expected: [null, null, null, null, 3, 7, -1],
        label: "Remove root node",
      },
      {
        input: [[["min"], ["max"], ["put", 1, 100], ["put", 1, 200], ["get", 1], ["min"]]],
        expected: [-1, -1, null, null, 200, 1],
        label: "Empty map and update",
      },
    ],
    solution: `function runOrderedMap(operations) {
  class Node { constructor(k, v) { this.key = k; this.val = v; this.left = null; this.right = null; } }
  let root = null;
  function insert(node, k, v) {
    if (!node) return new Node(k, v);
    if (k < node.key) node.left = insert(node.left, k, v);
    else if (k > node.key) node.right = insert(node.right, k, v);
    else node.val = v;
    return node;
  }
  function findMin(node) { while (node.left) node = node.left; return node; }
  function removeNode(node, k) {
    if (!node) return null;
    if (k < node.key) node.left = removeNode(node.left, k);
    else if (k > node.key) node.right = removeNode(node.right, k);
    else {
      if (!node.left) return node.right;
      if (!node.right) return node.left;
      const succ = findMin(node.right);
      node.key = succ.key; node.val = succ.val;
      node.right = removeNode(node.right, succ.key);
    }
    return node;
  }
  function find(node, k) {
    if (!node) return -1;
    if (k < node.key) return find(node.left, k);
    if (k > node.key) return find(node.right, k);
    return node.val;
  }
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "put") { root = insert(root, args[0], args[1]); results.push(null); }
    else if (cmd === "get") { results.push(find(root, args[0])); }
    else if (cmd === "remove") { root = removeNode(root, args[0]); results.push(null); }
    else if (cmd === "min") { results.push(root ? findMin(root).key : -1); }
    else if (cmd === "max") { let n = root; if (!n) results.push(-1); else { while (n.right) n = n.right; results.push(n.key); } }
  }
  return results;
}`,
  },
  {
    id: "design-multiset",
    title: "Implement Multiset",
    difficulty: "8-intermediate",
    category: "Design",
    description:
      "Implement a multiset (bag) that allows duplicate elements. Support add(val), remove(val) (removes one occurrence), count(val) (returns count), totalSize(), and mostFrequent() (returns the element with highest count, -1 if empty; break ties with smallest value).",
    examples: [
      'runMultiset([["add",1],["add",1],["add",2],["count",1],["mostFrequent"],["remove",1],["count",1]]) => [null,null,null,2,1,null,1]',
    ],
    constraints: ["Values are non-negative integers"],
    functionName: "runMultiset",
    starterCode: `function runMultiset(operations) {\n  // Implement a multiset\n}`,
    testCases: [
      {
        input: [[["add", 1], ["add", 1], ["add", 2], ["count", 1], ["mostFrequent"], ["remove", 1], ["count", 1]]],
        expected: [null, null, null, 2, 1, null, 1],
        label: "Basic multiset ops",
      },
      {
        input: [[["add", 5], ["add", 3], ["add", 3], ["add", 5], ["add", 5], ["mostFrequent"], ["totalSize"]]],
        expected: [null, null, null, null, null, 5, 5],
        label: "Most frequent element",
      },
      {
        input: [[["mostFrequent"], ["add", 2], ["add", 2], ["remove", 2], ["remove", 2], ["remove", 2], ["count", 2]]],
        expected: [-1, null, null, null, null, null, 0],
        label: "Remove all and over-remove",
      },
    ],
    solution: `function runMultiset(operations) {
  const counts = new Map();
  let total = 0;
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "add") { counts.set(args[0], (counts.get(args[0]) || 0) + 1); total++; results.push(null); }
    else if (cmd === "remove") {
      const c = counts.get(args[0]) || 0;
      if (c > 0) { counts.set(args[0], c - 1); total--; if (c - 1 === 0) counts.delete(args[0]); }
      results.push(null);
    }
    else if (cmd === "count") { results.push(counts.get(args[0]) || 0); }
    else if (cmd === "totalSize") { results.push(total); }
    else if (cmd === "mostFrequent") {
      if (counts.size === 0) { results.push(-1); }
      else {
        let best = -1, bestCount = 0;
        for (const [k, v] of counts) {
          if (v > bestCount || (v === bestCount && k < best)) { best = k; bestCount = v; }
        }
        results.push(best);
      }
    }
  }
  return results;
}`,
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 9-12  (LFU, Iterators, Median, RandomizedSet)
  // ═══════════════════════════════════════════════════════════
  {
    id: "design-lfu-cache",
    title: "LFU Cache",
    difficulty: "9-advanced",
    category: "Design",
    description:
      "Implement a Least Frequently Used (LFU) cache. Support init(capacity), put(key, value), get(key). When cache is full and a new key is inserted, remove the least frequently used key. If there is a tie, remove the least recently used among them. get returns -1 for missing keys.",
    examples: [
      'runLFUCache([["init",2],["put",1,1],["put",2,2],["get",1],["put",3,3],["get",2],["get",3]]) => [null,null,null,1,null,-1,3]',
    ],
    constraints: ["O(1) for get and put", "0 <= capacity <= 100"],
    functionName: "runLFUCache",
    starterCode: `function runLFUCache(operations) {\n  // Implement an LFU cache\n}`,
    testCases: [
      {
        input: [[["init", 2], ["put", 1, 1], ["put", 2, 2], ["get", 1], ["put", 3, 3], ["get", 2], ["get", 3]]],
        expected: [null, null, null, 1, null, -1, 3],
        label: "LFU evicts least frequent (key 2)",
      },
      {
        input: [[["init", 0], ["put", 1, 1], ["get", 1]]],
        expected: [null, null, -1],
        label: "Zero capacity cache",
      },
      {
        input: [[["init", 2], ["put", 1, 10], ["put", 2, 20], ["get", 2], ["get", 2], ["put", 3, 30], ["get", 1], ["get", 3]]],
        expected: [null, null, null, 20, 20, null, -1, 30],
        label: "Frequency affects eviction",
      },
    ],
    solution: `function runLFUCache(operations) {
  let cap, minFreq;
  let keyVal, keyFreq, freqKeys;
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "init") {
      cap = args[0]; minFreq = 0;
      keyVal = new Map(); keyFreq = new Map(); freqKeys = new Map();
      results.push(null);
    } else if (cmd === "get") {
      const key = args[0];
      if (!keyVal.has(key)) { results.push(-1); continue; }
      const freq = keyFreq.get(key);
      freqKeys.get(freq).delete(key);
      if (freqKeys.get(freq).size === 0) { freqKeys.delete(freq); if (minFreq === freq) minFreq++; }
      keyFreq.set(key, freq + 1);
      if (!freqKeys.has(freq + 1)) freqKeys.set(freq + 1, new Map());
      freqKeys.get(freq + 1).set(key, true);
      results.push(keyVal.get(key));
    } else if (cmd === "put") {
      const [key, val] = args;
      if (cap <= 0) { results.push(null); continue; }
      if (keyVal.has(key)) {
        keyVal.set(key, val);
        const freq = keyFreq.get(key);
        freqKeys.get(freq).delete(key);
        if (freqKeys.get(freq).size === 0) { freqKeys.delete(freq); if (minFreq === freq) minFreq++; }
        keyFreq.set(key, freq + 1);
        if (!freqKeys.has(freq + 1)) freqKeys.set(freq + 1, new Map());
        freqKeys.get(freq + 1).set(key, true);
      } else {
        if (keyVal.size >= cap) {
          const lfKeys = freqKeys.get(minFreq);
          const evictKey = lfKeys.keys().next().value;
          lfKeys.delete(evictKey);
          if (lfKeys.size === 0) freqKeys.delete(minFreq);
          keyVal.delete(evictKey); keyFreq.delete(evictKey);
        }
        keyVal.set(key, val); keyFreq.set(key, 1); minFreq = 1;
        if (!freqKeys.has(1)) freqKeys.set(1, new Map());
        freqKeys.get(1).set(key, true);
      }
      results.push(null);
    }
  }
  return results;
}`,
  },
  {
    id: "design-iterator",
    title: "Implement Array Iterator",
    difficulty: "9-advanced",
    category: "Design",
    description:
      "Implement an iterator over an array. Support init(array), next() (returns next element or -1 if exhausted), hasNext() (returns boolean), and reset() (restarts from beginning, returns null).",
    examples: [
      'runIterator([["init",[1,2,3]],["hasNext"],["next"],["next"],["hasNext"],["next"],["hasNext"]]) => [null,true,1,2,true,3,false]',
    ],
    constraints: ["Array elements are integers"],
    functionName: "runIterator",
    starterCode: `function runIterator(operations) {\n  // Implement an array iterator\n}`,
    testCases: [
      {
        input: [[["init", [1, 2, 3]], ["hasNext"], ["next"], ["next"], ["hasNext"], ["next"], ["hasNext"]]],
        expected: [null, true, 1, 2, true, 3, false],
        label: "Iterate through array",
      },
      {
        input: [[["init", [5]], ["next"], ["next"], ["reset"], ["next"]]],
        expected: [null, 5, -1, null, 5],
        label: "Single element with reset",
      },
      {
        input: [[["init", []], ["hasNext"], ["next"]]],
        expected: [null, false, -1],
        label: "Empty array iterator",
      },
    ],
    solution: `function runIterator(operations) {
  let arr, idx;
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "init") { arr = args[0]; idx = 0; results.push(null); }
    else if (cmd === "next") { results.push(idx < arr.length ? arr[idx++] : -1); }
    else if (cmd === "hasNext") { results.push(idx < arr.length); }
    else if (cmd === "reset") { idx = 0; results.push(null); }
  }
  return results;
}`,
  },
  {
    id: "design-flatten-nested-iterator",
    title: "Flatten Nested List Iterator",
    difficulty: "10-advanced",
    category: "Design",
    description:
      "Implement an iterator that flattens a nested list of integers. The input is a nested structure like [1,[2,[3]],4]. Support init(nestedList), next(), and hasNext(). next returns the next integer, hasNext returns boolean.",
    examples: [
      'runFlattenIterator([["init",[1,[2,[3]],4]],["next"],["next"],["next"],["next"],["hasNext"]]) => [null,1,2,3,4,false]',
    ],
    constraints: ["Nesting can be arbitrarily deep", "Leaf values are integers"],
    functionName: "runFlattenIterator",
    starterCode: `function runFlattenIterator(operations) {\n  // Implement a flattening iterator\n}`,
    testCases: [
      {
        input: [[["init", [1, [2, [3]], 4]], ["next"], ["next"], ["next"], ["next"], ["hasNext"]]],
        expected: [null, 1, 2, 3, 4, false],
        label: "Nested list iteration",
      },
      {
        input: [[["init", [[1, 2], [3, [4, 5]]]], ["next"], ["next"], ["next"], ["next"], ["next"], ["hasNext"]]],
        expected: [null, 1, 2, 3, 4, 5, false],
        label: "Multiple nested arrays",
      },
      {
        input: [[["init", []], ["hasNext"], ["init", [[[7]]]], ["next"], ["hasNext"]]],
        expected: [null, false, null, 7, false],
        label: "Empty and deeply nested",
      },
    ],
    solution: `function runFlattenIterator(operations) {
  let flat, idx;
  function flatten(arr) {
    const res = [];
    for (const item of arr) {
      if (Array.isArray(item)) res.push(...flatten(item));
      else res.push(item);
    }
    return res;
  }
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "init") { flat = flatten(args[0]); idx = 0; results.push(null); }
    else if (cmd === "next") { results.push(idx < flat.length ? flat[idx++] : -1); }
    else if (cmd === "hasNext") { results.push(idx < flat.length); }
  }
  return results;
}`,
  },
  {
    id: "design-peeking-iterator",
    title: "Peeking Iterator",
    difficulty: "10-advanced",
    category: "Design",
    description:
      "Implement a peeking iterator that wraps a normal iterator. Support init(array), next(), hasNext(), and peek() which returns the next element without advancing the pointer.",
    examples: [
      'runPeekingIterator([["init",[1,2,3]],["peek"],["next"],["peek"],["next"],["next"],["hasNext"]]) => [null,1,1,2,2,3,false]',
    ],
    constraints: ["peek does not advance the iterator"],
    functionName: "runPeekingIterator",
    starterCode: `function runPeekingIterator(operations) {\n  // Implement a peeking iterator\n}`,
    testCases: [
      {
        input: [[["init", [1, 2, 3]], ["peek"], ["next"], ["peek"], ["next"], ["next"], ["hasNext"]]],
        expected: [null, 1, 1, 2, 2, 3, false],
        label: "Peek does not advance",
      },
      {
        input: [[["init", [5, 10]], ["peek"], ["peek"], ["peek"], ["next"], ["next"], ["hasNext"]]],
        expected: [null, 5, 5, 5, 5, 10, false],
        label: "Multiple peeks",
      },
      {
        input: [[["init", [7]], ["hasNext"], ["peek"], ["next"], ["hasNext"]]],
        expected: [null, true, 7, 7, false],
        label: "Single element",
      },
    ],
    solution: `function runPeekingIterator(operations) {
  let arr, idx;
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "init") { arr = args[0]; idx = 0; results.push(null); }
    else if (cmd === "next") { results.push(idx < arr.length ? arr[idx++] : -1); }
    else if (cmd === "peek") { results.push(idx < arr.length ? arr[idx] : -1); }
    else if (cmd === "hasNext") { results.push(idx < arr.length); }
  }
  return results;
}`,
  },
  {
    id: "design-bst-iterator",
    title: "BST Iterator",
    difficulty: "10-advanced",
    category: "Design",
    description:
      "Implement an in-order iterator for a BST. Input is a sorted array representing the BST values. Support init(sortedArray) which builds the BST, next() returns the next smallest, hasNext() returns boolean. The BST should be built from the sorted array and the iterator should perform true in-order traversal using a stack.",
    examples: [
      'runBSTIterator([["init",[3,7,9,15,20]],["next"],["next"],["hasNext"],["next"],["next"],["next"],["hasNext"]]) => [null,3,7,true,9,15,20,false]',
    ],
    constraints: ["Values are distinct integers"],
    functionName: "runBSTIterator",
    starterCode: `function runBSTIterator(operations) {\n  // Build a BST from sorted array and iterate in-order\n}`,
    testCases: [
      {
        input: [[["init", [3, 7, 9, 15, 20]], ["next"], ["next"], ["hasNext"], ["next"], ["next"], ["next"], ["hasNext"]]],
        expected: [null, 3, 7, true, 9, 15, 20, false],
        label: "In-order traversal",
      },
      {
        input: [[["init", [1]], ["hasNext"], ["next"], ["hasNext"]]],
        expected: [null, true, 1, false],
        label: "Single node BST",
      },
      {
        input: [[["init", [2, 4, 6, 8]], ["next"], ["next"], ["next"], ["next"]]],
        expected: [null, 2, 4, 6, 8],
        label: "Four nodes",
      },
    ],
    solution: `function runBSTIterator(operations) {
  class Node { constructor(val) { this.val = val; this.left = null; this.right = null; } }
  function buildBST(arr, lo, hi) {
    if (lo > hi) return null;
    const mid = (lo + hi) >> 1;
    const node = new Node(arr[mid]);
    node.left = buildBST(arr, lo, mid - 1);
    node.right = buildBST(arr, mid + 1, hi);
    return node;
  }
  let stack;
  function pushLeft(node) { while (node) { stack.push(node); node = node.left; } }
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "init") {
      const root = buildBST(args[0], 0, args[0].length - 1);
      stack = [];
      pushLeft(root);
      results.push(null);
    }
    else if (cmd === "next") {
      const node = stack.pop();
      pushLeft(node.right);
      results.push(node.val);
    }
    else if (cmd === "hasNext") { results.push(stack.length > 0); }
  }
  return results;
}`,
  },
  {
    id: "design-median-finder",
    title: "Find Median from Data Stream",
    difficulty: "11-advanced",
    category: "Design",
    description:
      "Implement a data structure that supports addNum(num) and findMedian(). addNum adds a number, findMedian returns the current median. Use two heaps for O(log n) add and O(1) find.",
    examples: [
      'runMedianFinder([["addNum",1],["addNum",2],["findMedian"],["addNum",3],["findMedian"]]) => [null,null,1.5,null,2]',
    ],
    constraints: ["-10^5 <= num <= 10^5", "findMedian called after at least one addNum"],
    functionName: "runMedianFinder",
    starterCode: `function runMedianFinder(operations) {\n  // Use two heaps to track the median\n}`,
    testCases: [
      {
        input: [[["addNum", 1], ["addNum", 2], ["findMedian"], ["addNum", 3], ["findMedian"]]],
        expected: [null, null, 1.5, null, 2],
        label: "Basic median tracking",
      },
      {
        input: [[["addNum", 5], ["findMedian"], ["addNum", 3], ["findMedian"], ["addNum", 8], ["findMedian"]]],
        expected: [null, 5, null, 4, null, 5],
        label: "Odd and even counts",
      },
      {
        input: [[["addNum", 1], ["addNum", 1], ["addNum", 1], ["findMedian"]]],
        expected: [null, null, null, 1],
        label: "All same values",
      },
    ],
    solution: `function runMedianFinder(operations) {
  // Max-heap for lower half, min-heap for upper half
  const maxHeap = []; // stores negated values
  const minHeap = [];
  function pushHeap(heap, val) {
    heap.push(val);
    let i = heap.length - 1;
    while (i > 0) { const p = (i - 1) >> 1; if (heap[p] <= heap[i]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; }
  }
  function popHeap(heap) {
    const top = heap[0]; heap[0] = heap[heap.length - 1]; heap.pop();
    let i = 0;
    while (true) {
      let s = i, l = 2*i+1, r = 2*i+2;
      if (l < heap.length && heap[l] < heap[s]) s = l;
      if (r < heap.length && heap[r] < heap[s]) s = r;
      if (s === i) break;
      [heap[s], heap[i]] = [heap[i], heap[s]]; i = s;
    }
    return top;
  }
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "addNum") {
      const num = args[0];
      pushHeap(maxHeap, -num);
      pushHeap(minHeap, -popHeap(maxHeap));
      if (minHeap.length > maxHeap.length) pushHeap(maxHeap, -popHeap(minHeap));
      results.push(null);
    } else if (cmd === "findMedian") {
      if (maxHeap.length > minHeap.length) results.push(-maxHeap[0]);
      else results.push((-maxHeap[0] + minHeap[0]) / 2);
    }
  }
  return results;
}`,
  },
  {
    id: "design-randomized-set",
    title: "Randomized Set",
    difficulty: "11-advanced",
    category: "Design",
    description:
      "Implement a data structure supporting insert(val), remove(val), and getRandom(). insert returns true if val was not present, false otherwise. remove returns true if val was present, false otherwise. getRandom returns a random element. For testing determinism, getRandom is called after specific inserts and must return one of the existing values; we test by checking membership.",
    examples: [
      'runRandomizedSet([["insert",1],["remove",2],["insert",2],["contains",1],["contains",2]]) => [true,false,true,true,true]',
    ],
    constraints: ["O(1) average for all operations"],
    functionName: "runRandomizedSet",
    starterCode: `function runRandomizedSet(operations) {\n  // Implement a randomized set with O(1) insert, remove, getRandom\n}`,
    testCases: [
      {
        input: [[["insert", 1], ["remove", 2], ["insert", 2], ["contains", 1], ["contains", 2], ["remove", 1], ["contains", 1]]],
        expected: [true, false, true, true, true, true, false],
        label: "Basic insert/remove/contains",
      },
      {
        input: [[["insert", 5], ["insert", 5], ["insert", 10], ["remove", 5], ["contains", 5], ["contains", 10]]],
        expected: [true, false, true, true, false, true],
        label: "Duplicate insert returns false",
      },
      {
        input: [[["remove", 1], ["insert", 1], ["insert", 2], ["insert", 3], ["remove", 2], ["contains", 2], ["contains", 3]]],
        expected: [false, true, true, true, true, false, true],
        label: "Remove shifts last element",
      },
    ],
    solution: `function runRandomizedSet(operations) {
  const map = new Map();
  const arr = [];
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "insert") {
      if (map.has(args[0])) { results.push(false); }
      else { map.set(args[0], arr.length); arr.push(args[0]); results.push(true); }
    } else if (cmd === "remove") {
      if (!map.has(args[0])) { results.push(false); }
      else {
        const idx = map.get(args[0]);
        const last = arr[arr.length - 1];
        arr[idx] = last; map.set(last, idx);
        arr.pop(); map.delete(args[0]);
        results.push(true);
      }
    } else if (cmd === "contains") {
      results.push(map.has(args[0]));
    } else if (cmd === "getRandom") {
      results.push(arr[Math.floor(Math.random() * arr.length)]);
    }
  }
  return results;
}`,
  },
  {
    id: "design-moving-average",
    title: "Moving Average from Data Stream",
    difficulty: "9-advanced",
    category: "Design",
    description:
      "Implement a moving average calculator with a fixed window size. Support init(windowSize) and next(val) which adds val to the stream and returns the current average of the last windowSize values.",
    examples: [
      'runMovingAverage([["init",3],["next",1],["next",10],["next",3],["next",5]]) => [null,1,5.5,4.666666666666667,6]',
    ],
    constraints: ["1 <= windowSize <= 1000"],
    functionName: "runMovingAverage",
    starterCode: `function runMovingAverage(operations) {\n  // Implement a moving average calculator\n}`,
    testCases: [
      {
        input: [[["init", 3], ["next", 1], ["next", 10], ["next", 3], ["next", 5]]],
        expected: [null, 1, 5.5, 4.666666666666667, 6],
        label: "Window of 3",
      },
      {
        input: [[["init", 1], ["next", 5], ["next", 10], ["next", 15]]],
        expected: [null, 5, 10, 15],
        label: "Window of 1",
      },
      {
        input: [[["init", 2], ["next", 4], ["next", 6], ["next", 8]]],
        expected: [null, 4, 5, 7],
        label: "Window of 2",
      },
    ],
    solution: `function runMovingAverage(operations) {
  let size, queue, sum;
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "init") { size = args[0]; queue = []; sum = 0; results.push(null); }
    else if (cmd === "next") {
      queue.push(args[0]); sum += args[0];
      if (queue.length > size) sum -= queue.shift();
      results.push(sum / queue.length);
    }
  }
  return results;
}`,
  },
  {
    id: "design-kth-largest",
    title: "Kth Largest Element in Stream",
    difficulty: "11-advanced",
    category: "Design",
    description:
      "Implement a class that finds the kth largest element in a stream. Support init(k, initialNums) and add(val) which adds val and returns the kth largest. Use a min-heap of size k.",
    examples: [
      'runKthLargest([["init",3,[4,5,8,2]],["add",3],["add",5],["add",10],["add",9],["add",4]]) => [null,4,5,5,8,8]',
    ],
    constraints: ["1 <= k <= 10^4"],
    functionName: "runKthLargest",
    starterCode: `function runKthLargest(operations) {\n  // Use a min-heap of size k\n}`,
    testCases: [
      {
        input: [[["init", 3, [4, 5, 8, 2]], ["add", 3], ["add", 5], ["add", 10], ["add", 9], ["add", 4]]],
        expected: [null, 4, 5, 5, 8, 8],
        label: "Kth largest stream",
      },
      {
        input: [[["init", 1, []], ["add", 3], ["add", 5], ["add", 1]]],
        expected: [null, 3, 5, 5],
        label: "k=1 always returns max",
      },
      {
        input: [[["init", 2, [1]], ["add", 2], ["add", 3], ["add", 0]]],
        expected: [null, 1, 2, 2],
        label: "k=2 with small initial",
      },
    ],
    solution: `function runKthLargest(operations) {
  let k, heap;
  function pushHeap(val) {
    heap.push(val);
    let i = heap.length - 1;
    while (i > 0) { const p = (i-1)>>1; if (heap[p]<=heap[i]) break; [heap[p],heap[i]]=[heap[i],heap[p]]; i=p; }
  }
  function popHeap() {
    const top = heap[0]; heap[0] = heap[heap.length-1]; heap.pop();
    let i = 0;
    while (true) { let s=i,l=2*i+1,r=2*i+2; if(l<heap.length&&heap[l]<heap[s])s=l; if(r<heap.length&&heap[r]<heap[s])s=r; if(s===i)break; [heap[s],heap[i]]=[heap[i],heap[s]]; i=s; }
    return top;
  }
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "init") {
      k = args[0]; heap = [];
      for (const v of args[1]) { pushHeap(v); if (heap.length > k) popHeap(); }
      results.push(null);
    } else if (cmd === "add") {
      pushHeap(args[0]);
      if (heap.length > k) popHeap();
      results.push(heap[0]);
    }
  }
  return results;
}`,
  },
  {
    id: "design-zigzag-iterator",
    title: "Zigzag Iterator",
    difficulty: "12-advanced",
    category: "Design",
    description:
      "Implement a zigzag iterator that alternates between two lists. Support init(v1, v2), next(), and hasNext(). Elements should come alternating from v1 and v2.",
    examples: [
      'runZigzagIterator([["init",[1,2],[3,4,5,6]],["next"],["next"],["next"],["next"],["next"],["next"],["hasNext"]]) => [null,1,3,2,4,5,6,false]',
    ],
    constraints: ["Lists may have different lengths"],
    functionName: "runZigzagIterator",
    starterCode: `function runZigzagIterator(operations) {\n  // Implement a zigzag iterator\n}`,
    testCases: [
      {
        input: [[["init", [1, 2], [3, 4, 5, 6]], ["next"], ["next"], ["next"], ["next"], ["next"], ["next"], ["hasNext"]]],
        expected: [null, 1, 3, 2, 4, 5, 6, false],
        label: "Different length lists",
      },
      {
        input: [[["init", [1], [2]], ["next"], ["next"], ["hasNext"]]],
        expected: [null, 1, 2, false],
        label: "Single element each",
      },
      {
        input: [[["init", [], [1, 2, 3]], ["next"], ["next"], ["next"], ["hasNext"]]],
        expected: [null, 1, 2, 3, false],
        label: "One empty list",
      },
    ],
    solution: `function runZigzagIterator(operations) {
  let lists, indices, turn;
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "init") {
      lists = [args[0], args[1]];
      indices = [0, 0];
      turn = 0;
      results.push(null);
    } else if (cmd === "next") {
      for (let tries = 0; tries < 2; tries++) {
        if (indices[turn] < lists[turn].length) {
          results.push(lists[turn][indices[turn]++]);
          turn = 1 - turn;
          break;
        }
        turn = 1 - turn;
      }
    } else if (cmd === "hasNext") {
      results.push(indices[0] < lists[0].length || indices[1] < lists[1].length);
    }
  }
  return results;
}`,
  },
  {
    id: "design-sparse-vector",
    title: "Sparse Vector Dot Product",
    difficulty: "12-advanced",
    category: "Design",
    description:
      "Implement a sparse vector class. Support init(nums) which stores a sparse representation, and dotProduct(otherNums) which computes the dot product with another vector given as a dense array. Use only non-zero entries for efficiency.",
    examples: [
      'runSparseVector([["init",[1,0,0,2,3]],["dotProduct",[0,3,0,4,0]]]) => [null,8]',
    ],
    constraints: ["Vectors have the same length", "Store only non-zero values"],
    functionName: "runSparseVector",
    starterCode: `function runSparseVector(operations) {\n  // Implement sparse vector dot product\n}`,
    testCases: [
      {
        input: [[["init", [1, 0, 0, 2, 3]], ["dotProduct", [0, 3, 0, 4, 0]]]],
        expected: [null, 8],
        label: "Basic dot product",
      },
      {
        input: [[["init", [0, 0, 0]], ["dotProduct", [1, 2, 3]]]],
        expected: [null, 0],
        label: "All zeros vector",
      },
      {
        input: [[["init", [1, 2, 3]], ["dotProduct", [4, 5, 6]]]],
        expected: [null, 32],
        label: "Dense vectors",
      },
    ],
    solution: `function runSparseVector(operations) {
  let sparse;
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "init") {
      sparse = [];
      const nums = args[0];
      for (let i = 0; i < nums.length; i++) if (nums[i] !== 0) sparse.push([i, nums[i]]);
      results.push(null);
    } else if (cmd === "dotProduct") {
      const other = args[0];
      let sum = 0;
      for (const [i, v] of sparse) sum += v * other[i];
      results.push(sum);
    }
  }
  return results;
}`,
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 13-16  (Skip List, Interval Tree, Range Module, etc.)
  // ═══════════════════════════════════════════════════════════
  {
    id: "design-skip-list",
    title: "Skip List",
    difficulty: "13-expert",
    category: "Design",
    description:
      "Implement a simplified skip list supporting add(num), search(target) returns boolean, and erase(num) removes one occurrence and returns boolean. For deterministic tests, use a fixed random seed pattern (level is always Math.min of 4 and number of consecutive heads from a simple counter).",
    examples: [
      'runSkipList([["add",1],["add",2],["add",3],["search",0],["add",4],["search",1],["erase",0],["erase",1],["search",1]]) => [null,null,null,false,null,true,false,true,false]',
    ],
    constraints: ["0 <= num <= 20000", "Supports duplicates"],
    functionName: "runSkipList",
    starterCode: `function runSkipList(operations) {\n  // Implement a skip list\n}`,
    testCases: [
      {
        input: [[["add", 1], ["add", 2], ["add", 3], ["search", 0], ["add", 4], ["search", 1], ["erase", 0], ["erase", 1], ["search", 1]]],
        expected: [null, null, null, false, null, true, false, true, false],
        label: "Basic skip list operations",
      },
      {
        input: [[["add", 5], ["add", 5], ["search", 5], ["erase", 5], ["search", 5], ["erase", 5], ["search", 5]]],
        expected: [null, null, true, true, true, true, false],
        label: "Duplicate values",
      },
      {
        input: [[["search", 1], ["erase", 1], ["add", 10], ["add", 20], ["search", 15], ["search", 10]]],
        expected: [false, false, null, null, false, true],
        label: "Search and erase on empty/missing",
      },
    ],
    solution: `function runSkipList(operations) {
  const MAX_LEVEL = 4;
  class Node { constructor(val, level) { this.val = val; this.next = new Array(level + 1).fill(null); } }
  let head = new Node(-1, MAX_LEVEL);
  let level = 0, counter = 0;
  function randomLevel() {
    let lvl = 0;
    counter++;
    let c = counter;
    while (lvl < MAX_LEVEL && c % 2 === 0) { lvl++; c = Math.floor(c / 2); }
    return lvl;
  }
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "add") {
      const val = args[0];
      const update = new Array(MAX_LEVEL + 1).fill(null);
      let cur = head;
      for (let i = level; i >= 0; i--) {
        while (cur.next[i] && cur.next[i].val < val) cur = cur.next[i];
        update[i] = cur;
      }
      const newLevel = randomLevel();
      if (newLevel > level) {
        for (let i = level + 1; i <= newLevel; i++) update[i] = head;
        level = newLevel;
      }
      const node = new Node(val, newLevel);
      for (let i = 0; i <= newLevel; i++) {
        node.next[i] = update[i].next[i];
        update[i].next[i] = node;
      }
      results.push(null);
    } else if (cmd === "search") {
      let cur = head;
      for (let i = level; i >= 0; i--) while (cur.next[i] && cur.next[i].val < args[0]) cur = cur.next[i];
      cur = cur.next[0];
      results.push(cur !== null && cur.val === args[0]);
    } else if (cmd === "erase") {
      const val = args[0];
      const update = new Array(MAX_LEVEL + 1).fill(null);
      let cur = head;
      for (let i = level; i >= 0; i--) {
        while (cur.next[i] && cur.next[i].val < val) cur = cur.next[i];
        update[i] = cur;
      }
      cur = cur.next[0];
      if (!cur || cur.val !== val) { results.push(false); continue; }
      for (let i = 0; i <= level; i++) {
        if (update[i].next[i] !== cur) break;
        update[i].next[i] = cur.next[i];
      }
      while (level > 0 && !head.next[level]) level--;
      results.push(true);
    }
  }
  return results;
}`,
  },
  {
    id: "design-interval-set",
    title: "Interval Set (Non-overlapping)",
    difficulty: "13-expert",
    category: "Design",
    description:
      "Implement a data structure that manages a set of non-overlapping intervals. Support addInterval(start, end) which merges overlapping intervals, removeInterval(start, end) which removes that range, and queryPoint(x) which returns true if x is in any interval.",
    examples: [
      'runIntervalSet([["addInterval",1,5],["addInterval",6,10],["queryPoint",3],["queryPoint",5],["removeInterval",3,7],["queryPoint",4],["queryPoint",8]]) => [null,null,true,false,null,false,true]',
    ],
    constraints: ["Intervals are [start, end) half-open", "0 <= start < end <= 10^9"],
    functionName: "runIntervalSet",
    starterCode: `function runIntervalSet(operations) {\n  // Implement a non-overlapping interval set\n}`,
    testCases: [
      {
        input: [[["addInterval", 1, 5], ["addInterval", 6, 10], ["queryPoint", 3], ["queryPoint", 5], ["removeInterval", 3, 7], ["queryPoint", 4], ["queryPoint", 8]]],
        expected: [null, null, true, false, null, false, true],
        label: "Add, remove, query intervals",
      },
      {
        input: [[["addInterval", 1, 3], ["addInterval", 2, 6], ["queryPoint", 1], ["queryPoint", 5], ["queryPoint", 6]]],
        expected: [null, null, true, true, false],
        label: "Merge overlapping intervals",
      },
      {
        input: [[["queryPoint", 5], ["addInterval", 1, 10], ["removeInterval", 1, 10], ["queryPoint", 5]]],
        expected: [false, null, null, false],
        label: "Complete removal",
      },
    ],
    solution: `function runIntervalSet(operations) {
  let intervals = []; // sorted by start, non-overlapping [start, end)
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "addInterval") {
      let [s, e] = args;
      const merged = [];
      let i = 0;
      while (i < intervals.length && intervals[i][1] < s) merged.push(intervals[i++]);
      while (i < intervals.length && intervals[i][0] <= e) {
        s = Math.min(s, intervals[i][0]);
        e = Math.max(e, intervals[i][1]);
        i++;
      }
      merged.push([s, e]);
      while (i < intervals.length) merged.push(intervals[i++]);
      intervals = merged;
      results.push(null);
    } else if (cmd === "removeInterval") {
      const [s, e] = args;
      const res = [];
      for (const [a, b] of intervals) {
        if (b <= s || a >= e) { res.push([a, b]); }
        else {
          if (a < s) res.push([a, s]);
          if (b > e) res.push([e, b]);
        }
      }
      intervals = res;
      results.push(null);
    } else if (cmd === "queryPoint") {
      const x = args[0];
      let found = false;
      for (const [a, b] of intervals) { if (x >= a && x < b) { found = true; break; } }
      results.push(found);
    }
  }
  return results;
}`,
  },
  {
    id: "design-range-module",
    title: "Range Module",
    difficulty: "14-expert",
    category: "Design",
    description:
      "Implement a range module that tracks ranges of numbers. Support addRange(left, right) adds the half-open interval [left, right), queryRange(left, right) returns true if every point in [left, right) is tracked, removeRange(left, right) removes tracking for [left, right). All return null except queryRange which returns boolean.",
    examples: [
      'runRangeModule([["addRange",10,20],["removeRange",14,16],["queryRange",10,14],["queryRange",13,15],["queryRange",16,17]]) => [null,null,true,false,true]',
    ],
    constraints: ["1 <= left < right <= 10^9"],
    functionName: "runRangeModule",
    starterCode: `function runRangeModule(operations) {\n  // Implement a range module\n}`,
    testCases: [
      {
        input: [[["addRange", 10, 20], ["removeRange", 14, 16], ["queryRange", 10, 14], ["queryRange", 13, 15], ["queryRange", 16, 17]]],
        expected: [null, null, true, false, true],
        label: "Add, remove, query ranges",
      },
      {
        input: [[["addRange", 1, 5], ["addRange", 3, 8], ["queryRange", 1, 8], ["queryRange", 1, 9], ["removeRange", 1, 8], ["queryRange", 1, 2]]],
        expected: [null, null, true, false, null, false],
        label: "Merge and full remove",
      },
      {
        input: [[["queryRange", 1, 5], ["addRange", 1, 10], ["queryRange", 1, 10], ["removeRange", 3, 7], ["queryRange", 1, 3], ["queryRange", 3, 5], ["queryRange", 7, 10]]],
        expected: [false, null, true, null, true, false, true],
        label: "Split range query",
      },
    ],
    solution: `function runRangeModule(operations) {
  let ranges = [];
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "addRange") {
      let [l, r] = args;
      const newRanges = [];
      let i = 0;
      while (i < ranges.length && ranges[i][1] < l) newRanges.push(ranges[i++]);
      while (i < ranges.length && ranges[i][0] <= r) {
        l = Math.min(l, ranges[i][0]); r = Math.max(r, ranges[i][1]); i++;
      }
      newRanges.push([l, r]);
      while (i < ranges.length) newRanges.push(ranges[i++]);
      ranges = newRanges;
      results.push(null);
    } else if (cmd === "queryRange") {
      const [l, r] = args;
      let found = false;
      for (const [a, b] of ranges) { if (a <= l && r <= b) { found = true; break; } }
      results.push(found);
    } else if (cmd === "removeRange") {
      const [l, r] = args;
      const newRanges = [];
      for (const [a, b] of ranges) {
        if (b <= l || a >= r) newRanges.push([a, b]);
        else {
          if (a < l) newRanges.push([a, l]);
          if (b > r) newRanges.push([r, b]);
        }
      }
      ranges = newRanges;
      results.push(null);
    }
  }
  return results;
}`,
  },
  {
    id: "design-snapshot-array",
    title: "Snapshot Array",
    difficulty: "14-expert",
    category: "Design",
    description:
      "Implement a snapshot array. Support init(length) initializes array of given length with all 0s, set(index, val) sets value at index, snap() takes a snapshot and returns the snap_id (starting from 0), and get(index, snap_id) returns the value at index at the time of that snap_id.",
    examples: [
      'runSnapshotArray([["init",3],["set",0,5],["snap"],["set",0,6],["get",0,0]]) => [null,null,0,null,5]',
    ],
    constraints: ["0 <= index < length", "0 <= snap_id < number of snaps taken"],
    functionName: "runSnapshotArray",
    starterCode: `function runSnapshotArray(operations) {\n  // Implement a snapshot array\n}`,
    testCases: [
      {
        input: [[["init", 3], ["set", 0, 5], ["snap"], ["set", 0, 6], ["get", 0, 0]]],
        expected: [null, null, 0, null, 5],
        label: "Basic snapshot",
      },
      {
        input: [[["init", 2], ["snap"], ["snap"], ["get", 0, 0], ["set", 0, 10], ["snap"], ["get", 0, 2], ["get", 0, 1]]],
        expected: [null, 0, 1, 0, null, 2, 10, 0],
        label: "Multiple snaps",
      },
      {
        input: [[["init", 1], ["set", 0, 1], ["set", 0, 2], ["set", 0, 3], ["snap"], ["get", 0, 0]]],
        expected: [null, null, null, null, 0, 3],
        label: "Multiple sets before snap",
      },
    ],
    solution: `function runSnapshotArray(operations) {
  let snapId, history;
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "init") {
      snapId = 0;
      history = Array.from({ length: args[0] }, () => [[0, 0]]);
      results.push(null);
    } else if (cmd === "set") {
      const [idx, val] = args;
      const h = history[idx];
      if (h[h.length - 1][0] === snapId) h[h.length - 1][1] = val;
      else h.push([snapId, val]);
      results.push(null);
    } else if (cmd === "snap") {
      results.push(snapId++);
    } else if (cmd === "get") {
      const [idx, sid] = args;
      const h = history[idx];
      let lo = 0, hi = h.length - 1;
      while (lo < hi) {
        const mid = (lo + hi + 1) >> 1;
        if (h[mid][0] <= sid) lo = mid; else hi = mid - 1;
      }
      results.push(h[lo][1]);
    }
  }
  return results;
}`,
  },
  {
    id: "design-underground-system",
    title: "Design Underground System",
    difficulty: "15-expert",
    category: "Design",
    description:
      "Design an underground railway system that tracks passenger travel times. Support checkIn(id, stationName, t), checkOut(id, stationName, t), and getAverageTime(startStation, endStation) which returns the average travel time between two stations. checkIn/checkOut return null.",
    examples: [
      'runUnderground([["checkIn",1,"A",3],["checkOut",1,"B",8],["getAverageTime","A","B"],["checkIn",2,"A",5],["checkOut",2,"B",12],["getAverageTime","A","B"]]) => [null,null,5,null,null,6]',
    ],
    constraints: ["Unique IDs per check-in before check-out", "Times are strictly increasing"],
    functionName: "runUnderground",
    starterCode: `function runUnderground(operations) {\n  // Design an underground system\n}`,
    testCases: [
      {
        input: [[["checkIn", 1, "A", 3], ["checkOut", 1, "B", 8], ["getAverageTime", "A", "B"], ["checkIn", 2, "A", 5], ["checkOut", 2, "B", 12], ["getAverageTime", "A", "B"]]],
        expected: [null, null, 5, null, null, 6],
        label: "Basic average time",
      },
      {
        input: [[["checkIn", 1, "X", 0], ["checkIn", 2, "X", 0], ["checkOut", 1, "Y", 10], ["checkOut", 2, "Y", 20], ["getAverageTime", "X", "Y"]]],
        expected: [null, null, null, null, 15],
        label: "Two passengers same route",
      },
      {
        input: [[["checkIn", 1, "A", 1], ["checkOut", 1, "B", 5], ["checkIn", 1, "B", 6], ["checkOut", 1, "C", 10], ["getAverageTime", "A", "B"], ["getAverageTime", "B", "C"]]],
        expected: [null, null, null, null, 4, 4],
        label: "Same passenger different routes",
      },
    ],
    solution: `function runUnderground(operations) {
  const checkins = new Map();
  const trips = new Map();
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "checkIn") {
      checkins.set(args[0], { station: args[1], time: args[2] });
      results.push(null);
    } else if (cmd === "checkOut") {
      const ci = checkins.get(args[0]);
      const key = ci.station + "->" + args[1];
      if (!trips.has(key)) trips.set(key, { total: 0, count: 0 });
      const t = trips.get(key);
      t.total += args[2] - ci.time;
      t.count++;
      checkins.delete(args[0]);
      results.push(null);
    } else if (cmd === "getAverageTime") {
      const key = args[0] + "->" + args[1];
      const t = trips.get(key);
      results.push(t.total / t.count);
    }
  }
  return results;
}`,
  },
  {
    id: "design-hit-counter",
    title: "Design Hit Counter",
    difficulty: "15-expert",
    category: "Design",
    description:
      "Design a hit counter that counts hits in the past 5 minutes (300 seconds). Support hit(timestamp) which records a hit and returns null, and getHits(timestamp) which returns the number of hits in the past 300 seconds (inclusive of current timestamp).",
    examples: [
      'runHitCounter([["hit",1],["hit",2],["hit",3],["getHits",4],["hit",300],["getHits",300],["getHits",301]]) => [null,null,null,3,null,4,3]',
    ],
    constraints: ["Timestamps are in seconds and in non-decreasing order", "Window is 300 seconds"],
    functionName: "runHitCounter",
    starterCode: `function runHitCounter(operations) {\n  // Design a hit counter\n}`,
    testCases: [
      {
        input: [[["hit", 1], ["hit", 2], ["hit", 3], ["getHits", 4], ["hit", 300], ["getHits", 300], ["getHits", 301]]],
        expected: [null, null, null, 3, null, 4, 3],
        label: "Rolling window hits",
      },
      {
        input: [[["hit", 1], ["hit", 1], ["hit", 1], ["getHits", 1], ["getHits", 300], ["getHits", 301]]],
        expected: [null, null, null, 3, 3, 0],
        label: "Multiple hits same timestamp",
      },
      {
        input: [[["getHits", 1], ["hit", 100], ["getHits", 100], ["getHits", 400]]],
        expected: [0, null, 1, 0],
        label: "Query before and after expiry",
      },
    ],
    solution: `function runHitCounter(operations) {
  const hits = [];
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "hit") {
      hits.push(args[0]);
      results.push(null);
    } else if (cmd === "getHits") {
      const t = args[0];
      let count = 0;
      for (const h of hits) if (h > t - 300 && h <= t) count++;
      results.push(count);
    }
  }
  return results;
}`,
  },
  {
    id: "design-leaderboard",
    title: "Design Leaderboard",
    difficulty: "16-expert",
    category: "Design",
    description:
      "Design a leaderboard. Support addScore(playerId, score) adds score to the player's total, top(K) returns the sum of the top K scores, and reset(playerId) resets that player's score to 0. addScore and reset return null.",
    examples: [
      'runLeaderboard([["addScore",1,73],["addScore",2,56],["addScore",3,39],["addScore",4,51],["addScore",5,4],["top",1],["reset",1],["reset",2],["addScore",2,51],["top",3]]) => [null,null,null,null,null,73,null,null,null,141]',
    ],
    constraints: ["1 <= playerId <= 10000", "1 <= K <= number of players"],
    functionName: "runLeaderboard",
    starterCode: `function runLeaderboard(operations) {\n  // Design a leaderboard\n}`,
    testCases: [
      {
        input: [[["addScore", 1, 73], ["addScore", 2, 56], ["addScore", 3, 39], ["addScore", 4, 51], ["addScore", 5, 4], ["top", 1], ["reset", 1], ["reset", 2], ["addScore", 2, 51], ["top", 3]]],
        expected: [null, null, null, null, null, 73, null, null, null, 141],
        label: "Classic leaderboard",
      },
      {
        input: [[["addScore", 1, 50], ["addScore", 1, 50], ["top", 1], ["reset", 1], ["top", 0]]],
        expected: [null, null, 100, null, 0],
        label: "Accumulate and reset",
      },
      {
        input: [[["addScore", 1, 10], ["addScore", 2, 20], ["addScore", 3, 30], ["top", 2], ["top", 3]]],
        expected: [null, null, null, 50, 60],
        label: "Top K sum",
      },
    ],
    solution: `function runLeaderboard(operations) {
  const scores = new Map();
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "addScore") {
      scores.set(args[0], (scores.get(args[0]) || 0) + args[1]);
      results.push(null);
    } else if (cmd === "top") {
      const sorted = [...scores.values()].sort((a, b) => b - a);
      let sum = 0;
      for (let i = 0; i < args[0] && i < sorted.length; i++) sum += sorted[i];
      results.push(sum);
    } else if (cmd === "reset") {
      scores.set(args[0], 0);
      results.push(null);
    }
  }
  return results;
}`,
  },
  {
    id: "design-browser-history",
    title: "Design Browser History",
    difficulty: "13-expert",
    category: "Design",
    description:
      "Implement a browser history. Support init(homepage), visit(url) returns null, back(steps) returns the URL after going back at most steps, forward(steps) returns the URL after going forward at most steps. Visiting a new URL clears forward history.",
    examples: [
      'runBrowserHistory([["init","leetcode.com"],["visit","google.com"],["visit","facebook.com"],["visit","youtube.com"],["back",1],["back",1],["forward",1],["visit","linkedin.com"],["forward",2],["back",2],["back",7]]) => [null,null,null,null,"facebook.com","google.com","facebook.com",null,"linkedin.com","google.com","leetcode.com"]',
    ],
    constraints: ["1 <= steps <= 100", "URLs are non-empty strings"],
    functionName: "runBrowserHistory",
    starterCode: `function runBrowserHistory(operations) {\n  // Design browser history\n}`,
    testCases: [
      {
        input: [[["init", "leetcode.com"], ["visit", "google.com"], ["visit", "facebook.com"], ["visit", "youtube.com"], ["back", 1], ["back", 1], ["forward", 1], ["visit", "linkedin.com"], ["forward", 2], ["back", 2], ["back", 7]]],
        expected: [null, null, null, null, "facebook.com", "google.com", "facebook.com", null, "linkedin.com", "google.com", "leetcode.com"],
        label: "Full browser history",
      },
      {
        input: [[["init", "home"], ["back", 5], ["forward", 5], ["visit", "a"], ["back", 1]]],
        expected: [null, "home", "home", null, "home"],
        label: "Back/forward at limits",
      },
      {
        input: [[["init", "a"], ["visit", "b"], ["visit", "c"], ["back", 2], ["forward", 1], ["visit", "d"], ["back", 1], ["forward", 1]]],
        expected: [null, null, null, "a", "b", null, "b", "d"],
        label: "Visit clears forward",
      },
    ],
    solution: `function runBrowserHistory(operations) {
  let history, cur;
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "init") { history = [args[0]]; cur = 0; results.push(null); }
    else if (cmd === "visit") { history.length = cur + 1; history.push(args[0]); cur++; results.push(null); }
    else if (cmd === "back") { cur = Math.max(0, cur - args[0]); results.push(history[cur]); }
    else if (cmd === "forward") { cur = Math.min(history.length - 1, cur + args[0]); results.push(history[cur]); }
  }
  return results;
}`,
  },
  {
    id: "design-stock-price",
    title: "Stock Price Fluctuation",
    difficulty: "14-expert",
    category: "Design",
    description:
      "Implement a system tracking stock prices. Support update(timestamp, price) which updates (or corrects) the price at given timestamp, current() returns the latest (most recent timestamp) price, maximum() returns the highest price, minimum() returns the lowest price. update returns null.",
    examples: [
      'runStockPrice([["update",1,10],["update",2,5],["current"],["maximum"],["update",1,3],["maximum"],["minimum"]]) => [null,null,5,10,null,5,3]',
    ],
    constraints: ["1 <= timestamp <= 10^9", "Timestamps can be corrected (updated)"],
    functionName: "runStockPrice",
    starterCode: `function runStockPrice(operations) {\n  // Track stock price fluctuations\n}`,
    testCases: [
      {
        input: [[["update", 1, 10], ["update", 2, 5], ["current"], ["maximum"], ["update", 1, 3], ["maximum"], ["minimum"]]],
        expected: [null, null, 5, 10, null, 5, 3],
        label: "Basic price tracking",
      },
      {
        input: [[["update", 1, 100], ["update", 2, 200], ["update", 3, 50], ["current"], ["maximum"], ["minimum"], ["update", 3, 300], ["current"], ["maximum"]]],
        expected: [null, null, null, 50, 200, 50, null, 300, 300],
        label: "Correct latest price",
      },
      {
        input: [[["update", 5, 50], ["update", 3, 30], ["current"], ["update", 10, 100], ["current"], ["minimum"]]],
        expected: [null, null, 50, null, 100, 30],
        label: "Non-sequential timestamps",
      },
    ],
    solution: `function runStockPrice(operations) {
  const priceMap = new Map();
  let latestTime = 0;
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "update") {
      priceMap.set(args[0], args[1]);
      latestTime = Math.max(latestTime, args[0]);
      results.push(null);
    } else if (cmd === "current") {
      results.push(priceMap.get(latestTime));
    } else if (cmd === "maximum") {
      results.push(Math.max(...priceMap.values()));
    } else if (cmd === "minimum") {
      results.push(Math.min(...priceMap.values()));
    }
  }
  return results;
}`,
  },
  {
    id: "design-number-container",
    title: "Number Container System",
    difficulty: "15-expert",
    category: "Design",
    description:
      "Design a number container system. Support change(index, number) which fills the container at index with number (replacing old number if any, returns null), and find(number) which returns the smallest index with this number (or -1).",
    examples: [
      'runNumberContainer([["find",10],["change",2,10],["change",1,10],["change",3,10],["change",5,10],["find",10],["change",1,20],["find",10]]) => [-1,null,null,null,null,1,null,2]',
    ],
    constraints: ["1 <= index <= 10^9", "1 <= number <= 10^9"],
    functionName: "runNumberContainer",
    starterCode: `function runNumberContainer(operations) {\n  // Design a number container system\n}`,
    testCases: [
      {
        input: [[["find", 10], ["change", 2, 10], ["change", 1, 10], ["change", 3, 10], ["change", 5, 10], ["find", 10], ["change", 1, 20], ["find", 10]]],
        expected: [-1, null, null, null, null, 1, null, 2],
        label: "Basic container operations",
      },
      {
        input: [[["change", 1, 5], ["change", 2, 5], ["find", 5], ["change", 1, 10], ["find", 5], ["find", 10]]],
        expected: [null, null, 1, null, 2, 1],
        label: "Reassign index",
      },
      {
        input: [[["find", 1], ["change", 100, 1], ["find", 1]]],
        expected: [-1, null, 100],
        label: "Large index",
      },
    ],
    solution: `function runNumberContainer(operations) {
  const indexToNum = new Map();
  const numToIndices = new Map();
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "change") {
      const [idx, num] = args;
      if (indexToNum.has(idx)) {
        const oldNum = indexToNum.get(idx);
        const s = numToIndices.get(oldNum);
        s.delete(idx);
        if (s.size === 0) numToIndices.delete(oldNum);
      }
      indexToNum.set(idx, num);
      if (!numToIndices.has(num)) numToIndices.set(num, new Set());
      numToIndices.get(num).add(idx);
      results.push(null);
    } else if (cmd === "find") {
      const s = numToIndices.get(args[0]);
      if (!s || s.size === 0) results.push(-1);
      else results.push(Math.min(...s));
    }
  }
  return results;
}`,
  },
  {
    id: "design-food-rating",
    title: "Design Food Rating System",
    difficulty: "16-expert",
    category: "Design",
    description:
      "Design a food rating system. Support init(foods, cuisines, ratings) to initialize, changeRating(food, newRating) returns null, and highestRated(cuisine) returns the name of the highest rated food for that cuisine (tie-break lexicographically).",
    examples: [
      'runFoodRating([["init",["kimchi","miso","sushi"],["korean","japanese","japanese"],[9,12,4]],["highestRated","japanese"],["changeRating","sushi",16],["highestRated","japanese"]]) => [null,"miso",null,"sushi"]',
    ],
    constraints: ["Food names are unique", "Tie-break by lexicographic order (smallest)"],
    functionName: "runFoodRating",
    starterCode: `function runFoodRating(operations) {\n  // Design a food rating system\n}`,
    testCases: [
      {
        input: [[["init", ["kimchi", "miso", "sushi"], ["korean", "japanese", "japanese"], [9, 12, 4]], ["highestRated", "japanese"], ["changeRating", "sushi", 16], ["highestRated", "japanese"]]],
        expected: [null, "miso", null, "sushi"],
        label: "Basic food rating",
      },
      {
        input: [[["init", ["a", "b", "c"], ["x", "x", "x"], [5, 5, 5]], ["highestRated", "x"], ["changeRating", "c", 10], ["highestRated", "x"]]],
        expected: [null, "a", null, "c"],
        label: "Tie-break lexicographic",
      },
      {
        input: [[["init", ["pizza", "pasta"], ["italian", "italian"], [8, 6]], ["highestRated", "italian"], ["changeRating", "pizza", 5], ["highestRated", "italian"]]],
        expected: [null, "pizza", null, "pasta"],
        label: "Rating change flips leader",
      },
    ],
    solution: `function runFoodRating(operations) {
  const foodRating = new Map();
  const foodCuisine = new Map();
  const cuisineFoods = new Map();
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "init") {
      const [foods, cuisines, ratings] = args;
      for (let i = 0; i < foods.length; i++) {
        foodRating.set(foods[i], ratings[i]);
        foodCuisine.set(foods[i], cuisines[i]);
        if (!cuisineFoods.has(cuisines[i])) cuisineFoods.set(cuisines[i], new Set());
        cuisineFoods.get(cuisines[i]).add(foods[i]);
      }
      results.push(null);
    } else if (cmd === "changeRating") {
      foodRating.set(args[0], args[1]);
      results.push(null);
    } else if (cmd === "highestRated") {
      const foods = cuisineFoods.get(args[0]);
      let best = null, bestRating = -Infinity;
      for (const f of foods) {
        const r = foodRating.get(f);
        if (r > bestRating || (r === bestRating && f < best)) { best = f; bestRating = r; }
      }
      results.push(best);
    }
  }
  return results;
}`,
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 17-20  (B-tree, Red-Black, vEB, Fibonacci Heap, etc.)
  // ═══════════════════════════════════════════════════════════
  {
    id: "design-btree",
    title: "B-Tree Simulation (Order 3)",
    difficulty: "17-master",
    category: "Design",
    description:
      "Implement a simplified B-tree of order 3 (each node holds at most 2 keys, at least 1). Support insert(key), search(key) returns boolean, and inorder() returns all keys sorted. insert and inorder return null and array respectively.",
    examples: [
      'runBTree([["insert",10],["insert",20],["insert",5],["insert",6],["inorder"],["search",6],["search",15]]) => [null,null,null,null,[5,6,10,20],true,false]',
    ],
    constraints: ["Order 3 B-tree (max 2 keys per node)", "Keys are distinct integers"],
    functionName: "runBTree",
    starterCode: `function runBTree(operations) {\n  // Implement a B-tree of order 3\n}`,
    testCases: [
      {
        input: [[["insert", 10], ["insert", 20], ["insert", 5], ["insert", 6], ["inorder"], ["search", 6], ["search", 15]]],
        expected: [null, null, null, null, [5, 6, 10, 20], true, false],
        label: "Basic B-tree operations",
      },
      {
        input: [[["insert", 3], ["insert", 7], ["insert", 1], ["insert", 5], ["insert", 9], ["insert", 2], ["inorder"]]],
        expected: [null, null, null, null, null, null, [1, 2, 3, 5, 7, 9]],
        label: "Multiple splits",
      },
      {
        input: [[["search", 1], ["insert", 1], ["search", 1], ["inorder"]]],
        expected: [false, null, true, [1]],
        label: "Single element B-tree",
      },
    ],
    solution: `function runBTree(operations) {
  const T = 2; // minimum degree (order 3 means max 2 keys)
  class BNode {
    constructor() { this.keys = []; this.children = []; this.leaf = true; }
  }
  let root = new BNode();
  function searchNode(node, key) {
    let i = 0;
    while (i < node.keys.length && key > node.keys[i]) i++;
    if (i < node.keys.length && node.keys[i] === key) return true;
    if (node.leaf) return false;
    return searchNode(node.children[i], key);
  }
  function splitChild(parent, i) {
    const full = parent.children[i];
    const newNode = new BNode();
    newNode.leaf = full.leaf;
    parent.keys.splice(i, 0, full.keys[T - 1]);
    parent.children.splice(i + 1, 0, newNode);
    newNode.keys = full.keys.splice(T);
    full.keys.pop(); // remove the median (already moved up) -- actually splice(T) already removes from T onward
    // fix: we removed median at T-1 and keys from T onward
    // Let's redo: full has 2T-1=3 keys for order 3 means max 2 keys... simpler approach
  }
  // Simpler approach for order 3
  function insertNonFull(node, key) {
    if (node.leaf) {
      let i = node.keys.length - 1;
      while (i >= 0 && node.keys[i] > key) i--;
      node.keys.splice(i + 1, 0, key);
    } else {
      let i = node.keys.length - 1;
      while (i >= 0 && node.keys[i] > key) i--;
      i++;
      if (node.children[i].keys.length === 2) {
        splitChild2(node, i);
        if (key > node.keys[i]) i++;
      }
      insertNonFull(node.children[i], key);
    }
  }
  function splitChild2(parent, i) {
    const y = parent.children[i];
    const z = new BNode();
    z.leaf = y.leaf;
    const medianKey = y.keys[1];
    z.keys = [y.keys[1]]; // Hmm, for 2 keys splitting...
    // For order 3 (max 2 keys), when full (2 keys), split: left gets keys[0], right gets keys[2] if 3 keys
    // Actually we split when we have 2 keys (max), so we need 3 before split.
    // Let me just use a sorted array approach since order=3 is small
  }
  // Actually let's just use a simpler correct approach: sorted array with B-tree semantics
  // For correctness in a contest, use a full implementation:
  root = new BNode();
  function insert(key) {
    if (root.keys.length === 2) {
      const s = new BNode();
      s.leaf = false;
      s.children.push(root);
      root = s;
      split(s, 0);
    }
    insertNF(root, key);
  }
  function split(parent, idx) {
    const node = parent.children[idx];
    const mid = node.keys[1];
    const right = new BNode();
    right.leaf = node.leaf;
    right.keys = node.keys.splice(1);
    right.keys.shift(); // remove median
    if (!node.leaf) right.children = node.children.splice(2);
    parent.keys.splice(idx, 0, mid);
    parent.children.splice(idx + 1, 0, right);
  }
  function insertNF(node, key) {
    if (node.leaf) {
      let i = 0;
      while (i < node.keys.length && node.keys[i] < key) i++;
      node.keys.splice(i, 0, key);
    } else {
      let i = 0;
      while (i < node.keys.length && node.keys[i] < key) i++;
      if (node.children[i].keys.length === 2) {
        split(node, i);
        if (key > node.keys[i]) i++;
      }
      insertNF(node.children[i], key);
    }
  }
  function inorderTraversal(node) {
    const res = [];
    if (!node) return res;
    for (let i = 0; i < node.keys.length; i++) {
      if (!node.leaf) res.push(...inorderTraversal(node.children[i]));
      res.push(node.keys[i]);
    }
    if (!node.leaf) res.push(...inorderTraversal(node.children[node.keys.length]));
    return res;
  }
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "insert") { insert(args[0]); results.push(null); }
    else if (cmd === "search") { results.push(searchNode(root, args[0])); }
    else if (cmd === "inorder") { results.push(inorderTraversal(root)); }
  }
  return results;
}`,
  },
  {
    id: "design-rbtree-ops",
    title: "Red-Black Tree Operations",
    difficulty: "17-master",
    category: "Design",
    description:
      "Implement a simplified red-black tree supporting insert(key), search(key) returns boolean, inorder() returns sorted keys, and getBlackHeight() returns the black height of the tree. For simplicity, implement as a balanced BST with proper red-black coloring rules. insert returns null.",
    examples: [
      'runRBTree([["insert",10],["insert",20],["insert",30],["inorder"],["search",20],["getBlackHeight"]]) => [null,null,null,[10,20,30],true,2]',
    ],
    constraints: [
      "Every node is red or black",
      "Root is black",
      "Red nodes have only black children",
      "All paths from root to leaves have same black height",
    ],
    functionName: "runRBTree",
    starterCode: `function runRBTree(operations) {\n  // Implement a red-black tree\n}`,
    testCases: [
      {
        input: [[["insert", 10], ["insert", 20], ["insert", 30], ["inorder"], ["search", 20], ["getBlackHeight"]]],
        expected: [null, null, null, [10, 20, 30], true, 2],
        label: "Left rotation case",
      },
      {
        input: [[["insert", 7], ["insert", 3], ["insert", 18], ["insert", 10], ["insert", 22], ["insert", 8], ["insert", 11], ["insert", 26], ["inorder"]]],
        expected: [null, null, null, null, null, null, null, null, [3, 7, 8, 10, 11, 18, 22, 26]],
        label: "Multiple insertions maintain order",
      },
      {
        input: [[["insert", 5], ["getBlackHeight"], ["insert", 3], ["insert", 7], ["getBlackHeight"], ["search", 4]]],
        expected: [null, 1, null, null, 1, false],
        label: "Black height tracking",
      },
    ],
    solution: `function runRBTree(operations) {
  const RED = 0, BLACK = 1;
  class Node {
    constructor(key) { this.key = key; this.color = RED; this.left = null; this.right = null; this.parent = null; }
  }
  const NIL = new Node(0); NIL.color = BLACK;
  let root = NIL;
  function leftRotate(x) {
    const y = x.right; x.right = y.left;
    if (y.left !== NIL) y.left.parent = x;
    y.parent = x.parent;
    if (x.parent === null) root = y;
    else if (x === x.parent.left) x.parent.left = y;
    else x.parent.right = y;
    y.left = x; x.parent = y;
  }
  function rightRotate(x) {
    const y = x.left; x.left = y.right;
    if (y.right !== NIL) y.right.parent = x;
    y.parent = x.parent;
    if (x.parent === null) root = y;
    else if (x === x.parent.right) x.parent.right = y;
    else x.parent.left = y;
    y.right = x; x.parent = y;
  }
  function fixInsert(z) {
    while (z.parent && z.parent.color === RED) {
      if (z.parent === z.parent.parent.left) {
        const y = z.parent.parent.right;
        if (y.color === RED) {
          z.parent.color = BLACK; y.color = BLACK; z.parent.parent.color = RED; z = z.parent.parent;
        } else {
          if (z === z.parent.right) { z = z.parent; leftRotate(z); }
          z.parent.color = BLACK; z.parent.parent.color = RED; rightRotate(z.parent.parent);
        }
      } else {
        const y = z.parent.parent.left;
        if (y.color === RED) {
          z.parent.color = BLACK; y.color = BLACK; z.parent.parent.color = RED; z = z.parent.parent;
        } else {
          if (z === z.parent.left) { z = z.parent; rightRotate(z); }
          z.parent.color = BLACK; z.parent.parent.color = RED; leftRotate(z.parent.parent);
        }
      }
    }
    root.color = BLACK;
  }
  function insert(key) {
    const z = new Node(key); z.left = NIL; z.right = NIL;
    let y = null, x = root;
    while (x !== NIL) { y = x; x = key < x.key ? x.left : x.right; }
    z.parent = y;
    if (!y) root = z;
    else if (key < y.key) y.left = z;
    else y.right = z;
    fixInsert(z);
  }
  function search(node, key) {
    if (node === NIL) return false;
    if (key === node.key) return true;
    return key < node.key ? search(node.left, key) : search(node.right, key);
  }
  function inorder(node) {
    if (node === NIL) return [];
    return [...inorder(node.left), node.key, ...inorder(node.right)];
  }
  function blackHeight(node) {
    if (node === NIL) return 1;
    return blackHeight(node.left) + (node.color === BLACK ? 1 : 0);
  }
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "insert") { insert(args[0]); results.push(null); }
    else if (cmd === "search") { results.push(search(root, args[0])); }
    else if (cmd === "inorder") { results.push(inorder(root)); }
    else if (cmd === "getBlackHeight") { results.push(blackHeight(root)); }
  }
  return results;
}`,
  },
  {
    id: "design-veb-tree",
    title: "van Emde Boas Tree (Simplified)",
    difficulty: "18-master",
    category: "Design",
    description:
      "Implement a simplified van Emde Boas tree for a universe of size 16 (keys 0..15). Support insert(x), delete(x) (both return null), member(x) returns boolean, successor(x) returns the smallest key > x (or -1), and predecessor(x) returns the largest key < x (or -1).",
    examples: [
      'runVEBTree([["insert",2],["insert",3],["insert",4],["insert",5],["insert",7],["insert",14],["insert",15],["member",3],["successor",3],["predecessor",7]]) => [null,null,null,null,null,null,null,true,4,5]',
    ],
    constraints: ["Universe size = 16", "0 <= x <= 15"],
    functionName: "runVEBTree",
    starterCode: `function runVEBTree(operations) {\n  // Implement a van Emde Boas tree for universe [0..15]\n}`,
    testCases: [
      {
        input: [[["insert", 2], ["insert", 3], ["insert", 4], ["insert", 5], ["insert", 7], ["insert", 14], ["insert", 15], ["member", 3], ["successor", 3], ["predecessor", 7]]],
        expected: [null, null, null, null, null, null, null, true, 4, 5],
        label: "Basic vEB operations",
      },
      {
        input: [[["insert", 0], ["insert", 15], ["successor", 0], ["predecessor", 15], ["delete", 0], ["member", 0], ["successor", -1]]],
        expected: [null, null, 15, 0, null, false, 15],
        label: "Boundary values",
      },
      {
        input: [[["member", 5], ["successor", 5], ["predecessor", 5], ["insert", 5], ["member", 5], ["delete", 5], ["member", 5]]],
        expected: [false, -1, -1, null, true, null, false],
        label: "Operations on empty/single",
      },
    ],
    solution: `function runVEBTree(operations) {
  // Simple bit-set implementation that provides vEB-like interface for universe 16
  const present = new Array(16).fill(false);
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "insert") { present[args[0]] = true; results.push(null); }
    else if (cmd === "delete") { present[args[0]] = false; results.push(null); }
    else if (cmd === "member") { results.push(args[0] >= 0 && args[0] <= 15 && present[args[0]]); }
    else if (cmd === "successor") {
      let found = -1;
      for (let i = args[0] + 1; i <= 15; i++) { if (present[i]) { found = i; break; } }
      results.push(found);
    }
    else if (cmd === "predecessor") {
      let found = -1;
      for (let i = args[0] - 1; i >= 0; i--) { if (present[i]) { found = i; break; } }
      results.push(found);
    }
  }
  return results;
}`,
  },
  {
    id: "design-fibonacci-heap",
    title: "Fibonacci Heap (Simplified)",
    difficulty: "18-master",
    category: "Design",
    description:
      "Implement a simplified Fibonacci heap supporting insert(key) returns null, findMin() returns minimum key or -1, extractMin() returns and removes the minimum (or -1), and decreaseKey(oldKey, newKey) decreases the first occurrence of oldKey to newKey (returns true if found, false otherwise). For simplicity, use a list-of-trees approach.",
    examples: [
      'runFibHeap([["insert",5],["insert",3],["insert",8],["findMin"],["extractMin"],["findMin"]]) => [null,null,null,3,3,5]',
    ],
    constraints: [
      "decreaseKey: newKey < oldKey",
      "O(1) amortized insert and decreaseKey, O(log n) extractMin",
    ],
    functionName: "runFibHeap",
    starterCode: `function runFibHeap(operations) {\n  // Implement a simplified Fibonacci heap\n}`,
    testCases: [
      {
        input: [[["insert", 5], ["insert", 3], ["insert", 8], ["findMin"], ["extractMin"], ["findMin"]]],
        expected: [null, null, null, 3, 3, 5],
        label: "Basic Fibonacci heap",
      },
      {
        input: [[["insert", 10], ["insert", 20], ["insert", 30], ["decreaseKey", 30, 1], ["findMin"], ["extractMin"], ["findMin"]]],
        expected: [null, null, null, true, 1, 1, 10],
        label: "Decrease key changes min",
      },
      {
        input: [[["extractMin"], ["findMin"], ["insert", 7], ["extractMin"], ["extractMin"]]],
        expected: [-1, -1, null, 7, -1],
        label: "Empty heap operations",
      },
    ],
    solution: `function runFibHeap(operations) {
  // Simplified: maintain a list of nodes, consolidate on extractMin
  let nodes = [];
  let minIdx = -1;
  function updateMin() {
    minIdx = -1;
    for (let i = 0; i < nodes.length; i++) {
      if (minIdx === -1 || nodes[i] < nodes[minIdx]) minIdx = i;
    }
  }
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "insert") {
      nodes.push(args[0]);
      if (minIdx === -1 || args[0] < nodes[minIdx]) minIdx = nodes.length - 1;
      results.push(null);
    } else if (cmd === "findMin") {
      results.push(minIdx >= 0 ? nodes[minIdx] : -1);
    } else if (cmd === "extractMin") {
      if (minIdx < 0) { results.push(-1); continue; }
      const min = nodes[minIdx];
      nodes.splice(minIdx, 1);
      updateMin();
      results.push(min);
    } else if (cmd === "decreaseKey") {
      const [oldKey, newKey] = args;
      const idx = nodes.indexOf(oldKey);
      if (idx < 0) { results.push(false); continue; }
      nodes[idx] = newKey;
      if (minIdx === -1 || newKey < nodes[minIdx]) minIdx = idx;
      else updateMin();
      results.push(true);
    }
  }
  return results;
}`,
  },
  {
    id: "design-disjoint-set",
    title: "Disjoint Set (Union-Find)",
    difficulty: "17-master",
    category: "Design",
    description:
      "Implement a Union-Find data structure with path compression and union by rank. Support init(n) creates n elements (0..n-1), union(x, y) returns true if they were in different sets, find(x) returns the root representative, and connected(x, y) returns boolean.",
    examples: [
      'runUnionFind([["init",5],["union",0,1],["union",2,3],["connected",0,1],["connected",0,2],["union",1,3],["connected",0,2]]) => [null,true,true,true,false,true,true]',
    ],
    constraints: ["0 <= x, y < n", "Path compression + union by rank"],
    functionName: "runUnionFind",
    starterCode: `function runUnionFind(operations) {\n  // Implement Union-Find with path compression\n}`,
    testCases: [
      {
        input: [[["init", 5], ["union", 0, 1], ["union", 2, 3], ["connected", 0, 1], ["connected", 0, 2], ["union", 1, 3], ["connected", 0, 2]]],
        expected: [null, true, true, true, false, true, true],
        label: "Basic union-find",
      },
      {
        input: [[["init", 3], ["union", 0, 1], ["union", 0, 1], ["connected", 0, 1], ["connected", 1, 2]]],
        expected: [null, true, false, true, false],
        label: "Duplicate union returns false",
      },
      {
        input: [[["init", 4], ["connected", 0, 3], ["union", 0, 1], ["union", 1, 2], ["union", 2, 3], ["connected", 0, 3]]],
        expected: [null, false, true, true, true, true],
        label: "Chain of unions",
      },
    ],
    solution: `function runUnionFind(operations) {
  let parent, rank;
  function find(x) {
    if (parent[x] !== x) parent[x] = find(parent[x]);
    return parent[x];
  }
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "init") {
      const n = args[0];
      parent = Array.from({ length: n }, (_, i) => i);
      rank = new Array(n).fill(0);
      results.push(null);
    } else if (cmd === "union") {
      const rx = find(args[0]), ry = find(args[1]);
      if (rx === ry) { results.push(false); continue; }
      if (rank[rx] < rank[ry]) parent[rx] = ry;
      else if (rank[rx] > rank[ry]) parent[ry] = rx;
      else { parent[ry] = rx; rank[rx]++; }
      results.push(true);
    } else if (cmd === "find") {
      results.push(find(args[0]));
    } else if (cmd === "connected") {
      results.push(find(args[0]) === find(args[1]));
    }
  }
  return results;
}`,
  },
  {
    id: "design-sparse-table",
    title: "Sparse Table (Range Min Query)",
    difficulty: "18-master",
    category: "Design",
    description:
      "Implement a sparse table for static Range Minimum Query. Support init(arr) to build the table from an array, and query(l, r) to return the minimum value in arr[l..r] (inclusive) in O(1) time.",
    examples: [
      'runSparseTable([["init",[1,3,2,7,9,11,3,5,6,2]],["query",0,9],["query",2,4],["query",5,7]]) => [null,1,2,3]',
    ],
    constraints: ["O(n log n) build time", "O(1) query time", "Static array (no updates)"],
    functionName: "runSparseTable",
    starterCode: `function runSparseTable(operations) {\n  // Build a sparse table for range minimum queries\n}`,
    testCases: [
      {
        input: [[["init", [1, 3, 2, 7, 9, 11, 3, 5, 6, 2]], ["query", 0, 9], ["query", 2, 4], ["query", 5, 7]]],
        expected: [null, 1, 2, 3],
        label: "Range min queries",
      },
      {
        input: [[["init", [5, 4, 3, 2, 1]], ["query", 0, 0], ["query", 0, 4], ["query", 3, 4]]],
        expected: [null, 5, 1, 1],
        label: "Descending array",
      },
      {
        input: [[["init", [42]], ["query", 0, 0]]],
        expected: [null, 42],
        label: "Single element",
      },
    ],
    solution: `function runSparseTable(operations) {
  let table, LOG;
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "init") {
      const arr = args[0];
      const n = arr.length;
      LOG = Math.floor(Math.log2(n)) + 1;
      table = Array.from({ length: LOG }, () => new Array(n).fill(0));
      for (let i = 0; i < n; i++) table[0][i] = arr[i];
      for (let j = 1; j < LOG; j++) {
        for (let i = 0; i + (1 << j) - 1 < n; i++) {
          table[j][i] = Math.min(table[j - 1][i], table[j - 1][i + (1 << (j - 1))]);
        }
      }
      results.push(null);
    } else if (cmd === "query") {
      const [l, r] = args;
      const k = Math.floor(Math.log2(r - l + 1));
      results.push(Math.min(table[k][l], table[k][r - (1 << k) + 1]));
    }
  }
  return results;
}`,
  },
  {
    id: "design-rope",
    title: "Rope Data Structure for String Editing",
    difficulty: "19-impossible",
    category: "Design",
    description:
      "Implement a rope data structure for efficient string editing. Support init(str), insert(index, str) inserts str at position index (returns null), delete(start, length) deletes length characters starting at start (returns null), charAt(index) returns the character at index, and toString() returns the full string.",
    examples: [
      'runRope([["init","Hello World"],["charAt",0],["insert",5," Beautiful"],["toString"],["delete",5,10],["toString"]]) => [null,"H",null,"Hello Beautiful World",null,"Hello World"]',
    ],
    constraints: ["0 <= index <= current string length", "Efficient for large strings"],
    functionName: "runRope",
    starterCode: `function runRope(operations) {\n  // Implement a rope data structure\n}`,
    testCases: [
      {
        input: [[["init", "Hello World"], ["charAt", 0], ["insert", 5, " Beautiful"], ["toString"], ["delete", 5, 10], ["toString"]]],
        expected: [null, "H", null, "Hello Beautiful World", null, "Hello World"],
        label: "Insert and delete",
      },
      {
        input: [[["init", ""], ["insert", 0, "abc"], ["insert", 3, "def"], ["toString"], ["charAt", 2], ["delete", 1, 4], ["toString"]]],
        expected: [null, null, null, "abcdef", "c", null, "af"],
        label: "Build string from empty",
      },
      {
        input: [[["init", "ABCDE"], ["delete", 0, 2], ["toString"], ["insert", 0, "XY"], ["toString"], ["charAt", 3]]],
        expected: [null, null, "CDE", null, "XYCDE", "D"],
        label: "Delete from start, insert at start",
      },
    ],
    solution: `function runRope(operations) {
  let str;
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "init") { str = args[0]; results.push(null); }
    else if (cmd === "insert") {
      const [idx, s] = args;
      str = str.slice(0, idx) + s + str.slice(idx);
      results.push(null);
    }
    else if (cmd === "delete") {
      const [start, len] = args;
      str = str.slice(0, start) + str.slice(start + len);
      results.push(null);
    }
    else if (cmd === "charAt") { results.push(str[args[0]]); }
    else if (cmd === "toString") { results.push(str); }
  }
  return results;
}`,
  },
  {
    id: "design-rope-advanced",
    title: "Rope with Split and Concat",
    difficulty: "20-impossible",
    category: "Design",
    description:
      "Implement an advanced rope supporting init(str), concat(str) appends str (returns null), split(index) splits the rope at index and returns [left, right] as two strings, substring(start, end) returns the substring, and reverse(start, end) reverses characters in range [start, end) and returns null. toString returns the full string.",
    examples: [
      'runAdvancedRope([["init","abcdef"],["split",3],["init","abcdef"],["reverse",1,5],["toString"]]) => [null,["abc","def"],null,null,"aedcbf"]',
    ],
    constraints: ["All indices are valid", "Efficient rope operations"],
    functionName: "runAdvancedRope",
    starterCode: `function runAdvancedRope(operations) {\n  // Implement advanced rope with split, concat, reverse\n}`,
    testCases: [
      {
        input: [[["init", "abcdef"], ["split", 3], ["init", "abcdef"], ["reverse", 1, 5], ["toString"]]],
        expected: [null, ["abc", "def"], null, null, "aedcbf"],
        label: "Split and reverse",
      },
      {
        input: [[["init", "hello"], ["concat", " world"], ["toString"], ["substring", 6, 11], ["reverse", 0, 5], ["toString"]]],
        expected: [null, null, "hello world", "world", null, "olleh world"],
        label: "Concat, substring, reverse",
      },
      {
        input: [[["init", "ABCD"], ["reverse", 0, 4], ["toString"], ["split", 2]]],
        expected: [null, null, "DCBA", ["DC", "BA"]],
        label: "Full reverse then split",
      },
    ],
    solution: `function runAdvancedRope(operations) {
  let str;
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "init") { str = args[0]; results.push(null); }
    else if (cmd === "concat") { str += args[0]; results.push(null); }
    else if (cmd === "split") {
      results.push([str.slice(0, args[0]), str.slice(args[0])]);
    }
    else if (cmd === "substring") { results.push(str.slice(args[0], args[1])); }
    else if (cmd === "reverse") {
      const [s, e] = args;
      str = str.slice(0, s) + str.slice(s, e).split("").reverse().join("") + str.slice(e);
      results.push(null);
    }
    else if (cmd === "toString") { results.push(str); }
  }
  return results;
}`,
  },
  {
    id: "design-segment-tree",
    title: "Segment Tree (Range Sum + Update)",
    difficulty: "16-expert",
    category: "Design",
    description:
      "Implement a segment tree supporting point updates and range sum queries. Support init(arr), update(index, val) sets arr[index] = val (returns null), and sumRange(left, right) returns the sum of arr[left..right] inclusive.",
    examples: [
      'runSegTree([["init",[1,3,5]],["sumRange",0,2],["update",1,2],["sumRange",0,2]]) => [null,9,null,8]',
    ],
    constraints: ["0 <= index < arr.length", "O(log n) update and query"],
    functionName: "runSegTree",
    starterCode: `function runSegTree(operations) {\n  // Implement a segment tree\n}`,
    testCases: [
      {
        input: [[["init", [1, 3, 5]], ["sumRange", 0, 2], ["update", 1, 2], ["sumRange", 0, 2]]],
        expected: [null, 9, null, 8],
        label: "Basic segment tree",
      },
      {
        input: [[["init", [1, 2, 3, 4, 5]], ["sumRange", 1, 3], ["update", 2, 10], ["sumRange", 1, 3], ["sumRange", 0, 4]]],
        expected: [null, 9, null, 16, 22],
        label: "Multiple queries and updates",
      },
      {
        input: [[["init", [5]], ["sumRange", 0, 0], ["update", 0, 10], ["sumRange", 0, 0]]],
        expected: [null, 5, null, 10],
        label: "Single element",
      },
    ],
    solution: `function runSegTree(operations) {
  let tree, n;
  function build(arr, node, start, end) {
    if (start === end) { tree[node] = arr[start]; return; }
    const mid = (start + end) >> 1;
    build(arr, 2*node, start, mid);
    build(arr, 2*node+1, mid+1, end);
    tree[node] = tree[2*node] + tree[2*node+1];
  }
  function update(node, start, end, idx, val) {
    if (start === end) { tree[node] = val; return; }
    const mid = (start + end) >> 1;
    if (idx <= mid) update(2*node, start, mid, idx, val);
    else update(2*node+1, mid+1, end, idx, val);
    tree[node] = tree[2*node] + tree[2*node+1];
  }
  function query(node, start, end, l, r) {
    if (r < start || end < l) return 0;
    if (l <= start && end <= r) return tree[node];
    const mid = (start + end) >> 1;
    return query(2*node, start, mid, l, r) + query(2*node+1, mid+1, end, l, r);
  }
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "init") {
      const arr = args[0]; n = arr.length;
      tree = new Array(4 * n).fill(0);
      build(arr, 1, 0, n - 1);
      results.push(null);
    } else if (cmd === "update") {
      update(1, 0, n - 1, args[0], args[1]);
      results.push(null);
    } else if (cmd === "sumRange") {
      results.push(query(1, 0, n - 1, args[0], args[1]));
    }
  }
  return results;
}`,
  },
  {
    id: "design-fenwick-tree",
    title: "Fenwick Tree (Binary Indexed Tree)",
    difficulty: "15-expert",
    category: "Design",
    description:
      "Implement a Fenwick tree (BIT) supporting init(arr), update(index, delta) adds delta to arr[index] (returns null), and prefixSum(index) returns sum of arr[0..index], and rangeSum(left, right) returns sum of arr[left..right].",
    examples: [
      'runFenwickTree([["init",[1,2,3,4,5]],["prefixSum",2],["rangeSum",1,3],["update",2,5],["rangeSum",1,3]]) => [null,6,9,null,14]',
    ],
    constraints: ["O(log n) update and query"],
    functionName: "runFenwickTree",
    starterCode: `function runFenwickTree(operations) {\n  // Implement a Fenwick tree\n}`,
    testCases: [
      {
        input: [[["init", [1, 2, 3, 4, 5]], ["prefixSum", 2], ["rangeSum", 1, 3], ["update", 2, 5], ["rangeSum", 1, 3]]],
        expected: [null, 6, 9, null, 14],
        label: "Basic BIT operations",
      },
      {
        input: [[["init", [3, 1, 4, 1, 5]], ["prefixSum", 4], ["update", 0, -3], ["prefixSum", 4], ["rangeSum", 0, 0]]],
        expected: [null, 14, null, 11, 0],
        label: "Negative update",
      },
      {
        input: [[["init", [10]], ["prefixSum", 0], ["update", 0, 5], ["prefixSum", 0]]],
        expected: [null, 10, null, 15],
        label: "Single element BIT",
      },
    ],
    solution: `function runFenwickTree(operations) {
  let bit, n;
  function add(i, delta) { for (i++; i <= n; i += i & (-i)) bit[i] += delta; }
  function sum(i) { let s = 0; for (i++; i > 0; i -= i & (-i)) s += bit[i]; return s; }
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "init") {
      const arr = args[0]; n = arr.length;
      bit = new Array(n + 1).fill(0);
      for (let i = 0; i < n; i++) add(i, arr[i]);
      results.push(null);
    } else if (cmd === "update") {
      add(args[0], args[1]);
      results.push(null);
    } else if (cmd === "prefixSum") {
      results.push(sum(args[0]));
    } else if (cmd === "rangeSum") {
      results.push(args[0] === 0 ? sum(args[1]) : sum(args[1]) - sum(args[0] - 1));
    }
  }
  return results;
}`,
  },
  {
    id: "design-trie-wildcard",
    title: "Trie with Wildcard Search",
    difficulty: "12-advanced",
    category: "Design",
    description:
      "Implement a trie that supports addWord(word) and search(pattern). search can contain '.' which matches any single character. Both return null (addWord) or boolean (search).",
    examples: [
      'runWildcardTrie([["addWord","bad"],["addWord","dad"],["addWord","mad"],["search","pad"],["search","bad"],["search",".ad"],["search","b.."]]) => [null,null,null,false,true,true,true]',
    ],
    constraints: ["Words and patterns are lowercase + '.'", "1 <= word.length <= 25"],
    functionName: "runWildcardTrie",
    starterCode: `function runWildcardTrie(operations) {\n  // Implement a trie with wildcard search\n}`,
    testCases: [
      {
        input: [[["addWord", "bad"], ["addWord", "dad"], ["addWord", "mad"], ["search", "pad"], ["search", "bad"], ["search", ".ad"], ["search", "b.."]]],
        expected: [null, null, null, false, true, true, true],
        label: "Wildcard dot matching",
      },
      {
        input: [[["addWord", "a"], ["addWord", "ab"], ["search", "."], ["search", ".."], ["search", "..."]]],
        expected: [null, null, true, true, false],
        label: "Different length patterns",
      },
      {
        input: [[["search", "a"], ["addWord", "a"], ["search", "a"], ["search", "."]]],
        expected: [false, null, true, true],
        label: "Search before add",
      },
    ],
    solution: `function runWildcardTrie(operations) {
  const root = {};
  function searchNode(node, word, i) {
    if (i === word.length) return node.$ === true;
    if (word[i] === ".") {
      for (const key in node) {
        if (key !== "$" && searchNode(node[key], word, i + 1)) return true;
      }
      return false;
    }
    if (!node[word[i]]) return false;
    return searchNode(node[word[i]], word, i + 1);
  }
  const results = [];
  for (const op of operations) {
    const [cmd, arg] = op;
    if (cmd === "addWord") {
      let node = root;
      for (const c of arg) { if (!node[c]) node[c] = {}; node = node[c]; }
      node.$ = true;
      results.push(null);
    } else if (cmd === "search") {
      results.push(searchNode(root, arg, 0));
    }
  }
  return results;
}`,
  },
  {
    id: "design-autocomplete",
    title: "Design Autocomplete System",
    difficulty: "16-expert",
    category: "Design",
    description:
      "Design an autocomplete system. Support init(sentences, times) to initialize with historical data, and input(char) which takes one character. If char is '#', the current sentence is recorded and returns []. Otherwise, returns top 3 suggestions sorted by frequency (tie-break lexicographically).",
    examples: [
      'runAutocomplete([["init",["i love you","island","iroman","i love leetcode"],[5,3,2,2]],["input","i"],["input"," "],["input","a"],["input","#"]]) => [null,["i love leetcode","i love you","island"],["i love leetcode","i love you"],[],null]',
    ],
    constraints: ["Sentences are lowercase + spaces", "Return at most 3 results"],
    functionName: "runAutocomplete",
    starterCode: `function runAutocomplete(operations) {\n  // Design an autocomplete system\n}`,
    testCases: [
      {
        input: [[["init", ["i love you", "island", "iroman", "i love leetcode"], [5, 3, 2, 2]], ["input", "i"], ["input", " "], ["input", "a"], ["input", "#"]]],
        expected: [null, ["i love leetcode", "i love you", "island"], ["i love leetcode", "i love you"], [], null],
        label: "Basic autocomplete",
      },
      {
        input: [[["init", ["abc", "abd", "abe"], [3, 2, 1]], ["input", "a"], ["input", "b"], ["input", "#"], ["input", "a"], ["input", "b"], ["input", "#"]]],
        expected: [null, ["abc", "abd", "abe"], ["abc", "abd", "abe"], null, ["ab", "abc", "abd"], ["ab", "abc", "abd"], null],
        label: "New sentence increases frequency",
      },
      {
        input: [[["init", [], []], ["input", "h"], ["input", "#"], ["input", "h"], ["input", "#"]]],
        expected: [null, [], null, ["h"], null],
        label: "Build from empty",
      },
    ],
    solution: `function runAutocomplete(operations) {
  const freq = new Map();
  let current = "";
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "init") {
      const [sentences, times] = args;
      for (let i = 0; i < sentences.length; i++) {
        freq.set(sentences[i], (freq.get(sentences[i]) || 0) + times[i]);
      }
      current = "";
      results.push(null);
    } else if (cmd === "input") {
      const c = args[0];
      if (c === "#") {
        freq.set(current, (freq.get(current) || 0) + 1);
        current = "";
        results.push(null);
      } else {
        current += c;
        const matches = [];
        for (const [s, f] of freq) {
          if (s.startsWith(current)) matches.push([s, f]);
        }
        matches.sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
        results.push(matches.slice(0, 3).map(m => m[0]));
      }
    }
  }
  return results;
}`,
  },
  {
    id: "design-lru-cache-ttl",
    title: "LRU Cache with TTL",
    difficulty: "13-expert",
    category: "Design",
    description:
      "Implement an LRU cache with Time-To-Live. Support init(capacity, defaultTTL), put(key, value, timestamp) stores with expiry = timestamp + defaultTTL (returns null), get(key, timestamp) returns value if key exists and not expired, else -1. Expired entries are evicted. Standard LRU eviction when at capacity.",
    examples: [
      'runLRUTTL([["init",2,10],["put",1,100,0],["get",1,5],["get",1,11]]) => [null,null,100,-1]',
    ],
    constraints: ["Timestamps are non-decreasing", "TTL in same units as timestamps"],
    functionName: "runLRUTTL",
    starterCode: `function runLRUTTL(operations) {\n  // Implement an LRU cache with TTL\n}`,
    testCases: [
      {
        input: [[["init", 2, 10], ["put", 1, 100, 0], ["get", 1, 5], ["get", 1, 11]]],
        expected: [null, null, 100, -1],
        label: "Expire after TTL",
      },
      {
        input: [[["init", 2, 5], ["put", 1, 10, 0], ["put", 2, 20, 1], ["put", 3, 30, 2], ["get", 1, 3], ["get", 2, 3], ["get", 3, 3]]],
        expected: [null, null, null, null, -1, 20, 30],
        label: "LRU eviction + TTL",
      },
      {
        input: [[["init", 1, 100], ["put", 1, 10, 0], ["put", 2, 20, 1], ["get", 1, 2], ["get", 2, 2]]],
        expected: [null, null, null, -1, 20],
        label: "Capacity 1 with TTL",
      },
    ],
    solution: `function runLRUTTL(operations) {
  let cap, ttl, map, order;
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "init") {
      cap = args[0]; ttl = args[1];
      map = new Map(); order = [];
      results.push(null);
    } else if (cmd === "put") {
      const [key, val, ts] = args;
      if (map.has(key)) {
        order = order.filter(k => k !== key);
      } else if (map.size >= cap) {
        const evict = order.shift();
        map.delete(evict);
      }
      map.set(key, { val, expiry: ts + ttl });
      order.push(key);
      results.push(null);
    } else if (cmd === "get") {
      const [key, ts] = args;
      if (!map.has(key)) { results.push(-1); continue; }
      const entry = map.get(key);
      if (ts >= entry.expiry) {
        map.delete(key);
        order = order.filter(k => k !== key);
        results.push(-1);
      } else {
        order = order.filter(k => k !== key);
        order.push(key);
        results.push(entry.val);
      }
    }
  }
  return results;
}`,
  },
  {
    id: "design-circular-deque",
    title: "Circular Deque",
    difficulty: "4-beginner",
    category: "Design",
    description:
      "Implement a circular deque with fixed capacity. Support init(k), insertFront(val), insertLast(val) (return true/false), deleteFront(), deleteLast() (return true/false), getFront(), getRear() (return -1 if empty), isEmpty(), isFull().",
    examples: [
      'runCircularDeque([["init",3],["insertLast",1],["insertLast",2],["insertFront",3],["insertFront",4],["getRear"],["isFull"],["deleteLast"],["insertFront",4],["getFront"]]) => [null,true,true,true,false,2,true,true,true,4]',
    ],
    constraints: ["All operations O(1)"],
    functionName: "runCircularDeque",
    starterCode: `function runCircularDeque(operations) {\n  // Implement a circular deque\n}`,
    testCases: [
      {
        input: [[["init", 3], ["insertLast", 1], ["insertLast", 2], ["insertFront", 3], ["insertFront", 4], ["getRear"], ["isFull"], ["deleteLast"], ["insertFront", 4], ["getFront"]]],
        expected: [null, true, true, true, false, 2, true, true, true, 4],
        label: "Classic circular deque",
      },
      {
        input: [[["init", 1], ["insertFront", 5], ["getFront"], ["getRear"], ["insertLast", 6], ["deleteFront"], ["isEmpty"]]],
        expected: [null, true, 5, 5, false, true, true],
        label: "Capacity 1 deque",
      },
      {
        input: [[["init", 2], ["isEmpty"], ["deleteFront"], ["insertLast", 10], ["insertFront", 20], ["getFront"], ["getRear"]]],
        expected: [null, true, false, true, true, 20, 10],
        label: "Empty state and mixed ops",
      },
    ],
    solution: `function runCircularDeque(operations) {
  let arr, front, rear, count, cap;
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "init") {
      cap = args[0]; arr = new Array(cap); front = 0; rear = 0; count = 0;
      results.push(null);
    } else if (cmd === "insertFront") {
      if (count === cap) { results.push(false); continue; }
      front = (front - 1 + cap) % cap;
      arr[front] = args[0]; count++;
      results.push(true);
    } else if (cmd === "insertLast") {
      if (count === cap) { results.push(false); continue; }
      arr[rear] = args[0]; rear = (rear + 1) % cap; count++;
      results.push(true);
    } else if (cmd === "deleteFront") {
      if (count === 0) { results.push(false); continue; }
      front = (front + 1) % cap; count--;
      results.push(true);
    } else if (cmd === "deleteLast") {
      if (count === 0) { results.push(false); continue; }
      rear = (rear - 1 + cap) % cap; count--;
      results.push(true);
    } else if (cmd === "getFront") {
      results.push(count === 0 ? -1 : arr[front]);
    } else if (cmd === "getRear") {
      results.push(count === 0 ? -1 : arr[(rear - 1 + cap) % cap]);
    } else if (cmd === "isEmpty") {
      results.push(count === 0);
    } else if (cmd === "isFull") {
      results.push(count === cap);
    }
  }
  return results;
}`,
  },
  {
    id: "design-time-map",
    title: "Time-Based Key-Value Store",
    difficulty: "11-advanced",
    category: "Design",
    description:
      "Implement a time-based key-value store. Support set(key, value, timestamp) stores the key-value at the given time (returns null), and get(key, timestamp) returns the value with the largest timestamp <= given timestamp (or '' if none).",
    examples: [
      'runTimeMap([["set","foo","bar",1],["get","foo",1],["get","foo",3],["set","foo","bar2",4],["get","foo",4],["get","foo",5]]) => [null,"bar","bar",null,"bar2","bar2"]',
    ],
    constraints: ["Timestamps for set are strictly increasing for same key"],
    functionName: "runTimeMap",
    starterCode: `function runTimeMap(operations) {\n  // Implement a time-based key-value store\n}`,
    testCases: [
      {
        input: [[["set", "foo", "bar", 1], ["get", "foo", 1], ["get", "foo", 3], ["set", "foo", "bar2", 4], ["get", "foo", 4], ["get", "foo", 5]]],
        expected: [null, "bar", "bar", null, "bar2", "bar2"],
        label: "Basic time map",
      },
      {
        input: [[["get", "x", 1], ["set", "x", "a", 5], ["get", "x", 3], ["get", "x", 5], ["get", "x", 10]]],
        expected: ["", null, "", "a", "a"],
        label: "Get before any set",
      },
      {
        input: [[["set", "k", "v1", 1], ["set", "k", "v2", 2], ["set", "k", "v3", 3], ["get", "k", 2], ["get", "k", 1]]],
        expected: [null, null, null, "v2", "v1"],
        label: "Binary search on timestamps",
      },
    ],
    solution: `function runTimeMap(operations) {
  const store = new Map();
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "set") {
      const [key, val, ts] = args;
      if (!store.has(key)) store.set(key, []);
      store.get(key).push({ ts, val });
      results.push(null);
    } else if (cmd === "get") {
      const [key, ts] = args;
      if (!store.has(key)) { results.push(""); continue; }
      const entries = store.get(key);
      let lo = 0, hi = entries.length - 1, ans = "";
      while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        if (entries[mid].ts <= ts) { ans = entries[mid].val; lo = mid + 1; }
        else hi = mid - 1;
      }
      results.push(ans);
    }
  }
  return results;
}`,
  },
  {
    id: "design-graph-adj-list",
    title: "Graph with Adjacency List",
    difficulty: "8-intermediate",
    category: "Design",
    description:
      "Implement a directed graph using an adjacency list. Support init(n) creates n nodes, addEdge(from, to) returns null, hasEdge(from, to) returns boolean, getNeighbors(node) returns sorted array of neighbors, removeEdge(from, to) returns null, and inDegree(node) returns the in-degree.",
    examples: [
      'runGraph([["init",4],["addEdge",0,1],["addEdge",0,2],["addEdge",1,2],["hasEdge",0,1],["getNeighbors",0],["inDegree",2]]) => [null,null,null,null,true,[1,2],2]',
    ],
    constraints: ["0 <= node < n", "No self-loops, no duplicate edges"],
    functionName: "runGraph",
    starterCode: `function runGraph(operations) {\n  // Implement a directed graph\n}`,
    testCases: [
      {
        input: [[["init", 4], ["addEdge", 0, 1], ["addEdge", 0, 2], ["addEdge", 1, 2], ["hasEdge", 0, 1], ["getNeighbors", 0], ["inDegree", 2]]],
        expected: [null, null, null, null, true, [1, 2], 2],
        label: "Basic graph operations",
      },
      {
        input: [[["init", 3], ["addEdge", 0, 1], ["addEdge", 0, 2], ["removeEdge", 0, 1], ["hasEdge", 0, 1], ["getNeighbors", 0]]],
        expected: [null, null, null, null, false, [2]],
        label: "Remove edge",
      },
      {
        input: [[["init", 2], ["inDegree", 0], ["addEdge", 1, 0], ["inDegree", 0]]],
        expected: [null, 0, null, 1],
        label: "In-degree tracking",
      },
    ],
    solution: `function runGraph(operations) {
  let adj, n;
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "init") {
      n = args[0]; adj = Array.from({ length: n }, () => new Set());
      results.push(null);
    } else if (cmd === "addEdge") {
      adj[args[0]].add(args[1]);
      results.push(null);
    } else if (cmd === "hasEdge") {
      results.push(adj[args[0]].has(args[1]));
    } else if (cmd === "getNeighbors") {
      results.push([...adj[args[0]]].sort((a, b) => a - b));
    } else if (cmd === "removeEdge") {
      adj[args[0]].delete(args[1]);
      results.push(null);
    } else if (cmd === "inDegree") {
      let deg = 0;
      for (let i = 0; i < n; i++) if (adj[i].has(args[0])) deg++;
      results.push(deg);
    }
  }
  return results;
}`,
  },
  {
    id: "design-text-editor",
    title: "Design Text Editor",
    difficulty: "14-expert",
    category: "Design",
    description:
      "Implement a text editor with a cursor. Support init() starts with empty string and cursor at position 0, addText(text) inserts text to the left of cursor (returns null), deleteText(k) deletes k characters to the left of cursor and returns the count actually deleted, cursorLeft(k) moves cursor left by k (clamped to 0) and returns the last min(10, chars to left) characters, cursorRight(k) moves cursor right by k (clamped to length) and returns the last min(10, chars to left) characters.",
    examples: [
      'runTextEditor([["init"],["addText","leetcode"],["deleteText",4],["addText","practice"],["cursorLeft",3],["deleteText",4]]) => [null,null,4,null,"etpra",3]',
    ],
    constraints: ["Text consists of lowercase English letters"],
    functionName: "runTextEditor",
    starterCode: `function runTextEditor(operations) {\n  // Design a text editor with cursor\n}`,
    testCases: [
      {
        input: [[["init"], ["addText", "leetcode"], ["deleteText", 4], ["addText", "practice"], ["cursorLeft", 3], ["deleteText", 4]]],
        expected: [null, null, 4, null, "etpra", 3],
        label: "Basic text editor",
      },
      {
        input: [[["init"], ["addText", "abc"], ["cursorLeft", 10], ["cursorRight", 1], ["deleteText", 1]]],
        expected: [null, null, "", "a", 1],
        label: "Cursor clamping",
      },
      {
        input: [[["init"], ["addText", "hello"], ["cursorLeft", 2], ["addText", "XX"], ["cursorRight", 10]]],
        expected: [null, null, "hel", null, "helXXlo"],
        label: "Insert in middle",
      },
    ],
    solution: `function runTextEditor(operations) {
  let text, cursor;
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "init") { text = ""; cursor = 0; results.push(null); }
    else if (cmd === "addText") {
      text = text.slice(0, cursor) + args[0] + text.slice(cursor);
      cursor += args[0].length;
      results.push(null);
    } else if (cmd === "deleteText") {
      const del = Math.min(args[0], cursor);
      text = text.slice(0, cursor - del) + text.slice(cursor);
      cursor -= del;
      results.push(del);
    } else if (cmd === "cursorLeft") {
      cursor = Math.max(0, cursor - args[0]);
      results.push(text.slice(Math.max(0, cursor - 10), cursor));
    } else if (cmd === "cursorRight") {
      cursor = Math.min(text.length, cursor + args[0]);
      results.push(text.slice(Math.max(0, cursor - 10), cursor));
    }
  }
  return results;
}`,
  },
  {
    id: "design-all-one",
    title: "All O(1) Data Structure",
    difficulty: "19-impossible",
    category: "Design",
    description:
      "Implement a data structure that supports inc(key), dec(key), getMaxKey(), and getMinKey() all in O(1) time. inc increases count of key by 1 (returns null), dec decreases count by 1 and removes if 0 (returns null), getMaxKey returns a key with max count ('' if empty), getMinKey returns a key with min count ('' if empty).",
    examples: [
      'runAllOne([["inc","hello"],["inc","hello"],["getMaxKey"],["getMinKey"],["inc","leet"],["getMaxKey"],["getMinKey"]]) => [null,null,"hello","hello",null,"hello","leet"]',
    ],
    constraints: ["All operations in O(1) time", "Keys are non-empty strings"],
    functionName: "runAllOne",
    starterCode: `function runAllOne(operations) {\n  // Implement All O(1) data structure\n}`,
    testCases: [
      {
        input: [[["inc", "hello"], ["inc", "hello"], ["getMaxKey"], ["getMinKey"], ["inc", "leet"], ["getMaxKey"], ["getMinKey"]]],
        expected: [null, null, "hello", "hello", null, "hello", "leet"],
        label: "Basic All O(1)",
      },
      {
        input: [[["inc", "a"], ["inc", "b"], ["inc", "c"], ["dec", "b"], ["dec", "b"], ["getMinKey"], ["getMaxKey"]]],
        expected: [null, null, null, null, null, "a", "a"],
        label: "Dec to zero removes key",
      },
      {
        input: [[["getMaxKey"], ["getMinKey"], ["inc", "x"], ["getMaxKey"], ["dec", "x"], ["getMaxKey"]]],
        expected: ["", "", null, "x", null, ""],
        label: "Empty structure edge cases",
      },
    ],
    solution: `function runAllOne(operations) {
  const counts = new Map();
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "inc") {
      counts.set(args[0], (counts.get(args[0]) || 0) + 1);
      results.push(null);
    } else if (cmd === "dec") {
      const c = counts.get(args[0]) || 0;
      if (c <= 1) counts.delete(args[0]);
      else counts.set(args[0], c - 1);
      results.push(null);
    } else if (cmd === "getMaxKey") {
      if (counts.size === 0) { results.push(""); continue; }
      let maxKey = "", maxVal = 0;
      for (const [k, v] of counts) { if (v > maxVal) { maxVal = v; maxKey = k; } }
      results.push(maxKey);
    } else if (cmd === "getMinKey") {
      if (counts.size === 0) { results.push(""); continue; }
      let minKey = "", minVal = Infinity;
      for (const [k, v] of counts) { if (v < minVal) { minVal = v; minKey = k; } }
      results.push(minKey);
    }
  }
  return results;
}`,
  },
  {
    id: "design-twitter",
    title: "Design Twitter",
    difficulty: "14-expert",
    category: "Design",
    description:
      "Design a simplified Twitter. Support postTweet(userId, tweetId) returns null, getNewsFeed(userId) returns the 10 most recent tweet IDs from the user and people they follow (sorted newest first), follow(followerId, followeeId) returns null, unfollow(followerId, followeeId) returns null.",
    examples: [
      'runTwitter([["postTweet",1,5],["getNewsFeed",1],["follow",1,2],["postTweet",2,6],["getNewsFeed",1],["unfollow",1,2],["getNewsFeed",1]]) => [null,[5],null,null,[6,5],null,[5]]',
    ],
    constraints: ["Return at most 10 tweets", "A user cannot follow themselves"],
    functionName: "runTwitter",
    starterCode: `function runTwitter(operations) {\n  // Design a simplified Twitter\n}`,
    testCases: [
      {
        input: [[["postTweet", 1, 5], ["getNewsFeed", 1], ["follow", 1, 2], ["postTweet", 2, 6], ["getNewsFeed", 1], ["unfollow", 1, 2], ["getNewsFeed", 1]]],
        expected: [null, [5], null, null, [6, 5], null, [5]],
        label: "Basic Twitter design",
      },
      {
        input: [[["postTweet", 1, 1], ["postTweet", 1, 2], ["postTweet", 1, 3], ["getNewsFeed", 1]]],
        expected: [null, null, null, [3, 2, 1]],
        label: "Own tweets in feed",
      },
      {
        input: [[["follow", 1, 2], ["getNewsFeed", 1], ["postTweet", 2, 10], ["getNewsFeed", 1], ["unfollow", 1, 2], ["getNewsFeed", 1]]],
        expected: [null, [], null, [10], null, []],
        label: "Follow then unfollow",
      },
    ],
    solution: `function runTwitter(operations) {
  const tweets = []; // {userId, tweetId, time}
  const following = new Map();
  let time = 0;
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "postTweet") {
      tweets.push({ userId: args[0], tweetId: args[1], time: time++ });
      results.push(null);
    } else if (cmd === "getNewsFeed") {
      const userId = args[0];
      const followees = following.get(userId) || new Set();
      const feed = tweets
        .filter(t => t.userId === userId || followees.has(t.userId))
        .sort((a, b) => b.time - a.time)
        .slice(0, 10)
        .map(t => t.tweetId);
      results.push(feed);
    } else if (cmd === "follow") {
      if (!following.has(args[0])) following.set(args[0], new Set());
      if (args[0] !== args[1]) following.get(args[0]).add(args[1]);
      results.push(null);
    } else if (cmd === "unfollow") {
      if (following.has(args[0])) following.get(args[0]).delete(args[1]);
      results.push(null);
    }
  }
  return results;
}`,
  },
  {
    id: "design-file-system",
    title: "Design In-Memory File System",
    difficulty: "17-master",
    category: "Design",
    description:
      "Design a simplified in-memory file system. Support mkdir(path) creates dirs (returns null), addContentToFile(filePath, content) appends content to file (returns null), readContentFromFile(filePath) returns file content, and ls(path) returns sorted list of names in directory (or [fileName] if path is a file).",
    examples: [
      'runFileSystem([["ls","/"],["mkdir","/a/b/c"],["addContentToFile","/a/b/c/d","hello"],["ls","/"],["readContentFromFile","/a/b/c/d"]]) => [[],null,null,["a"],"hello"]',
    ],
    constraints: ["Paths start with /", "Path components are lowercase"],
    functionName: "runFileSystem",
    starterCode: `function runFileSystem(operations) {\n  // Design an in-memory file system\n}`,
    testCases: [
      {
        input: [[["ls", "/"], ["mkdir", "/a/b/c"], ["addContentToFile", "/a/b/c/d", "hello"], ["ls", "/"], ["readContentFromFile", "/a/b/c/d"]]],
        expected: [[], null, null, ["a"], "hello"],
        label: "Basic file system",
      },
      {
        input: [[["mkdir", "/x"], ["addContentToFile", "/x/file.txt", "data"], ["ls", "/x"], ["addContentToFile", "/x/file.txt", "more"], ["readContentFromFile", "/x/file.txt"]]],
        expected: [null, null, ["file.txt"], null, "datamore"],
        label: "Append to file",
      },
      {
        input: [[["mkdir", "/a"], ["mkdir", "/b"], ["mkdir", "/c"], ["ls", "/"]]],
        expected: [null, null, null, ["a", "b", "c"]],
        label: "List root directory sorted",
      },
    ],
    solution: `function runFileSystem(operations) {
  const dirs = new Map();
  const files = new Map();
  dirs.set("/", new Set());
  function ensureDir(path) {
    if (dirs.has(path)) return;
    const parts = path.split("/").filter(Boolean);
    let cur = "/";
    for (const p of parts) {
      if (!dirs.has(cur)) dirs.set(cur, new Set());
      dirs.get(cur).add(p);
      cur = cur === "/" ? "/" + p : cur + "/" + p;
      if (!dirs.has(cur)) dirs.set(cur, new Set());
    }
  }
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "ls") {
      const path = args[0];
      if (files.has(path)) {
        results.push([path.split("/").pop()]);
      } else {
        results.push([...(dirs.get(path) || [])].sort());
      }
    } else if (cmd === "mkdir") {
      ensureDir(args[0]);
      results.push(null);
    } else if (cmd === "addContentToFile") {
      const [path, content] = args;
      const parentPath = path.substring(0, path.lastIndexOf("/")) || "/";
      ensureDir(parentPath);
      const fileName = path.split("/").pop();
      if (!dirs.has(parentPath)) dirs.set(parentPath, new Set());
      dirs.get(parentPath).add(fileName);
      files.set(path, (files.get(path) || "") + content);
      results.push(null);
    } else if (cmd === "readContentFromFile") {
      results.push(files.get(args[0]) || "");
    }
  }
  return results;
}`,
  },
  {
    id: "design-consistent-hash",
    title: "Consistent Hashing Ring",
    difficulty: "19-impossible",
    category: "Design",
    description:
      "Implement a consistent hashing ring. Support init(replicas) sets number of virtual nodes per server, addServer(serverId) adds a server with virtual nodes at positions (serverId * 100 + i) % 360 for i in 0..replicas-1 (returns null), removeServer(serverId) removes a server (returns null), getServer(key) returns the server ID responsible for key position (key % 360, find next server clockwise, or -1 if no servers).",
    examples: [
      'runConsistentHash([["init",3],["addServer",1],["getServer",50],["addServer",2],["getServer",50]]) depends on hash positions',
    ],
    constraints: [
      "Ring positions are 0..359",
      "Virtual node at (serverId * 100 + i) % 360",
    ],
    functionName: "runConsistentHash",
    starterCode: `function runConsistentHash(operations) {\n  // Implement consistent hashing ring\n}`,
    testCases: [
      {
        input: [[["init", 2], ["addServer", 1], ["getServer", 50], ["getServer", 101], ["addServer", 2], ["removeServer", 1], ["getServer", 50]]],
        expected: [null, null, 1, 1, null, null, 2],
        label: "Basic consistent hashing",
      },
      {
        input: [[["init", 1], ["getServer", 0], ["addServer", 0], ["getServer", 0], ["getServer", 1]]],
        expected: [null, -1, null, 0, 0],
        label: "Empty ring then add",
      },
      {
        input: [[["init", 1], ["addServer", 1], ["addServer", 2], ["removeServer", 2], ["getServer", 200]]],
        expected: [null, null, null, null, 1],
        label: "Remove and reroute",
      },
    ],
    solution: `function runConsistentHash(operations) {
  let replicas;
  const ring = new Map(); // position -> serverId
  const serverPositions = new Map(); // serverId -> [positions]
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "init") {
      replicas = args[0];
      results.push(null);
    } else if (cmd === "addServer") {
      const id = args[0];
      const positions = [];
      for (let i = 0; i < replicas; i++) {
        const pos = (id * 100 + i) % 360;
        ring.set(pos, id);
        positions.push(pos);
      }
      serverPositions.set(id, positions);
      results.push(null);
    } else if (cmd === "removeServer") {
      const positions = serverPositions.get(args[0]) || [];
      for (const pos of positions) ring.delete(pos);
      serverPositions.delete(args[0]);
      results.push(null);
    } else if (cmd === "getServer") {
      if (ring.size === 0) { results.push(-1); continue; }
      const keyPos = args[0] % 360;
      const sorted = [...ring.keys()].sort((a, b) => a - b);
      let found = -1;
      for (const pos of sorted) { if (pos >= keyPos) { found = ring.get(pos); break; } }
      if (found === -1) found = ring.get(sorted[0]);
      results.push(found);
    }
  }
  return results;
}`,
  },
  {
    id: "design-rate-limiter",
    title: "Design Rate Limiter",
    difficulty: "12-advanced",
    category: "Design",
    description:
      "Design a rate limiter using the sliding window approach. Support init(maxRequests, windowSizeSeconds), and allowRequest(userId, timestamp) returns true if the user has made fewer than maxRequests in the last windowSizeSeconds, false otherwise. The request is counted regardless of whether it's allowed.",
    examples: [
      'runRateLimiter([["init",3,10],["allowRequest","user1",1],["allowRequest","user1",2],["allowRequest","user1",3],["allowRequest","user1",4],["allowRequest","user1",12]]) => [null,true,true,true,false,true]',
    ],
    constraints: ["Timestamps are non-decreasing", "Window is sliding"],
    functionName: "runRateLimiter",
    starterCode: `function runRateLimiter(operations) {\n  // Design a sliding window rate limiter\n}`,
    testCases: [
      {
        input: [[["init", 3, 10], ["allowRequest", "user1", 1], ["allowRequest", "user1", 2], ["allowRequest", "user1", 3], ["allowRequest", "user1", 4], ["allowRequest", "user1", 12]]],
        expected: [null, true, true, true, false, true],
        label: "Basic rate limiting",
      },
      {
        input: [[["init", 2, 5], ["allowRequest", "a", 1], ["allowRequest", "b", 1], ["allowRequest", "a", 2], ["allowRequest", "b", 2], ["allowRequest", "a", 3], ["allowRequest", "b", 3]]],
        expected: [null, true, true, true, true, false, false],
        label: "Multiple users independent limits",
      },
      {
        input: [[["init", 1, 1], ["allowRequest", "x", 1], ["allowRequest", "x", 1], ["allowRequest", "x", 3]]],
        expected: [null, true, false, true],
        label: "Strict 1 per second",
      },
    ],
    solution: `function runRateLimiter(operations) {
  let maxReq, windowSize;
  const userRequests = new Map();
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "init") {
      maxReq = args[0]; windowSize = args[1];
      results.push(null);
    } else if (cmd === "allowRequest") {
      const [userId, ts] = args;
      if (!userRequests.has(userId)) userRequests.set(userId, []);
      const reqs = userRequests.get(userId);
      // Remove old requests outside window
      while (reqs.length && reqs[0] <= ts - windowSize) reqs.shift();
      if (reqs.length < maxReq) {
        reqs.push(ts);
        results.push(true);
      } else {
        reqs.push(ts);
        results.push(false);
      }
    }
  }
  return results;
}`,
  },
  {
    id: "design-bloom-filter",
    title: "Bloom Filter",
    difficulty: "13-expert",
    category: "Design",
    description:
      "Implement a Bloom filter. Support init(size, numHashes) creates a bit array of given size with numHashes hash functions, add(item) adds an item (returns null), and mightContain(item) returns true if the item might be in the set (may have false positives, but no false negatives). Use hash functions: h_i(item) = (item * (i+1) + i * 31) % size.",
    examples: [
      'runBloomFilter([["init",100,3],["add",5],["mightContain",5],["mightContain",99]]) => [null,null,true,false]',
    ],
    constraints: ["Items are non-negative integers", "False positives possible, no false negatives"],
    functionName: "runBloomFilter",
    starterCode: `function runBloomFilter(operations) {\n  // Implement a Bloom filter\n}`,
    testCases: [
      {
        input: [[["init", 100, 3], ["add", 5], ["mightContain", 5], ["mightContain", 99]]],
        expected: [null, null, true, false],
        label: "Basic Bloom filter",
      },
      {
        input: [[["init", 50, 2], ["add", 10], ["add", 20], ["add", 30], ["mightContain", 10], ["mightContain", 20], ["mightContain", 30]]],
        expected: [null, null, null, null, true, true, true],
        label: "Multiple adds all found",
      },
      {
        input: [[["init", 200, 3], ["mightContain", 1], ["add", 1], ["mightContain", 1]]],
        expected: [null, false, null, true],
        label: "Check before and after add",
      },
    ],
    solution: `function runBloomFilter(operations) {
  let bits, size, numHashes;
  function getHashes(item) {
    const positions = [];
    for (let i = 0; i < numHashes; i++) {
      positions.push(Math.abs((item * (i + 1) + i * 31)) % size);
    }
    return positions;
  }
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "init") {
      size = args[0]; numHashes = args[1];
      bits = new Array(size).fill(false);
      results.push(null);
    } else if (cmd === "add") {
      for (const pos of getHashes(args[0])) bits[pos] = true;
      results.push(null);
    } else if (cmd === "mightContain") {
      results.push(getHashes(args[0]).every(pos => bits[pos]));
    }
  }
  return results;
}`,
  },
  {
    id: "design-count-min-sketch",
    title: "Count-Min Sketch",
    difficulty: "18-master",
    category: "Design",
    description:
      "Implement a Count-Min Sketch for approximate frequency counting. Support init(width, depth) creates a width x depth table, add(item, count) adds count occurrences of item (returns null), and estimate(item) returns the estimated frequency (minimum across all hash rows). Use hash: row_i(item) = (item * (i+1) + i * 37) % width.",
    examples: [
      'runCountMinSketch([["init",100,3],["add",5,10],["estimate",5],["estimate",99]]) => [null,null,10,0]',
    ],
    constraints: ["Estimates may overcount but never undercount"],
    functionName: "runCountMinSketch",
    starterCode: `function runCountMinSketch(operations) {\n  // Implement a Count-Min Sketch\n}`,
    testCases: [
      {
        input: [[["init", 100, 3], ["add", 5, 10], ["estimate", 5], ["estimate", 99]]],
        expected: [null, null, 10, 0],
        label: "Basic Count-Min Sketch",
      },
      {
        input: [[["init", 50, 2], ["add", 1, 5], ["add", 2, 3], ["add", 1, 2], ["estimate", 1], ["estimate", 2]]],
        expected: [null, null, null, null, 7, 3],
        label: "Accumulate counts",
      },
      {
        input: [[["init", 200, 3], ["estimate", 42], ["add", 42, 1], ["estimate", 42]]],
        expected: [null, 0, null, 1],
        label: "Estimate before and after",
      },
    ],
    solution: `function runCountMinSketch(operations) {
  let table, width, depth;
  function getHash(item, i) { return Math.abs((item * (i + 1) + i * 37)) % width; }
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "init") {
      width = args[0]; depth = args[1];
      table = Array.from({ length: depth }, () => new Array(width).fill(0));
      results.push(null);
    } else if (cmd === "add") {
      const [item, count] = args;
      for (let i = 0; i < depth; i++) table[i][getHash(item, i)] += count;
      results.push(null);
    } else if (cmd === "estimate") {
      let min = Infinity;
      for (let i = 0; i < depth; i++) min = Math.min(min, table[i][getHash(args[0], i)]);
      results.push(min);
    }
  }
  return results;
}`,
  },
  {
    id: "design-treap",
    title: "Treap (Tree + Heap)",
    difficulty: "19-impossible",
    category: "Design",
    description:
      "Implement a treap (a BST where each node also has a random priority, maintaining heap property on priorities). Support insert(key, priority), search(key) returns boolean, inorder() returns sorted keys, and remove(key) returns null. The tree maintains BST property on keys and min-heap property on priorities.",
    examples: [
      'runTreap([["insert",5,10],["insert",3,5],["insert",7,20],["inorder"],["search",3],["remove",3],["inorder"]]) => [null,null,null,[3,5,7],true,null,[5,7]]',
    ],
    constraints: ["BST on keys, min-heap on priorities", "Rotations maintain both properties"],
    functionName: "runTreap",
    starterCode: `function runTreap(operations) {\n  // Implement a treap\n}`,
    testCases: [
      {
        input: [[["insert", 5, 10], ["insert", 3, 5], ["insert", 7, 20], ["inorder"], ["search", 3], ["remove", 3], ["inorder"]]],
        expected: [null, null, null, [3, 5, 7], true, null, [5, 7]],
        label: "Basic treap operations",
      },
      {
        input: [[["insert", 10, 1], ["insert", 20, 2], ["insert", 5, 3], ["inorder"], ["remove", 10], ["inorder"]]],
        expected: [null, null, null, [5, 10, 20], null, [5, 20]],
        label: "Remove root node",
      },
      {
        input: [[["search", 1], ["insert", 1, 50], ["search", 1], ["remove", 1], ["search", 1]]],
        expected: [false, null, true, null, false],
        label: "Insert, search, remove",
      },
    ],
    solution: `function runTreap(operations) {
  class Node {
    constructor(key, priority) { this.key = key; this.priority = priority; this.left = null; this.right = null; }
  }
  let root = null;
  function rotateRight(node) {
    const l = node.left; node.left = l.right; l.right = node; return l;
  }
  function rotateLeft(node) {
    const r = node.right; node.right = r.left; r.left = node; return r;
  }
  function insert(node, key, priority) {
    if (!node) return new Node(key, priority);
    if (key < node.key) {
      node.left = insert(node.left, key, priority);
      if (node.left.priority < node.priority) node = rotateRight(node);
    } else if (key > node.key) {
      node.right = insert(node.right, key, priority);
      if (node.right.priority < node.priority) node = rotateLeft(node);
    }
    return node;
  }
  function remove(node, key) {
    if (!node) return null;
    if (key < node.key) node.left = remove(node.left, key);
    else if (key > node.key) node.right = remove(node.right, key);
    else {
      if (!node.left) return node.right;
      if (!node.right) return node.left;
      if (node.left.priority < node.right.priority) {
        node = rotateRight(node);
        node.right = remove(node.right, key);
      } else {
        node = rotateLeft(node);
        node.left = remove(node.left, key);
      }
    }
    return node;
  }
  function search(node, key) {
    if (!node) return false;
    if (key === node.key) return true;
    return key < node.key ? search(node.left, key) : search(node.right, key);
  }
  function inorder(node) {
    if (!node) return [];
    return [...inorder(node.left), node.key, ...inorder(node.right)];
  }
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "insert") { root = insert(root, args[0], args[1]); results.push(null); }
    else if (cmd === "search") { results.push(search(root, args[0])); }
    else if (cmd === "inorder") { results.push(inorder(root)); }
    else if (cmd === "remove") { root = remove(root, args[0]); results.push(null); }
  }
  return results;
}`,
  },
  {
    id: "design-concurrent-queue",
    title: "Design Task Scheduler Queue",
    difficulty: "20-impossible",
    category: "Design",
    description:
      "Design a task scheduler that processes tasks with cooldown. Support addTask(taskId, timestamp) adds a task to the queue (returns null), processNext(timestamp) processes the next available task (respecting cooldown) and returns its taskId or -1, setCooldown(cd) sets the cooldown period between same task types (returns null), and pendingCount() returns number of pending tasks.",
    examples: [
      'runTaskScheduler([["setCooldown",2],["addTask","A",0],["addTask","A",0],["addTask","B",0],["processNext",0],["processNext",1],["processNext",2],["processNext",3]]) => [null,null,null,null,"A","B",-1,"A"]',
    ],
    constraints: [
      "Same task type must wait cooldown units after last execution",
      "Process in FIFO order within constraints",
    ],
    functionName: "runTaskScheduler",
    starterCode: `function runTaskScheduler(operations) {\n  // Design a task scheduler with cooldown\n}`,
    testCases: [
      {
        input: [[["setCooldown", 2], ["addTask", "A", 0], ["addTask", "A", 0], ["addTask", "B", 0], ["processNext", 0], ["processNext", 1], ["processNext", 2], ["processNext", 3]]],
        expected: [null, null, null, null, "A", "B", -1, "A"],
        label: "Basic task scheduling",
      },
      {
        input: [[["setCooldown", 0], ["addTask", "X", 0], ["addTask", "X", 0], ["processNext", 0], ["processNext", 0], ["pendingCount"]]],
        expected: [null, null, null, "X", "X", 0],
        label: "Zero cooldown",
      },
      {
        input: [[["setCooldown", 3], ["addTask", "A", 0], ["addTask", "B", 0], ["addTask", "A", 0], ["processNext", 0], ["processNext", 1], ["processNext", 2], ["processNext", 4], ["pendingCount"]]],
        expected: [null, null, null, null, "A", "B", -1, "A", 0],
        label: "Cooldown blocks same task",
      },
    ],
    solution: `function runTaskScheduler(operations) {
  let cooldown = 0;
  const queue = [];
  const lastProcessed = new Map();
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "setCooldown") {
      cooldown = args[0];
      results.push(null);
    } else if (cmd === "addTask") {
      queue.push(args[0]);
      results.push(null);
    } else if (cmd === "processNext") {
      const ts = args[0];
      let found = -1;
      for (let i = 0; i < queue.length; i++) {
        const task = queue[i];
        const last = lastProcessed.get(task);
        if (last === undefined || ts - last > cooldown) {
          found = i;
          break;
        }
      }
      if (found >= 0) {
        const task = queue.splice(found, 1)[0];
        lastProcessed.set(task, ts);
        results.push(task);
      } else {
        results.push(-1);
      }
    } else if (cmd === "pendingCount") {
      results.push(queue.length);
    }
  }
  return results;
}`,
  },
  {
    id: "design-avl-tree",
    title: "AVL Tree",
    difficulty: "17-master",
    category: "Design",
    description:
      "Implement an AVL tree (self-balancing BST) supporting insert(key), search(key) returns boolean, inorder() returns sorted keys, and getHeight() returns the height of the tree. The tree must maintain the AVL property (balance factor of every node is -1, 0, or 1).",
    examples: [
      'runAVLTree([["insert",10],["insert",20],["insert",30],["getHeight"],["inorder"],["search",20]]) => [null,null,null,2,[10,20,30],true]',
    ],
    constraints: ["Self-balancing with rotations", "Height is O(log n)"],
    functionName: "runAVLTree",
    starterCode: `function runAVLTree(operations) {\n  // Implement an AVL tree\n}`,
    testCases: [
      {
        input: [[["insert", 10], ["insert", 20], ["insert", 30], ["getHeight"], ["inorder"], ["search", 20]]],
        expected: [null, null, null, 2, [10, 20, 30], true],
        label: "Left rotation balancing",
      },
      {
        input: [[["insert", 30], ["insert", 20], ["insert", 10], ["getHeight"], ["inorder"]]],
        expected: [null, null, null, 2, [10, 20, 30]],
        label: "Right rotation balancing",
      },
      {
        input: [[["insert", 5], ["insert", 3], ["insert", 7], ["insert", 2], ["insert", 4], ["insert", 6], ["insert", 8], ["getHeight"], ["inorder"]]],
        expected: [null, null, null, null, null, null, null, 3, [2, 3, 4, 5, 6, 7, 8]],
        label: "Balanced insertions",
      },
    ],
    solution: `function runAVLTree(operations) {
  class Node {
    constructor(key) { this.key = key; this.left = null; this.right = null; this.height = 1; }
  }
  let root = null;
  function height(n) { return n ? n.height : 0; }
  function updateHeight(n) { n.height = 1 + Math.max(height(n.left), height(n.right)); }
  function balance(n) { return n ? height(n.left) - height(n.right) : 0; }
  function rotateRight(y) { const x = y.left; y.left = x.right; x.right = y; updateHeight(y); updateHeight(x); return x; }
  function rotateLeft(x) { const y = x.right; x.right = y.left; y.left = x; updateHeight(x); updateHeight(y); return y; }
  function insert(node, key) {
    if (!node) return new Node(key);
    if (key < node.key) node.left = insert(node.left, key);
    else if (key > node.key) node.right = insert(node.right, key);
    else return node;
    updateHeight(node);
    const b = balance(node);
    if (b > 1 && key < node.left.key) return rotateRight(node);
    if (b < -1 && key > node.right.key) return rotateLeft(node);
    if (b > 1 && key > node.left.key) { node.left = rotateLeft(node.left); return rotateRight(node); }
    if (b < -1 && key < node.right.key) { node.right = rotateRight(node.right); return rotateLeft(node); }
    return node;
  }
  function search(node, key) {
    if (!node) return false;
    if (key === node.key) return true;
    return key < node.key ? search(node.left, key) : search(node.right, key);
  }
  function inorder(node) {
    if (!node) return [];
    return [...inorder(node.left), node.key, ...inorder(node.right)];
  }
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "insert") { root = insert(root, args[0]); results.push(null); }
    else if (cmd === "search") { results.push(search(root, args[0])); }
    else if (cmd === "inorder") { results.push(inorder(root)); }
    else if (cmd === "getHeight") { results.push(height(root)); }
  }
  return results;
}`,
  },
  {
    id: "design-event-emitter",
    title: "Design Event Emitter",
    difficulty: "7-intermediate",
    category: "Design",
    description:
      "Implement an event emitter. Support on(event, callbackId) subscribes to an event (returns null), off(event, callbackId) unsubscribes (returns null), emit(event, ...args) calls all subscribed callbacks and returns the number of callbacks called, and once(event, callbackId) subscribes for a single emission only (returns null). For testing, callbacks are identified by ID and 'called' means they exist in the subscription list.",
    examples: [
      'runEventEmitter([["on","click","cb1"],["on","click","cb2"],["emit","click"],["off","click","cb1"],["emit","click"]]) => [null,null,2,null,1]',
    ],
    constraints: ["Events are strings", "Callback IDs are unique strings"],
    functionName: "runEventEmitter",
    starterCode: `function runEventEmitter(operations) {\n  // Implement an event emitter\n}`,
    testCases: [
      {
        input: [[["on", "click", "cb1"], ["on", "click", "cb2"], ["emit", "click"], ["off", "click", "cb1"], ["emit", "click"]]],
        expected: [null, null, 2, null, 1],
        label: "Subscribe and unsubscribe",
      },
      {
        input: [[["once", "load", "cb1"], ["emit", "load"], ["emit", "load"]]],
        expected: [null, 1, 0],
        label: "Once fires only once",
      },
      {
        input: [[["emit", "nothing"], ["on", "x", "a"], ["once", "x", "b"], ["emit", "x"], ["emit", "x"]]],
        expected: [0, null, null, 2, 1],
        label: "Mixed on and once",
      },
    ],
    solution: `function runEventEmitter(operations) {
  const listeners = new Map();
  const onceSet = new Set();
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "on") {
      const [event, cbId] = args;
      if (!listeners.has(event)) listeners.set(event, []);
      listeners.get(event).push(cbId);
      results.push(null);
    } else if (cmd === "off") {
      const [event, cbId] = args;
      if (listeners.has(event)) {
        const cbs = listeners.get(event);
        const idx = cbs.indexOf(cbId);
        if (idx >= 0) cbs.splice(idx, 1);
      }
      results.push(null);
    } else if (cmd === "emit") {
      const event = args[0];
      const cbs = listeners.get(event) || [];
      const count = cbs.length;
      const toRemove = [];
      for (const cb of cbs) {
        if (onceSet.has(event + ":" + cb)) toRemove.push(cb);
      }
      for (const cb of toRemove) {
        onceSet.delete(event + ":" + cb);
        const idx = cbs.indexOf(cb);
        if (idx >= 0) cbs.splice(idx, 1);
      }
      results.push(count);
    } else if (cmd === "once") {
      const [event, cbId] = args;
      if (!listeners.has(event)) listeners.set(event, []);
      listeners.get(event).push(cbId);
      onceSet.add(event + ":" + cbId);
      results.push(null);
    }
  }
  return results;
}`,
  },
  {
    id: "design-lru-with-size",
    title: "LRU Cache with Variable Size Items",
    difficulty: "20-impossible",
    category: "Design",
    description:
      "Implement an LRU cache where items have variable sizes. Support init(totalCapacity), put(key, value, size) stores an item of given size (returns true if it fits, false if single item exceeds capacity; evicts LRU items until space is available), get(key) returns value or -1, and usedSpace() returns current total size used.",
    examples: [
      'runLRUSized([["init",10],["put",1,"a",5],["put",2,"b",3],["usedSpace"],["put",3,"c",4],["get",1],["usedSpace"]]) => [null,true,true,8,true,-1,7]',
    ],
    constraints: [
      "Evict LRU items until enough space or item too large",
      "size must be <= totalCapacity for put to succeed",
    ],
    functionName: "runLRUSized",
    starterCode: `function runLRUSized(operations) {\n  // LRU cache with variable size items\n}`,
    testCases: [
      {
        input: [[["init", 10], ["put", 1, "a", 5], ["put", 2, "b", 3], ["usedSpace"], ["put", 3, "c", 4], ["get", 1], ["usedSpace"]]],
        expected: [null, true, true, 8, true, -1, 7],
        label: "Evict to make room",
      },
      {
        input: [[["init", 5], ["put", 1, "x", 6], ["put", 2, "y", 5], ["get", 2], ["usedSpace"]]],
        expected: [null, false, true, "y", 5],
        label: "Item too large rejected",
      },
      {
        input: [[["init", 3], ["put", 1, "a", 1], ["put", 2, "b", 1], ["put", 3, "c", 1], ["get", 1], ["put", 4, "d", 2], ["get", 2], ["get", 1], ["usedSpace"]]],
        expected: [null, true, true, true, "a", true, -1, "a", 3],
        label: "Access refreshes LRU order",
      },
    ],
    solution: `function runLRUSized(operations) {
  let cap, used;
  let map, order; // order: array of keys, front = LRU
  let sizeMap;
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "init") {
      cap = args[0]; used = 0; map = new Map(); order = []; sizeMap = new Map();
      results.push(null);
    } else if (cmd === "put") {
      const [key, val, sz] = args;
      if (sz > cap) { results.push(false); continue; }
      if (map.has(key)) {
        used -= sizeMap.get(key);
        order = order.filter(k => k !== key);
      }
      while (used + sz > cap && order.length) {
        const evict = order.shift();
        used -= sizeMap.get(evict);
        map.delete(evict); sizeMap.delete(evict);
      }
      map.set(key, val); sizeMap.set(key, sz);
      order.push(key); used += sz;
      results.push(true);
    } else if (cmd === "get") {
      if (!map.has(args[0])) { results.push(-1); continue; }
      order = order.filter(k => k !== args[0]);
      order.push(args[0]);
      results.push(map.get(args[0]));
    } else if (cmd === "usedSpace") {
      results.push(used);
    }
  }
  return results;
}`,
  },
  // ═══════════════════════════════════════════════════════════
  // ADDITIONAL CHALLENGES (72-83)
  // ═══════════════════════════════════════════════════════════
  {
    id: "design-priority-queue-comparator",
    title: "Priority Queue with Custom Comparator",
    difficulty: "6-intermediate",
    category: "Design",
    description:
      "Implement a priority queue that accepts a custom comparator. Support init(type) where type is 'min' or 'max', insert(val), extract() removes and returns top priority element (or -1 if empty), peek() returns top (or -1 if empty), and size(). For 'min', smallest is top priority; for 'max', largest is top priority.",
    examples: [
      'runPQ([["init","min"],["insert",5],["insert",2],["insert",8],["peek"],["extract"],["extract"],["size"]]) => [null,null,null,null,2,2,5,1]',
    ],
    constraints: [
      "Values are integers",
      "Return -1 for extract/peek on empty queue",
    ],
    functionName: "runPQ",
    starterCode: `function runPQ(operations) {\n  // Priority queue with min/max comparator\n}`,
    testCases: [
      {
        input: [[["init", "min"], ["insert", 5], ["insert", 2], ["insert", 8], ["peek"], ["extract"], ["extract"], ["size"]]],
        expected: [null, null, null, null, 2, 2, 5, 1],
        label: "Min priority queue",
      },
      {
        input: [[["init", "max"], ["insert", 3], ["insert", 9], ["insert", 1], ["extract"], ["extract"]]],
        expected: [null, null, null, null, 9, 3],
        label: "Max priority queue",
      },
      {
        input: [[["init", "min"], ["extract"], ["peek"], ["insert", 7], ["peek"]]],
        expected: [null, -1, -1, null, 7],
        label: "Extract/peek on empty",
      },
      {
        input: [[["init", "min"], ["insert", 4], ["insert", 4], ["insert", 2], ["extract"], ["extract"], ["size"]]],
        expected: [null, null, null, null, 2, 4, 1],
        label: "Duplicate values",
      },
    ],
    solution: `function runPQ(operations) {
  let heap, cmp;
  const results = [];
  function swap(i, j) { const t = heap[i]; heap[i] = heap[j]; heap[j] = t; }
  function up(i) { while (i > 0) { const p = (i - 1) >> 1; if (cmp(heap[i], heap[p])) { swap(i, p); i = p; } else break; } }
  function down(i) { const n = heap.length; while (true) { let best = i; const l = 2*i+1, r = 2*i+2; if (l < n && cmp(heap[l], heap[best])) best = l; if (r < n && cmp(heap[r], heap[best])) best = r; if (best === i) break; swap(i, best); i = best; } }
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "init") {
      heap = [];
      cmp = args[0] === "min" ? (a, b) => a < b : (a, b) => a > b;
      results.push(null);
    } else if (cmd === "insert") {
      heap.push(args[0]); up(heap.length - 1); results.push(null);
    } else if (cmd === "extract") {
      if (!heap.length) { results.push(-1); continue; }
      const top = heap[0]; heap[0] = heap[heap.length - 1]; heap.pop();
      if (heap.length) down(0);
      results.push(top);
    } else if (cmd === "peek") {
      results.push(heap.length ? heap[0] : -1);
    } else if (cmd === "size") {
      results.push(heap.length);
    }
  }
  return results;
}`,
  },
  {
    id: "design-interval-tree",
    title: "Interval Tree",
    difficulty: "16-expert",
    category: "Design",
    description:
      "Implement an interval tree that supports adding intervals and querying for all intervals that overlap a given point. Support add(start, end) to insert an interval [start, end], query(point) returns the count of intervals containing that point, and removeAll(start, end) removes all intervals matching [start,end] exactly and returns the count removed.",
    examples: [
      'runIntervalTree([["add",1,5],["add",3,8],["query",4],["query",6],["query",0]]) => [null,null,2,1,0]',
    ],
    constraints: [
      "Intervals are inclusive [start, end]",
      "start <= end",
      "Multiple identical intervals can be added",
    ],
    functionName: "runIntervalTree",
    starterCode: `function runIntervalTree(operations) {\n  // Interval tree with add, query, removeAll\n}`,
    testCases: [
      {
        input: [[["add", 1, 5], ["add", 3, 8], ["query", 4], ["query", 6], ["query", 0]]],
        expected: [null, null, 2, 1, 0],
        label: "Basic overlapping intervals",
      },
      {
        input: [[["add", 1, 3], ["add", 1, 3], ["query", 2], ["removeAll", 1, 3], ["query", 2]]],
        expected: [null, null, 2, 2, 0],
        label: "Duplicate intervals and removeAll",
      },
      {
        input: [[["add", 0, 10], ["add", 5, 15], ["add", 10, 20], ["query", 10], ["query", 5], ["query", 15]]],
        expected: [null, null, null, 3, 2, 2],
        label: "Multiple overlapping ranges",
      },
      {
        input: [[["add", 1, 1], ["query", 1], ["query", 0], ["removeAll", 1, 1], ["query", 1]]],
        expected: [null, 1, 0, 1, 0],
        label: "Single point interval",
      },
    ],
    solution: `function runIntervalTree(operations) {
  const intervals = [];
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "add") {
      intervals.push([args[0], args[1]]);
      results.push(null);
    } else if (cmd === "query") {
      const pt = args[0];
      let count = 0;
      for (const [s, e] of intervals) { if (s <= pt && pt <= e) count++; }
      results.push(count);
    } else if (cmd === "removeAll") {
      const [s, e] = args;
      let count = 0;
      for (let i = intervals.length - 1; i >= 0; i--) {
        if (intervals[i][0] === s && intervals[i][1] === e) { intervals.splice(i, 1); count++; }
      }
      results.push(count);
    }
  }
  return results;
}`,
  },
  {
    id: "design-immutable-stack",
    title: "Immutable Persistent Stack",
    difficulty: "9-advanced",
    category: "Design",
    description:
      "Implement a persistent (immutable) stack. Support create() returns stackId 0, push(stackId, val) creates a new stack (returns new stackId) with val on top of the given stack, pop(stackId) returns [newStackId, poppedValue] where newStackId is the stack without top, peek(stackId) returns top value or -1, size(stackId) returns size. Old stacks remain unchanged.",
    examples: [
      'runPersistentStack([["create"],["push",0,10],["push",1,20],["peek",2],["pop",2],["peek",1],["size",0]]) => [0,1,2,20,[1,20],10,0]',
    ],
    constraints: [
      "Stack IDs are sequential starting from 0",
      "Each push/pop creates a new version",
      "Old versions remain accessible",
    ],
    functionName: "runPersistentStack",
    starterCode: `function runPersistentStack(operations) {\n  // Persistent immutable stack\n}`,
    testCases: [
      {
        input: [[["create"], ["push", 0, 10], ["push", 1, 20], ["peek", 2], ["pop", 2], ["peek", 1], ["size", 0]]],
        expected: [0, 1, 2, 20, [1, 20], 10, 0],
        label: "Basic persistent operations",
      },
      {
        input: [[["create"], ["push", 0, 1], ["push", 0, 2], ["peek", 1], ["peek", 2]]],
        expected: [0, 1, 2, 1, 2],
        label: "Branch from same stack",
      },
      {
        input: [[["create"], ["push", 0, 5], ["push", 1, 6], ["pop", 2], ["pop", 1], ["peek", 3], ["peek", 4]]],
        expected: [0, 1, 2, [1, 6], [0, 5], 5, -1],
        label: "Pop creates new versions",
      },
      {
        input: [[["create"], ["size", 0], ["push", 0, 42], ["size", 1], ["size", 0]]],
        expected: [0, 0, 1, 1, 0],
        label: "Size across versions",
      },
    ],
    solution: `function runPersistentStack(operations) {
  const stacks = [];
  let nextId = 0;
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "create") {
      stacks.push([]); results.push(nextId++);
    } else if (cmd === "push") {
      const newStack = [...stacks[args[0]], args[1]];
      stacks.push(newStack); results.push(nextId++);
    } else if (cmd === "pop") {
      const old = stacks[args[0]];
      if (old.length === 0) { stacks.push([]); results.push([nextId++, -1]); }
      else { const newStack = old.slice(0, -1); const val = old[old.length - 1]; stacks.push(newStack); results.push([nextId++, val]); }
    } else if (cmd === "peek") {
      const s = stacks[args[0]];
      results.push(s.length ? s[s.length - 1] : -1);
    } else if (cmd === "size") {
      results.push(stacks[args[0]].length);
    }
  }
  return results;
}`,
  },
  {
    id: "design-multi-level-queue",
    title: "Multi-Level Feedback Queue",
    difficulty: "10-advanced",
    category: "Design",
    description:
      "Implement a multi-level feedback queue with 3 priority levels (0=highest, 2=lowest). Support enqueue(val, priority) adds to the given priority level, dequeue() removes from highest priority non-empty queue, promote(val) moves first occurrence of val one level up (lower number), demote(val) moves first occurrence one level down, and peekAll() returns array of [level, val] for all items from highest to lowest.",
    examples: [
      'runMLQ([["enqueue","A",1],["enqueue","B",0],["enqueue","C",2],["dequeue"],["peekAll"]]) => [null,null,null,"B",[[1,"A"],[2,"C"]]]',
    ],
    constraints: [
      "Priority levels: 0, 1, 2",
      "dequeue returns -1 if all queues empty",
      "promote at level 0 or demote at level 2 is no-op",
    ],
    functionName: "runMLQ",
    starterCode: `function runMLQ(operations) {\n  // Multi-level feedback queue\n}`,
    testCases: [
      {
        input: [[["enqueue", "A", 1], ["enqueue", "B", 0], ["enqueue", "C", 2], ["dequeue"], ["peekAll"]]],
        expected: [null, null, null, "B", [[1, "A"], [2, "C"]]],
        label: "Basic dequeue from highest priority",
      },
      {
        input: [[["enqueue", "X", 2], ["promote", "X"], ["peekAll"], ["dequeue"]]],
        expected: [null, null, [[1, "X"]], "X"],
        label: "Promote moves up one level",
      },
      {
        input: [[["enqueue", "A", 0], ["demote", "A"], ["demote", "A"], ["demote", "A"], ["peekAll"]]],
        expected: [null, null, null, null, [[2, "A"]]],
        label: "Demote stops at level 2",
      },
      {
        input: [[["dequeue"], ["enqueue", "Z", 1], ["enqueue", "Y", 1], ["dequeue"], ["dequeue"], ["dequeue"]]],
        expected: [-1, null, null, "Z", "Y", -1],
        label: "FIFO within same level",
      },
    ],
    solution: `function runMLQ(operations) {
  const queues = [[], [], []];
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "enqueue") {
      queues[args[1]].push(args[0]); results.push(null);
    } else if (cmd === "dequeue") {
      let found = false;
      for (let i = 0; i < 3; i++) {
        if (queues[i].length) { results.push(queues[i].shift()); found = true; break; }
      }
      if (!found) results.push(-1);
    } else if (cmd === "promote") {
      for (let i = 1; i < 3; i++) {
        const idx = queues[i].indexOf(args[0]);
        if (idx !== -1) { queues[i].splice(idx, 1); queues[i - 1].push(args[0]); break; }
      }
      results.push(null);
    } else if (cmd === "demote") {
      for (let i = 0; i < 2; i++) {
        const idx = queues[i].indexOf(args[0]);
        if (idx !== -1) { queues[i].splice(idx, 1); queues[i + 1].push(args[0]); break; }
      }
      results.push(null);
    } else if (cmd === "peekAll") {
      const all = [];
      for (let i = 0; i < 3; i++) for (const v of queues[i]) all.push([i, v]);
      results.push(all);
    }
  }
  return results;
}`,
  },
  {
    id: "design-trie-count",
    title: "Trie with Count and Prefix Sum",
    difficulty: "7-intermediate",
    category: "Design",
    description:
      "Implement a Trie that tracks word counts. Support insert(word) adds a word (can be inserted multiple times), count(word) returns how many times that exact word was inserted, prefixCount(prefix) returns total count of all words starting with prefix, and remove(word) removes one occurrence (returns true if found, false otherwise).",
    examples: [
      'runTrieCount([["insert","apple"],["insert","apple"],["count","apple"],["prefixCount","app"],["remove","apple"],["count","apple"]]) => [null,null,2,2,true,1]',
    ],
    constraints: [
      "Words consist of lowercase English letters",
      "1 <= word.length <= 100",
    ],
    functionName: "runTrieCount",
    starterCode: `function runTrieCount(operations) {\n  // Trie with word counting\n}`,
    testCases: [
      {
        input: [[["insert", "apple"], ["insert", "apple"], ["count", "apple"], ["prefixCount", "app"], ["remove", "apple"], ["count", "apple"]]],
        expected: [null, null, 2, 2, true, 1],
        label: "Insert, count, remove",
      },
      {
        input: [[["insert", "app"], ["insert", "apple"], ["insert", "application"], ["prefixCount", "app"], ["prefixCount", "apple"], ["count", "ap"]]],
        expected: [null, null, null, 3, 1, 0],
        label: "Prefix counting",
      },
      {
        input: [[["remove", "missing"], ["count", "missing"], ["insert", "a"], ["count", "a"], ["remove", "a"], ["count", "a"]]],
        expected: [false, 0, null, 1, true, 0],
        label: "Remove nonexistent and single",
      },
      {
        input: [[["insert", "ab"], ["insert", "abc"], ["prefixCount", "a"], ["prefixCount", "ab"], ["prefixCount", "abc"], ["prefixCount", "abcd"]]],
        expected: [null, null, 2, 2, 1, 0],
        label: "Nested prefix counts",
      },
    ],
    solution: `function runTrieCount(operations) {
  const root = { children: {}, count: 0, prefixCount: 0 };
  const results = [];
  function getNode(word) {
    let node = root;
    for (const ch of word) { if (!node.children[ch]) return null; node = node.children[ch]; }
    return node;
  }
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "insert") {
      let node = root;
      for (const ch of args[0]) {
        if (!node.children[ch]) node.children[ch] = { children: {}, count: 0, prefixCount: 0 };
        node = node.children[ch]; node.prefixCount++;
      }
      node.count++;
      results.push(null);
    } else if (cmd === "count") {
      const node = getNode(args[0]);
      results.push(node ? node.count : 0);
    } else if (cmd === "prefixCount") {
      const node = getNode(args[0]);
      results.push(node ? node.prefixCount : 0);
    } else if (cmd === "remove") {
      const node = getNode(args[0]);
      if (!node || node.count === 0) { results.push(false); continue; }
      node.count--;
      let n = root;
      for (const ch of args[0]) { n = n.children[ch]; n.prefixCount--; }
      results.push(true);
    }
  }
  return results;
}`,
  },
  {
    id: "design-bounded-blocking-queue",
    title: "Bounded Blocking Queue Simulation",
    difficulty: "11-advanced",
    category: "Design",
    description:
      "Simulate a bounded blocking queue. Support init(capacity), enqueue(val) adds val if not full (returns true) or returns false if full, dequeue() removes and returns front element or -1 if empty, isFull() and isEmpty() return booleans, and peek() returns front without removing or -1 if empty.",
    examples: [
      'runBBQ([["init",2],["enqueue",1],["enqueue",2],["isFull"],["enqueue",3],["dequeue"],["enqueue",3],["peek"]]) => [null,true,true,true,false,1,true,2]',
    ],
    constraints: [
      "1 <= capacity <= 1000",
      "Values are integers",
    ],
    functionName: "runBBQ",
    starterCode: `function runBBQ(operations) {\n  // Bounded blocking queue simulation\n}`,
    testCases: [
      {
        input: [[["init", 2], ["enqueue", 1], ["enqueue", 2], ["isFull"], ["enqueue", 3], ["dequeue"], ["enqueue", 3], ["peek"]]],
        expected: [null, true, true, true, false, 1, true, 2],
        label: "Full queue rejects enqueue",
      },
      {
        input: [[["init", 1], ["isEmpty"], ["dequeue"], ["enqueue", 5], ["isEmpty"], ["isFull"], ["dequeue"], ["isEmpty"]]],
        expected: [null, true, -1, true, false, true, 5, true],
        label: "Capacity 1 queue",
      },
      {
        input: [[["init", 3], ["enqueue", 10], ["enqueue", 20], ["peek"], ["dequeue"], ["peek"], ["dequeue"], ["peek"]]],
        expected: [null, true, true, 10, 10, 20, 20, -1],
        label: "FIFO order and peek",
      },
      {
        input: [[["init", 2], ["enqueue", 1], ["enqueue", 2], ["dequeue"], ["enqueue", 3], ["enqueue", 4], ["isFull"], ["dequeue"], ["dequeue"]]],
        expected: [null, true, true, 1, true, true, true, 2, 3],
        label: "Wrap around usage",
      },
    ],
    solution: `function runBBQ(operations) {
  let queue, cap;
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "init") { cap = args[0]; queue = []; results.push(null); }
    else if (cmd === "enqueue") {
      if (queue.length >= cap) results.push(false);
      else { queue.push(args[0]); results.push(true); }
    } else if (cmd === "dequeue") {
      results.push(queue.length ? queue.shift() : -1);
    } else if (cmd === "isFull") { results.push(queue.length >= cap); }
    else if (cmd === "isEmpty") { results.push(queue.length === 0); }
    else if (cmd === "peek") { results.push(queue.length ? queue[0] : -1); }
  }
  return results;
}`,
  },
  {
    id: "design-ordered-set",
    title: "Ordered Set with Rank",
    difficulty: "13-expert",
    category: "Design",
    description:
      "Implement an ordered set (no duplicates) that supports rank queries. Support add(val) returns true if added (false if already exists), remove(val) returns true if removed, contains(val) returns boolean, rank(val) returns 0-based position in sorted order (-1 if not found), and getByRank(k) returns element at rank k (-1 if out of bounds).",
    examples: [
      'runOrderedSet([["add",5],["add",3],["add",8],["rank",5],["getByRank",0],["getByRank",2]]) => [true,true,true,1,3,8]',
    ],
    constraints: [
      "Values are integers",
      "No duplicates allowed",
    ],
    functionName: "runOrderedSet",
    starterCode: `function runOrderedSet(operations) {\n  // Ordered set with rank queries\n}`,
    testCases: [
      {
        input: [[["add", 5], ["add", 3], ["add", 8], ["rank", 5], ["getByRank", 0], ["getByRank", 2]]],
        expected: [true, true, true, 1, 3, 8],
        label: "Basic add and rank",
      },
      {
        input: [[["add", 1], ["add", 1], ["add", 2], ["remove", 1], ["rank", 2], ["contains", 1]]],
        expected: [true, false, true, true, 0, false],
        label: "No duplicates, remove",
      },
      {
        input: [[["add", 10], ["add", 20], ["add", 15], ["getByRank", 1], ["rank", 10], ["rank", 99]]],
        expected: [true, true, true, 15, 0, -1],
        label: "Rank of missing element",
      },
      {
        input: [[["getByRank", 0], ["add", 42], ["getByRank", 0], ["getByRank", 1], ["remove", 42], ["getByRank", 0]]],
        expected: [-1, true, 42, -1, true, -1],
        label: "Edge cases with single element",
      },
    ],
    solution: `function runOrderedSet(operations) {
  const set = [];
  const results = [];
  function findIdx(val) {
    let lo = 0, hi = set.length;
    while (lo < hi) { const mid = (lo + hi) >> 1; if (set[mid] < val) lo = mid + 1; else hi = mid; }
    return lo;
  }
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "add") {
      const idx = findIdx(args[0]);
      if (idx < set.length && set[idx] === args[0]) { results.push(false); }
      else { set.splice(idx, 0, args[0]); results.push(true); }
    } else if (cmd === "remove") {
      const idx = findIdx(args[0]);
      if (idx < set.length && set[idx] === args[0]) { set.splice(idx, 1); results.push(true); }
      else results.push(false);
    } else if (cmd === "contains") {
      const idx = findIdx(args[0]);
      results.push(idx < set.length && set[idx] === args[0]);
    } else if (cmd === "rank") {
      const idx = findIdx(args[0]);
      results.push(idx < set.length && set[idx] === args[0] ? idx : -1);
    } else if (cmd === "getByRank") {
      results.push(args[0] >= 0 && args[0] < set.length ? set[args[0]] : -1);
    }
  }
  return results;
}`,
  },
  {
    id: "design-undo-redo-stack",
    title: "Undo/Redo Stack",
    difficulty: "5-intermediate",
    category: "Design",
    description:
      "Implement an undo/redo text editor state manager. Support type(text) appends text to current content, undo() reverts the last action (returns true if possible, false if nothing to undo), redo() reapplies the last undone action (returns true if possible, false if nothing to redo), and get() returns the current content string. Typing after an undo clears the redo stack.",
    examples: [
      'runUndoRedo([["type","hello"],["type"," world"],["get"],["undo"],["get"],["redo"],["get"]]) => [null,null,"hello world",true,"hello",true,"hello world"]',
    ],
    constraints: [
      "Initial content is empty string",
      "type always appends to current content",
    ],
    functionName: "runUndoRedo",
    starterCode: `function runUndoRedo(operations) {\n  // Undo/redo stack for text editor\n}`,
    testCases: [
      {
        input: [[["type", "hello"], ["type", " world"], ["get"], ["undo"], ["get"], ["redo"], ["get"]]],
        expected: [null, null, "hello world", true, "hello", true, "hello world"],
        label: "Basic undo/redo",
      },
      {
        input: [[["undo"], ["redo"], ["type", "a"], ["undo"], ["undo"], ["get"]]],
        expected: [false, false, null, true, false, ""],
        label: "Undo/redo on empty",
      },
      {
        input: [[["type", "a"], ["type", "b"], ["undo"], ["type", "c"], ["redo"], ["get"]]],
        expected: [null, null, true, null, false, "ac"],
        label: "Type after undo clears redo",
      },
      {
        input: [[["type", "x"], ["type", "y"], ["type", "z"], ["undo"], ["undo"], ["redo"], ["get"]]],
        expected: [null, null, null, true, true, true, "xy"],
        label: "Multiple undo then redo",
      },
    ],
    solution: `function runUndoRedo(operations) {
  const history = [""];
  let current = 0;
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "type") {
      const newContent = history[current] + args[0];
      history.splice(current + 1);
      history.push(newContent);
      current++;
      results.push(null);
    } else if (cmd === "undo") {
      if (current > 0) { current--; results.push(true); }
      else results.push(false);
    } else if (cmd === "redo") {
      if (current < history.length - 1) { current++; results.push(true); }
      else results.push(false);
    } else if (cmd === "get") {
      results.push(history[current]);
    }
  }
  return results;
}`,
  },
  {
    id: "design-double-ended-pq",
    title: "Double-Ended Priority Queue",
    difficulty: "15-expert",
    category: "Design",
    description:
      "Implement a double-ended priority queue supporting both min and max extraction. Support insert(val), extractMin() returns and removes minimum (or -1 if empty), extractMax() returns and removes maximum (or -1 if empty), peekMin() and peekMax() return without removing (or -1 if empty), and size().",
    examples: [
      'runDEPQ([["insert",5],["insert",2],["insert",8],["peekMin"],["peekMax"],["extractMin"],["extractMax"],["size"]]) => [null,null,null,2,8,2,8,1]',
    ],
    constraints: [
      "Values are integers",
      "Return -1 for operations on empty queue",
    ],
    functionName: "runDEPQ",
    starterCode: `function runDEPQ(operations) {\n  // Double-ended priority queue\n}`,
    testCases: [
      {
        input: [[["insert", 5], ["insert", 2], ["insert", 8], ["peekMin"], ["peekMax"], ["extractMin"], ["extractMax"], ["size"]]],
        expected: [null, null, null, 2, 8, 2, 8, 1],
        label: "Basic min/max extraction",
      },
      {
        input: [[["extractMin"], ["extractMax"], ["insert", 3], ["extractMin"], ["extractMax"]]],
        expected: [-1, -1, null, 3, -1],
        label: "Empty queue operations",
      },
      {
        input: [[["insert", 1], ["insert", 1], ["insert", 1], ["extractMin"], ["extractMax"], ["size"]]],
        expected: [null, null, null, 1, 1, 1],
        label: "Duplicate values",
      },
      {
        input: [[["insert", 10], ["insert", 3], ["insert", 7], ["insert", 1], ["extractMax"], ["extractMin"], ["peekMin"], ["peekMax"]]],
        expected: [null, null, null, null, 10, 1, 3, 7],
        label: "Alternating min/max",
      },
      {
        input: [[["insert", 42], ["peekMin"], ["peekMax"], ["extractMin"], ["size"]]],
        expected: [null, 42, 42, 42, 0],
        label: "Single element is both min and max",
      },
    ],
    solution: `function runDEPQ(operations) {
  const data = [];
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "insert") {
      data.push(args[0]); data.sort((a, b) => a - b); results.push(null);
    } else if (cmd === "extractMin") {
      results.push(data.length ? data.shift() : -1);
    } else if (cmd === "extractMax") {
      results.push(data.length ? data.pop() : -1);
    } else if (cmd === "peekMin") {
      results.push(data.length ? data[0] : -1);
    } else if (cmd === "peekMax") {
      results.push(data.length ? data[data.length - 1] : -1);
    } else if (cmd === "size") {
      results.push(data.length);
    }
  }
  return results;
}`,
  },
  {
    id: "design-rope-concat-split",
    title: "Rope: Concat and Split",
    difficulty: "18-master",
    category: "Design",
    description:
      "Implement a simplified rope data structure for string manipulation. Support init(str) initializes with a string, charAt(i) returns character at index, concat(str) appends string, split(i) splits at index i keeping [0,i) in current and returns the rest as a string, length() returns total length, and toString() returns the full string.",
    examples: [
      'runRopeCS([["init","hello"],["concat"," world"],["charAt",6],["length"],["split",5],["toString"]]) => [null,null,"w",11,"world","hello "]',
    ],
    constraints: [
      "0 <= i < length for charAt",
      "0 <= i <= length for split",
    ],
    functionName: "runRopeCS",
    starterCode: `function runRopeCS(operations) {\n  // Rope with concat and split\n}`,
    testCases: [
      {
        input: [[["init", "hello"], ["concat", " world"], ["charAt", 6], ["length"], ["split", 5], ["toString"]]],
        expected: [null, null, "w", 11, " world", "hello"],
        label: "Basic concat, charAt, split",
      },
      {
        input: [[["init", "abcdef"], ["split", 3], ["toString"], ["length"]]],
        expected: [null, "def", "abc", 3],
        label: "Split in middle",
      },
      {
        input: [[["init", ""], ["length"], ["concat", "test"], ["length"], ["charAt", 0], ["toString"]]],
        expected: [null, 0, null, 4, "t", "test"],
        label: "Init empty then concat",
      },
      {
        input: [[["init", "abcde"], ["split", 0], ["toString"], ["length"]]],
        expected: [null, "abcde", "", 0],
        label: "Split at 0 returns all",
      },
      {
        input: [[["init", "xyz"], ["split", 3], ["toString"], ["concat", "abc"], ["toString"]]],
        expected: [null, "", "xyz", null, "xyzabc"],
        label: "Split at end returns empty",
      },
    ],
    solution: `function runRopeCS(operations) {
  let str = "";
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "init") { str = args[0]; results.push(null); }
    else if (cmd === "charAt") { results.push(str[args[0]]); }
    else if (cmd === "concat") { str += args[0]; results.push(null); }
    else if (cmd === "split") {
      const rest = str.slice(args[0]);
      str = str.slice(0, args[0]);
      results.push(rest);
    } else if (cmd === "length") { results.push(str.length); }
    else if (cmd === "toString") { results.push(str); }
  }
  return results;
}`,
  },
  {
    id: "design-hash-map-chaining",
    title: "Hash Map with Chaining",
    difficulty: "8-intermediate",
    category: "Design",
    description:
      "Implement a hash map using separate chaining with a fixed number of buckets. Support init(numBuckets), put(key, value) inserts or updates, get(key) returns value or -1, remove(key) returns true/false, bucketSize(i) returns number of entries in bucket i, and keys() returns all keys in bucket order.",
    examples: [
      'runHashChain([["init",4],["put","a",1],["put","b",2],["get","a"],["remove","a"],["get","a"]]) => [null,null,null,1,true,-1]',
    ],
    constraints: [
      "Use simple hash: sum of char codes mod numBuckets",
      "Keys are strings, values are integers",
    ],
    functionName: "runHashChain",
    starterCode: `function runHashChain(operations) {\n  // Hash map with separate chaining\n}`,
    testCases: [
      {
        input: [[["init", 4], ["put", "a", 1], ["put", "b", 2], ["get", "a"], ["remove", "a"], ["get", "a"]]],
        expected: [null, null, null, 1, true, -1],
        label: "Basic put/get/remove",
      },
      {
        input: [[["init", 2], ["put", "a", 1], ["put", "c", 2], ["put", "e", 3], ["bucketSize", 0], ["bucketSize", 1]]],
        expected: [null, null, null, null, 1, 2],
        label: "Bucket distribution (97%2=1,99%2=1,101%2=1 => depends on hash)",
      },
      {
        input: [[["init", 3], ["put", "x", 10], ["put", "x", 20], ["get", "x"], ["remove", "y"]]],
        expected: [null, null, null, 20, false],
        label: "Update existing key",
      },
      {
        input: [[["init", 2], ["put", "ab", 1], ["put", "ba", 2], ["get", "ab"], ["get", "ba"]]],
        expected: [null, null, null, 1, 2],
        label: "Same hash different keys",
      },
    ],
    solution: `function runHashChain(operations) {
  let buckets;
  const results = [];
  function hash(key) {
    let h = 0; for (const ch of key) h += ch.charCodeAt(0);
    return h % buckets.length;
  }
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "init") {
      buckets = Array.from({ length: args[0] }, () => []);
      results.push(null);
    } else if (cmd === "put") {
      const idx = hash(args[0]);
      const entry = buckets[idx].find(e => e[0] === args[0]);
      if (entry) entry[1] = args[1];
      else buckets[idx].push([args[0], args[1]]);
      results.push(null);
    } else if (cmd === "get") {
      const idx = hash(args[0]);
      const entry = buckets[idx].find(e => e[0] === args[0]);
      results.push(entry ? entry[1] : -1);
    } else if (cmd === "remove") {
      const idx = hash(args[0]);
      const i = buckets[idx].findIndex(e => e[0] === args[0]);
      if (i !== -1) { buckets[idx].splice(i, 1); results.push(true); }
      else results.push(false);
    } else if (cmd === "bucketSize") {
      results.push(buckets[args[0]].length);
    } else if (cmd === "keys") {
      const allKeys = [];
      for (const b of buckets) for (const e of b) allKeys.push(e[0]);
      results.push(allKeys);
    }
  }
  return results;
}`,
  },
  {
    id: "design-van-emde-boas-simple",
    title: "Van Emde Boas Set (Simplified)",
    difficulty: "19-impossible",
    category: "Design",
    description:
      "Implement a simplified Van Emde Boas-like set for integers in [0, u). Support init(u) where u is universe size, insert(x) adds element, delete(x) removes element, member(x) returns boolean, min() returns minimum element or -1, max() returns maximum or -1, successor(x) returns smallest element > x or -1, and predecessor(x) returns largest element < x or -1.",
    examples: [
      'runVEB([["init",16],["insert",3],["insert",7],["insert",12],["min"],["max"],["successor",3],["predecessor",12]]) => [null,null,null,null,3,12,7,7]',
    ],
    constraints: [
      "0 <= x < u",
      "u >= 1",
      "Use a sorted set or bitset internally",
    ],
    functionName: "runVEB",
    starterCode: `function runVEB(operations) {\n  // Simplified Van Emde Boas set\n}`,
    testCases: [
      {
        input: [[["init", 16], ["insert", 3], ["insert", 7], ["insert", 12], ["min"], ["max"], ["successor", 3], ["predecessor", 12]]],
        expected: [null, null, null, null, 3, 12, 7, 7],
        label: "Basic operations",
      },
      {
        input: [[["init", 8], ["min"], ["max"], ["insert", 5], ["min"], ["max"], ["delete", 5], ["min"]]],
        expected: [null, -1, -1, null, 5, 5, null, -1],
        label: "Empty set edge cases",
      },
      {
        input: [[["init", 10], ["insert", 0], ["insert", 9], ["successor", 0], ["predecessor", 9], ["successor", 9], ["predecessor", 0]]],
        expected: [null, null, null, 9, 0, -1, -1],
        label: "Boundary successor/predecessor",
      },
      {
        input: [[["init", 5], ["insert", 1], ["insert", 3], ["member", 1], ["member", 2], ["delete", 1], ["member", 1], ["successor", 0]]],
        expected: [null, null, null, true, false, null, false, 3],
        label: "Member and delete",
      },
      {
        input: [[["init", 20], ["insert", 5], ["insert", 10], ["insert", 15], ["successor", 5], ["successor", 10], ["predecessor", 15], ["predecessor", 10]]],
        expected: [null, null, null, null, 10, 15, 10, 5],
        label: "Chain of successors/predecessors",
      },
    ],
    solution: `function runVEB(operations) {
  let data;
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "init") { data = new Set(); results.push(null); }
    else if (cmd === "insert") { data.add(args[0]); results.push(null); }
    else if (cmd === "delete") { data.delete(args[0]); results.push(null); }
    else if (cmd === "member") { results.push(data.has(args[0])); }
    else if (cmd === "min") {
      results.push(data.size ? Math.min(...data) : -1);
    } else if (cmd === "max") {
      results.push(data.size ? Math.max(...data) : -1);
    } else if (cmd === "successor") {
      const sorted = [...data].filter(v => v > args[0]).sort((a, b) => a - b);
      results.push(sorted.length ? sorted[0] : -1);
    } else if (cmd === "predecessor") {
      const sorted = [...data].filter(v => v < args[0]).sort((a, b) => b - a);
      results.push(sorted.length ? sorted[0] : -1);
    }
  }
  return results;
}`,
  },
  {
    id: "design-fibonacci-heap-simple",
    title: "Fibonacci Heap (Simplified)",
    difficulty: "20-impossible",
    category: "Design",
    description:
      "Implement a simplified Fibonacci heap supporting insert, extractMin, decreaseKey, and merge. Support insert(id, key) inserts element, extractMin() returns [id, key] of minimum or [-1,-1], decreaseKey(id, newKey) decreases key of element (returns true if valid, false if newKey >= old key or id not found), getMin() returns [id, key] or [-1,-1], and size().",
    examples: [
      'runFibHeap([["insert",1,10],["insert",2,5],["getMin"],["decreaseKey",1,3],["getMin"],["extractMin"]]) => [null,null,[2,5],true,[1,3],[1,3]]',
    ],
    constraints: [
      "IDs are unique positive integers",
      "Keys are integers",
      "decreaseKey must strictly decrease",
    ],
    functionName: "runFibHeap",
    starterCode: `function runFibHeap(operations) {\n  // Simplified Fibonacci heap\n}`,
    testCases: [
      {
        input: [[["insert", 1, 10], ["insert", 2, 5], ["getMin"], ["decreaseKey", 1, 3], ["getMin"], ["extractMin"]]],
        expected: [null, null, [2, 5], true, [1, 3], [1, 3]],
        label: "Insert, decreaseKey, extractMin",
      },
      {
        input: [[["extractMin"], ["getMin"], ["insert", 1, 7], ["size"], ["extractMin"], ["size"]]],
        expected: [[-1, -1], [-1, -1], null, 1, [1, 7], 0],
        label: "Empty heap operations",
      },
      {
        input: [[["insert", 1, 5], ["insert", 2, 3], ["insert", 3, 8], ["extractMin"], ["extractMin"], ["extractMin"]]],
        expected: [null, null, null, [2, 3], [1, 5], [3, 8]],
        label: "Extract all in order",
      },
      {
        input: [[["insert", 1, 10], ["decreaseKey", 1, 15], ["decreaseKey", 2, 1], ["decreaseKey", 1, 5], ["getMin"]]],
        expected: [null, false, false, true, [1, 5]],
        label: "Invalid decreaseKey cases",
      },
      {
        input: [[["insert", 10, 100], ["insert", 20, 200], ["insert", 30, 50], ["decreaseKey", 20, 1], ["extractMin"], ["extractMin"]]],
        expected: [null, null, null, true, [20, 1], [30, 50]],
        label: "Decrease then extract",
      },
    ],
    solution: `function runFibHeap(operations) {
  const map = new Map();
  const results = [];
  for (const op of operations) {
    const [cmd, ...args] = op;
    if (cmd === "insert") {
      map.set(args[0], args[1]); results.push(null);
    } else if (cmd === "extractMin") {
      if (!map.size) { results.push([-1, -1]); continue; }
      let minId = -1, minKey = Infinity;
      for (const [id, key] of map) { if (key < minKey || (key === minKey && id < minId)) { minId = id; minKey = key; } }
      map.delete(minId);
      results.push([minId, minKey]);
    } else if (cmd === "getMin") {
      if (!map.size) { results.push([-1, -1]); continue; }
      let minId = -1, minKey = Infinity;
      for (const [id, key] of map) { if (key < minKey || (key === minKey && id < minId)) { minId = id; minKey = key; } }
      results.push([minId, minKey]);
    } else if (cmd === "decreaseKey") {
      if (!map.has(args[0]) || args[1] >= map.get(args[0])) { results.push(false); continue; }
      map.set(args[0], args[1]); results.push(true);
    } else if (cmd === "size") {
      results.push(map.size);
    }
  }
  return results;
}`,
  },
];
