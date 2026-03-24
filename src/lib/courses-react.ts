import type { Challenge } from "./challenges";

export const reactChallenges: Challenge[] = [
  // ══════════════════════════════════════════════════════
  // LEVEL 1-2: JSX to JS Transform & Virtual DOM Nodes
  // ══════════════════════════════════════════════════════

  // ── Level 1 ──
  {
    id: "react-create-element",
    title: "Implement createElement",
    difficulty: "1-beginner",
    category: "React",
    description:
      "Implement a `createElement` function that simulates what JSX compiles to. It takes a type (string), props (object or null), and any number of children. Return a virtual DOM object with shape { type, props } where props includes a `children` array.",
    examples: [
      'createElement("div", null) => { type: "div", props: { children: [] } }',
      'createElement("h1", { id: "title" }, "Hello") => { type: "h1", props: { id: "title", children: ["Hello"] } }',
    ],
    constraints: [
      "props may be null — treat as empty object",
      "Children can be strings, numbers, or other vDOM nodes",
      "Flatten nested children arrays",
    ],
    functionName: "createElement",
    starterCode: `function createElement(type, props, ...children) {\n  // Your code here\n}`,
    testCases: [
      { input: ["div", null], expected: { type: "div", props: { children: [] } }, label: "simple div no props" },
      { input: ["h1", { id: "title" }, "Hello"], expected: { type: "h1", props: { id: "title", children: ["Hello"] } }, label: "element with prop and text child" },
      { input: ["span", null, "a", "b"], expected: { type: "span", props: { children: ["a", "b"] } }, label: "multiple text children" },
      { input: ["p", { className: "text" }], expected: { type: "p", props: { className: "text", children: [] } }, label: "props but no children" },
    ],
    solution: `function createElement(type, props, ...children) {
  return {
    type,
    props: {
      ...(props || {}),
      children: children.flat(),
    },
  };
}`,
  },
  {
    id: "react-jsx-to-js",
    title: "JSX Expression Transformer",
    difficulty: "1-beginner",
    category: "React",
    description:
      "Given a simplified JSX-like descriptor object { tag, attrs, content }, convert it into a createElement call result (vDOM node). attrs is an object of attributes, content is a string or array of child descriptors.",
    examples: [
      'jsxToVdom({ tag: "div", attrs: {}, content: "hi" }) => { type: "div", props: { children: ["hi"] } }',
    ],
    constraints: [
      "content can be a string or an array of child descriptors",
      "Recursively transform child descriptors",
    ],
    functionName: "jsxToVdom",
    starterCode: `function jsxToVdom(jsx) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ tag: "div", attrs: {}, content: "hello" }], expected: { type: "div", props: { children: ["hello"] } }, label: "simple text content" },
      { input: [{ tag: "span", attrs: { id: "x" }, content: "text" }], expected: { type: "span", props: { id: "x", children: ["text"] } }, label: "with attributes" },
      { input: [{ tag: "div", attrs: {}, content: [{ tag: "span", attrs: {}, content: "child" }] }], expected: { type: "div", props: { children: [{ type: "span", props: { children: ["child"] } }] } }, label: "nested children" },
    ],
    solution: `function jsxToVdom(jsx) {
  const children = Array.isArray(jsx.content)
    ? jsx.content.map(c => typeof c === 'string' ? c : jsxToVdom(c))
    : [jsx.content];
  return { type: jsx.tag, props: { ...jsx.attrs, children } };
}`,
  },
  {
    id: "react-text-node",
    title: "Create Text VNode",
    difficulty: "1-beginner",
    category: "React",
    description:
      "Implement `createTextNode` that wraps a primitive value (string or number) into a virtual DOM text node with shape { type: 'TEXT_ELEMENT', props: { nodeValue, children: [] } }.",
    examples: [
      'createTextNode("Hello") => { type: "TEXT_ELEMENT", props: { nodeValue: "Hello", children: [] } }',
    ],
    constraints: [
      "Must handle strings and numbers",
    ],
    functionName: "createTextNode",
    starterCode: `function createTextNode(text) {\n  // Your code here\n}`,
    testCases: [
      { input: ["Hello"], expected: { type: "TEXT_ELEMENT", props: { nodeValue: "Hello", children: [] } }, label: "string text" },
      { input: [42], expected: { type: "TEXT_ELEMENT", props: { nodeValue: 42, children: [] } }, label: "number text" },
      { input: [""], expected: { type: "TEXT_ELEMENT", props: { nodeValue: "", children: [] } }, label: "empty string" },
    ],
    solution: `function createTextNode(text) {
  return { type: "TEXT_ELEMENT", props: { nodeValue: text, children: [] } };
}`,
  },
  {
    id: "react-normalize-children",
    title: "Normalize Children",
    difficulty: "1-beginner",
    category: "React",
    description:
      "Implement `normalizeChildren` that takes a children array that may contain strings, numbers, booleans, null, undefined, and vDOM nodes. Filter out null/undefined/boolean values and wrap raw strings/numbers into text nodes ({ type: 'TEXT_ELEMENT', props: { nodeValue, children: [] } }).",
    examples: [
      'normalizeChildren(["hi", null, 42]) => [textNode("hi"), textNode(42)]',
    ],
    constraints: [
      "Remove null, undefined, and boolean values",
      "Wrap strings and numbers as TEXT_ELEMENT nodes",
      "Leave objects (vDOM nodes) unchanged",
    ],
    functionName: "normalizeChildren",
    starterCode: `function normalizeChildren(children) {\n  // Your code here\n}`,
    testCases: [
      { input: [["hi", null, 42]], expected: [{ type: "TEXT_ELEMENT", props: { nodeValue: "hi", children: [] } }, { type: "TEXT_ELEMENT", props: { nodeValue: 42, children: [] } }], label: "filter nulls, wrap primitives" },
      { input: [[true, false, "ok"]], expected: [{ type: "TEXT_ELEMENT", props: { nodeValue: "ok", children: [] } }], label: "filter booleans" },
      { input: [[{ type: "div", props: { children: [] } }]], expected: [{ type: "div", props: { children: [] } }], label: "keep vDOM nodes" },
      { input: [[]], expected: [], label: "empty array" },
    ],
    solution: `function normalizeChildren(children) {
  return children
    .filter(c => c !== null && c !== undefined && typeof c !== 'boolean')
    .map(c => (typeof c === 'string' || typeof c === 'number')
      ? { type: 'TEXT_ELEMENT', props: { nodeValue: c, children: [] } }
      : c
    );
}`,
  },

  // ── Level 2 ──
  {
    id: "react-vdom-tree",
    title: "Build VDom Tree",
    difficulty: "2-novice",
    category: "React",
    description:
      "Given a nested description array like ['div', {id:'root'}, ['span', {}, 'hello']], build a vDOM tree. First element is tag, second is props, rest are children. String children remain strings.",
    examples: [
      "buildVdom(['div', {}, 'hi']) => { type: 'div', props: { children: ['hi'] } }",
    ],
    constraints: [
      "Recursively process array children",
      "String children stay as strings",
    ],
    functionName: "buildVdom",
    starterCode: `function buildVdom(desc) {\n  // Your code here\n}`,
    testCases: [
      { input: [["div", {}, "hi"]], expected: { type: "div", props: { children: ["hi"] } }, label: "simple" },
      { input: [["div", { id: "root" }, ["span", {}, "hello"]]], expected: { type: "div", props: { id: "root", children: [{ type: "span", props: { children: ["hello"] } }] } }, label: "nested" },
      { input: [["ul", {}, ["li", {}, "a"], ["li", {}, "b"]]], expected: { type: "ul", props: { children: [{ type: "li", props: { children: ["a"] } }, { type: "li", props: { children: ["b"] } }] } }, label: "sibling children" },
    ],
    solution: `function buildVdom(desc) {
  if (typeof desc === 'string') return desc;
  const [type, props, ...children] = desc;
  return {
    type,
    props: {
      ...props,
      children: children.map(c => Array.isArray(c) ? buildVdom(c) : c),
    },
  };
}`,
  },
  {
    id: "react-flatten-vdom",
    title: "Flatten VDom to Tag List",
    difficulty: "2-novice",
    category: "React",
    description:
      "Given a vDOM tree (with type and props.children), return a flat array of all element type names in depth-first order. Skip text children (strings).",
    examples: [
      'flattenTags({type:"div",props:{children:[{type:"span",props:{children:["hi"]}}]}}) => ["div","span"]',
    ],
    constraints: [
      "DFS order",
      "Skip string children",
    ],
    functionName: "flattenTags",
    starterCode: `function flattenTags(vdom) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ type: "div", props: { children: [] } }], expected: ["div"], label: "single node" },
      { input: [{ type: "div", props: { children: [{ type: "span", props: { children: ["text"] } }] } }], expected: ["div", "span"], label: "parent + child" },
      { input: [{ type: "ul", props: { children: [{ type: "li", props: { children: ["a"] } }, { type: "li", props: { children: ["b"] } }] } }], expected: ["ul", "li", "li"], label: "multiple children" },
    ],
    solution: `function flattenTags(vdom) {
  if (typeof vdom === 'string') return [];
  const result = [vdom.type];
  for (const child of vdom.props.children) {
    result.push(...flattenTags(child));
  }
  return result;
}`,
  },
  {
    id: "react-count-nodes",
    title: "Count VDom Nodes",
    difficulty: "2-novice",
    category: "React",
    description:
      "Given a vDOM tree, count the total number of element nodes (not text nodes). A text child (string) does not count.",
    examples: [
      'countNodes({type:"div",props:{children:[{type:"span",props:{children:["x"]}}]}}) => 2',
    ],
    constraints: [
      "Strings are not counted as nodes",
    ],
    functionName: "countNodes",
    starterCode: `function countNodes(vdom) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ type: "div", props: { children: [] } }], expected: 1, label: "single" },
      { input: [{ type: "div", props: { children: [{ type: "p", props: { children: ["hi"] } }] } }], expected: 2, label: "two nodes" },
      { input: [{ type: "div", props: { children: [{ type: "ul", props: { children: [{ type: "li", props: { children: [] } }, { type: "li", props: { children: [] } }] } }] } }], expected: 4, label: "nested tree" },
    ],
    solution: `function countNodes(vdom) {
  if (typeof vdom === 'string') return 0;
  let count = 1;
  for (const child of vdom.props.children) {
    count += countNodes(child);
  }
  return count;
}`,
  },
  {
    id: "react-extract-props",
    title: "Extract All Props from VDom",
    difficulty: "2-novice",
    category: "React",
    description:
      "Given a vDOM tree, collect all unique prop keys used across all elements (excluding 'children'). Return them sorted alphabetically.",
    examples: [
      'extractProps({type:"div",props:{id:"a",children:[{type:"span",props:{className:"b",children:[]}}]}}) => ["className","id"]',
    ],
    constraints: [
      "Exclude 'children' key",
      "Return sorted unique keys",
    ],
    functionName: "extractProps",
    starterCode: `function extractProps(vdom) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ type: "div", props: { id: "x", children: [] } }], expected: ["id"], label: "single prop" },
      { input: [{ type: "div", props: { id: "a", children: [{ type: "span", props: { className: "b", children: [] } }] } }], expected: ["className", "id"], label: "multiple nodes" },
      { input: [{ type: "div", props: { children: [] } }], expected: [], label: "no props" },
      { input: [{ type: "div", props: { id: "x", children: [{ type: "p", props: { id: "y", style: "color:red", children: [] } }] } }], expected: ["id", "style"], label: "deduplication" },
    ],
    solution: `function extractProps(vdom) {
  const keys = new Set();
  function walk(node) {
    if (typeof node === 'string') return;
    for (const key of Object.keys(node.props)) {
      if (key !== 'children') keys.add(key);
    }
    for (const child of node.props.children) walk(child);
  }
  walk(vdom);
  return [...keys].sort();
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 3-4: Component Rendering, Props, Children
  // ══════════════════════════════════════════════════════

  // ── Level 3 ──
  {
    id: "react-render-component",
    title: "Render Function Component",
    difficulty: "3-basic",
    category: "React",
    description:
      "Implement `renderComponent` that takes a function component and props, calls the component with the props, and returns the resulting vDOM tree. A function component is a function that takes props and returns a vDOM node.",
    examples: [
      'renderComponent((props) => ({type:"h1",props:{children:[props.text]}}), {text:"hi"}) => {type:"h1",props:{children:["hi"]}}',
    ],
    constraints: [
      "Call the component function with the given props",
      "Return the resulting vDOM",
    ],
    functionName: "renderComponent",
    starterCode: `function renderComponent(component, props) {\n  // Your code here\n}`,
    testCases: [
      { input: ["(props) => ({ type: 'h1', props: { children: [props.text] } })", { text: "hello" }], expected: { type: "h1", props: { children: ["hello"] } }, label: "simple component" },
      { input: ["(props) => ({ type: 'div', props: { id: props.id, children: [] } })", { id: "main" }], expected: { type: "div", props: { id: "main", children: [] } }, label: "props passed through" },
      { input: ["() => ({ type: 'br', props: { children: [] } })", {}], expected: { type: "br", props: { children: [] } }, label: "no props component" },
    ],
    solution: `function renderComponent(component, props) {
  return component(props);
}`,
  },
  {
    id: "react-resolve-tree",
    title: "Resolve Component Tree",
    difficulty: "3-basic",
    category: "React",
    description:
      "Given a vDOM tree where `type` can be either a string (host element) or a function (component), recursively resolve all function components until the tree only contains host elements. A component's type is a function that takes props and returns vDOM.",
    examples: [
      "If type is a function, call it with props and resolve the result",
      "If type is a string, recursively resolve children",
    ],
    constraints: [
      "Recursively resolve until all types are strings",
      "Preserve props on host elements",
    ],
    functionName: "resolveTree",
    starterCode: `function resolveTree(vdom) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ type: "div", props: { children: ["hi"] } }], expected: { type: "div", props: { children: ["hi"] } }, label: "already resolved" },
      { input: [{ type: "__COMP_WRAPPER__", props: { children: [] } }], expected: { type: "div", props: { children: ["wrapped"] } }, label: "resolve function component" },
    ],
    solution: `function resolveTree(vdom) {
  if (typeof vdom === 'string') return vdom;
  if (typeof vdom.type === 'function') {
    const result = vdom.type(vdom.props);
    return resolveTree(result);
  }
  return {
    type: vdom.type,
    props: {
      ...vdom.props,
      children: vdom.props.children.map(c => resolveTree(c)),
    },
  };
}`,
  },
  {
    id: "react-props-spread",
    title: "Props Spreading and Defaults",
    difficulty: "3-basic",
    category: "React",
    description:
      "Implement `mergeProps` that takes defaultProps and incoming props, returns merged props. Incoming props override defaults. Undefined values in incoming do not override defaults.",
    examples: [
      'mergeProps({color:"red",size:10}, {size:20}) => {color:"red",size:20}',
    ],
    constraints: [
      "Incoming overrides defaults",
      "Undefined incoming values don't override",
    ],
    functionName: "mergeProps",
    starterCode: `function mergeProps(defaults, incoming) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ color: "red", size: 10 }, { size: 20 }], expected: { color: "red", size: 20 }, label: "override one" },
      { input: [{ a: 1, b: 2 }, {}], expected: { a: 1, b: 2 }, label: "no overrides" },
      { input: [{}, { x: 5 }], expected: { x: 5 }, label: "no defaults" },
      { input: [{ a: 1 }, { a: undefined }], expected: { a: 1 }, label: "undefined does not override" },
    ],
    solution: `function mergeProps(defaults, incoming) {
  const result = { ...defaults };
  for (const key of Object.keys(incoming)) {
    if (incoming[key] !== undefined) {
      result[key] = incoming[key];
    }
  }
  return result;
}`,
  },
  {
    id: "react-children-map",
    title: "React.Children.map",
    difficulty: "3-basic",
    category: "React",
    description:
      "Implement a `childrenMap` function that maps over children, handling the cases where children can be a single element, an array, or null/undefined. Apply a transform function to each child and return a flat array of results. Skip null/undefined children.",
    examples: [
      'childrenMap(["a","b"], x => x+"!") => ["a!","b!"]',
      'childrenMap("single", x => x+"!") => ["single!"]',
      "childrenMap(null, x => x) => []",
    ],
    constraints: [
      "Handle single child, array, and null",
      "Return flat array",
    ],
    functionName: "childrenMap",
    starterCode: `function childrenMap(children, fn) {\n  // Your code here\n}`,
    testCases: [
      { input: [["a", "b"], "(x) => x + '!'"], expected: ["a!", "b!"], label: "array children" },
      { input: ["single", "(x) => x + '!'"], expected: ["single!"], label: "single child" },
      { input: [null, "(x) => x"], expected: [], label: "null children" },
      { input: [undefined, "(x) => x"], expected: [], label: "undefined children" },
    ],
    solution: `function childrenMap(children, fn) {
  if (children === null || children === undefined) return [];
  const arr = Array.isArray(children) ? children : [children];
  return arr.filter(c => c !== null && c !== undefined).map(fn);
}`,
  },

  // ── Level 4 ──
  {
    id: "react-children-count",
    title: "React.Children.count",
    difficulty: "4-easy",
    category: "React",
    description:
      "Implement `childrenCount` that returns the number of renderable children. Null, undefined, and boolean children don't count. Handle single child, arrays, and nested arrays.",
    examples: [
      'childrenCount(["a", null, "b"]) => 2',
      "childrenCount(null) => 0",
    ],
    constraints: [
      "Flatten nested arrays",
      "Don't count null, undefined, or booleans",
    ],
    functionName: "childrenCount",
    starterCode: `function childrenCount(children) {\n  // Your code here\n}`,
    testCases: [
      { input: [["a", null, "b"]], expected: 2, label: "skip nulls" },
      { input: [null], expected: 0, label: "null children" },
      { input: ["only"], expected: 1, label: "single child" },
      { input: [["a", [true, "b", false]]], expected: 2, label: "nested, skip booleans" },
    ],
    solution: `function childrenCount(children) {
  if (children === null || children === undefined) return 0;
  const arr = Array.isArray(children) ? children.flat(Infinity) : [children];
  return arr.filter(c => c !== null && c !== undefined && typeof c !== 'boolean').length;
}`,
  },
  {
    id: "react-clone-element",
    title: "cloneElement",
    difficulty: "4-easy",
    category: "React",
    description:
      "Implement `cloneElement` that clones a vDOM element with new props merged. Takes an element, additional props, and optional new children. If new children are provided, they replace the old children.",
    examples: [
      'cloneElement({type:"div",props:{id:"a",children:["hi"]}}, {className:"new"}) => {type:"div",props:{id:"a",className:"new",children:["hi"]}}',
    ],
    constraints: [
      "Merge new props over existing",
      "New children replace old if provided",
    ],
    functionName: "cloneElement",
    starterCode: `function cloneElement(element, newProps, ...newChildren) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ type: "div", props: { id: "a", children: ["hi"] } }, { className: "new" }], expected: { type: "div", props: { id: "a", className: "new", children: ["hi"] } }, label: "merge props keep children" },
      { input: [{ type: "span", props: { children: ["old"] } }, {}, "new"], expected: { type: "span", props: { children: ["new"] } }, label: "replace children" },
      { input: [{ type: "p", props: { x: 1, children: [] } }, { x: 2 }], expected: { type: "p", props: { x: 2, children: [] } }, label: "override prop" },
    ],
    solution: `function cloneElement(element, newProps, ...newChildren) {
  return {
    type: element.type,
    props: {
      ...element.props,
      ...newProps,
      children: newChildren.length > 0 ? newChildren : element.props.children,
    },
  };
}`,
  },
  {
    id: "react-render-to-string",
    title: "Render VDom to HTML String",
    difficulty: "4-easy",
    category: "React",
    description:
      "Implement `renderToString` that converts a vDOM tree to an HTML string. Self-closing tags (like 'br', 'img', 'input', 'hr') should not have closing tags. Props become attributes (skip 'children').",
    examples: [
      'renderToString({type:"div",props:{id:"x",children:["hi"]}}) => \'<div id="x">hi</div>\'',
    ],
    constraints: [
      "Handle self-closing tags: br, img, input, hr",
      "Skip children prop from attributes",
      "Recursively render children",
    ],
    functionName: "renderToString",
    starterCode: `function renderToString(vdom) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ type: "div", props: { children: ["hello"] } }], expected: "<div>hello</div>", label: "simple div" },
      { input: [{ type: "div", props: { id: "x", children: ["hi"] } }], expected: "<div id=\"x\">hi</div>", label: "with attribute" },
      { input: [{ type: "br", props: { children: [] } }], expected: "<br />", label: "self-closing" },
      { input: [{ type: "div", props: { children: [{ type: "span", props: { children: ["inner"] } }] } }], expected: "<div><span>inner</span></div>", label: "nested elements" },
    ],
    solution: `function renderToString(vdom) {
  if (typeof vdom === 'string') return vdom;
  const selfClosing = ['br', 'img', 'input', 'hr'];
  const attrs = Object.entries(vdom.props)
    .filter(([k]) => k !== 'children')
    .map(([k, v]) => \` \${k}="\${v}"\`)
    .join('');
  if (selfClosing.includes(vdom.type)) return \`<\${vdom.type}\${attrs} />\`;
  const children = vdom.props.children.map(c => renderToString(c)).join('');
  return \`<\${vdom.type}\${attrs}>\${children}</\${vdom.type}>\`;
}`,
  },
  {
    id: "react-conditional-render",
    title: "Conditional Rendering Helper",
    difficulty: "4-easy",
    category: "React",
    description:
      "Implement `conditionalRender` that takes a conditions array of [boolean, vdomNode] pairs and returns the vDOM node of the first truthy condition, or a fallback node. Similar to if/else if/else rendering chains in React.",
    examples: [
      'conditionalRender([[false, nodeA], [true, nodeB]], fallback) => nodeB',
    ],
    constraints: [
      "Return first matching condition's node",
      "Return fallback if none match",
    ],
    functionName: "conditionalRender",
    starterCode: `function conditionalRender(conditions, fallback) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[true, "A"], [true, "B"]], "F"], expected: "A", label: "first match wins" },
      { input: [[[false, "A"], [true, "B"]], "F"], expected: "B", label: "second matches" },
      { input: [[[false, "A"], [false, "B"]], "F"], expected: "F", label: "fallback" },
      { input: [[], "F"], expected: "F", label: "empty conditions" },
    ],
    solution: `function conditionalRender(conditions, fallback) {
  for (const [cond, node] of conditions) {
    if (cond) return node;
  }
  return fallback;
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 5-6: useState / useEffect Simulation
  // ══════════════════════════════════════════════════════

  // ── Level 5 ──
  {
    id: "react-use-state-basic",
    title: "Implement Basic useState",
    difficulty: "5-elementary",
    category: "React",
    description:
      "Implement a `createUseState` factory that returns a `useState` function. The useState function takes an initial value and returns [value, setter]. The setter updates the value for the next call to get the state. Track states using a closure with an array and index.",
    examples: [
      "const useState = createUseState(); const [val, setVal] = useState(0); setVal(5); // next render val is 5",
    ],
    constraints: [
      "Use closure to maintain state array and index",
      "Setter should update the stored value",
      "Must support multiple useState calls (different indices)",
    ],
    functionName: "createUseState",
    starterCode: `function createUseState() {\n  // Your code here\n  // Return a useState function\n}`,
    testCases: [
      { input: ["__test_useState_basic__"], expected: [0, 5], label: "basic get and set" },
      { input: ["__test_useState_multi__"], expected: [10, "hello"], label: "multiple states" },
      { input: ["__test_useState_fn_init__"], expected: [42], label: "function initializer" },
    ],
    solution: `function createUseState() {
  const states = [];
  let index = 0;
  function resetIndex() { index = 0; }
  function useState(initialValue) {
    const currentIndex = index;
    if (states[currentIndex] === undefined) {
      states[currentIndex] = typeof initialValue === 'function' ? initialValue() : initialValue;
    }
    const setState = (newValue) => {
      states[currentIndex] = typeof newValue === 'function' ? newValue(states[currentIndex]) : newValue;
    };
    index++;
    return [states[currentIndex], setState];
  }
  useState.resetIndex = resetIndex;
  return useState;
}`,
  },
  {
    id: "react-state-updater",
    title: "Functional State Updates",
    difficulty: "5-elementary",
    category: "React",
    description:
      "Implement `applyUpdates` that takes an initial state and an array of updater functions/values. Each updater can be a function (receives prev state, returns new) or a direct value. Apply them in sequence and return final state.",
    examples: [
      "applyUpdates(0, [1, (prev) => prev + 10, 5]) => 5 (last direct value wins)",
    ],
    constraints: [
      "Apply updates in order",
      "Function updater receives previous state",
      "Direct value replaces state",
    ],
    functionName: "applyUpdates",
    starterCode: `function applyUpdates(initial, updates) {\n  // Your code here\n}`,
    testCases: [
      { input: [0, ["(prev) => prev + 1", "(prev) => prev + 1"]], expected: 2, label: "two increments" },
      { input: [10, [5]], expected: 5, label: "direct replacement" },
      { input: [0, ["(prev) => prev + 1", 100, "(prev) => prev * 2"]], expected: 200, label: "mixed updates" },
      { input: [5, []], expected: 5, label: "no updates" },
    ],
    solution: `function applyUpdates(initial, updates) {
  let state = initial;
  for (const update of updates) {
    state = typeof update === 'function' ? update(state) : update;
  }
  return state;
}`,
  },
  {
    id: "react-state-history",
    title: "State History Tracker",
    difficulty: "5-elementary",
    category: "React",
    description:
      "Implement `createStateHistory` that returns { getState, setState, getHistory, undo }. Tracks all state changes. undo() reverts to previous state. getHistory() returns array of all states (oldest first).",
    examples: [
      "const s = createStateHistory(0); s.setState(1); s.setState(2); s.getHistory() => [0,1,2]; s.undo(); s.getState() => 1",
    ],
    constraints: [
      "Track full history",
      "undo removes last state",
      "Cannot undo past initial state",
    ],
    functionName: "createStateHistory",
    starterCode: `function createStateHistory(initialState) {\n  // Your code here\n}`,
    testCases: [
      { input: ["__test_history_basic__"], expected: { history: [0, 1, 2], current: 2 }, label: "basic history" },
      { input: ["__test_history_undo__"], expected: { history: [0, 1], current: 1 }, label: "undo" },
      { input: ["__test_history_undo_limit__"], expected: { history: [0], current: 0 }, label: "cannot undo past initial" },
    ],
    solution: `function createStateHistory(initialState) {
  const history = [initialState];
  return {
    getState: () => history[history.length - 1],
    setState: (val) => { history.push(typeof val === 'function' ? val(history[history.length - 1]) : val); },
    getHistory: () => [...history],
    undo: () => { if (history.length > 1) history.pop(); },
  };
}`,
  },
  {
    id: "react-derived-state",
    title: "Derived State Computation",
    difficulty: "5-elementary",
    category: "React",
    description:
      "Implement `computeDerived` that takes a state object and a map of derivation functions. Each derivation function receives the state and returns a computed value. Return a new object with both original state and derived values.",
    examples: [
      'computeDerived({items:[1,2,3]}, {count: s => s.items.length, sum: s => s.items.reduce((a,b)=>a+b,0)}) => {items:[1,2,3], count:3, sum:6}',
    ],
    constraints: [
      "Don't mutate original state",
      "Derived keys override state keys if same name",
    ],
    functionName: "computeDerived",
    starterCode: `function computeDerived(state, derivations) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ items: [1, 2, 3] }, { count: "(s) => s.items.length" }], expected: { items: [1, 2, 3], count: 3 }, label: "single derivation" },
      { input: [{ x: 5 }, { doubled: "(s) => s.x * 2", str: "(s) => String(s.x)" }], expected: { x: 5, doubled: 10, str: "5" }, label: "multiple derivations" },
      { input: [{ a: 1 }, {}], expected: { a: 1 }, label: "no derivations" },
    ],
    solution: `function computeDerived(state, derivations) {
  const result = { ...state };
  for (const [key, fn] of Object.entries(derivations)) {
    result[key] = fn(state);
  }
  return result;
}`,
  },

  // ── Level 6 ──
  {
    id: "react-use-effect-sim",
    title: "useEffect Dependency Checker",
    difficulty: "6-intermediate-low",
    category: "React",
    description:
      "Implement `shouldEffectRun` that determines if a useEffect should run given previous deps and current deps. Returns true if: deps is undefined (run every time), previous deps is null (first render), or any dep changed (shallow comparison).",
    examples: [
      "shouldEffectRun(null, [1,2]) => true (first render)",
      "shouldEffectRun([1,2], [1,2]) => false (no change)",
      "shouldEffectRun([1,2], [1,3]) => true (dep changed)",
    ],
    constraints: [
      "undefined deps = always run",
      "null previous = first render, always run",
      "Empty array deps = only run on mount (first render)",
      "Use Object.is for comparison",
    ],
    functionName: "shouldEffectRun",
    starterCode: `function shouldEffectRun(prevDeps, currentDeps) {\n  // Your code here\n}`,
    testCases: [
      { input: [null, [1, 2]], expected: true, label: "first render" },
      { input: [[1, 2], [1, 2]], expected: false, label: "no change" },
      { input: [[1, 2], [1, 3]], expected: true, label: "dep changed" },
      { input: [[], []], expected: false, label: "empty deps no rerun" },
      { input: [null, []], expected: true, label: "mount with empty deps" },
      { input: [null, undefined], expected: true, label: "undefined deps always run" },
      { input: [[1], undefined], expected: true, label: "undefined deps always run 2" },
    ],
    solution: `function shouldEffectRun(prevDeps, currentDeps) {
  if (currentDeps === undefined) return true;
  if (prevDeps === null) return true;
  if (prevDeps.length !== currentDeps.length) return true;
  return prevDeps.some((dep, i) => !Object.is(dep, currentDeps[i]));
}`,
  },
  {
    id: "react-effect-cleanup",
    title: "Effect Cleanup Manager",
    difficulty: "6-intermediate-low",
    category: "React",
    description:
      "Implement `createEffectManager` that returns { runEffect, cleanup }. runEffect(effectFn) calls effectFn which may return a cleanup function. On next runEffect or manual cleanup(), the previous cleanup is called first. Track the log of operations.",
    examples: [
      "manager.runEffect(() => { log('setup1'); return () => log('cleanup1'); }); manager.runEffect(() => { log('setup2'); }); // cleanup1 runs before setup2",
    ],
    constraints: [
      "Call previous cleanup before running new effect",
      "cleanup() calls the current pending cleanup",
      "Handle effects that return no cleanup (undefined)",
    ],
    functionName: "createEffectManager",
    starterCode: `function createEffectManager() {\n  // Your code here\n}`,
    testCases: [
      { input: ["__test_effect_basic__"], expected: ["setup1"], label: "single effect" },
      { input: ["__test_effect_cleanup__"], expected: ["setup1", "cleanup1", "setup2"], label: "cleanup before new effect" },
      { input: ["__test_effect_manual_cleanup__"], expected: ["setup1", "cleanup1"], label: "manual cleanup" },
      { input: ["__test_effect_no_cleanup__"], expected: ["setup1", "setup2"], label: "effect without cleanup function" },
    ],
    solution: `function createEffectManager() {
  let currentCleanup = null;
  return {
    runEffect(effectFn) {
      if (currentCleanup) currentCleanup();
      const cleanup = effectFn();
      currentCleanup = typeof cleanup === 'function' ? cleanup : null;
    },
    cleanup() {
      if (currentCleanup) { currentCleanup(); currentCleanup = null; }
    },
  };
}`,
  },
  {
    id: "react-effect-scheduler",
    title: "Effect Scheduling Order",
    difficulty: "6-intermediate-low",
    category: "React",
    description:
      "Implement `scheduleEffects` that takes an array of effect descriptors { deps, fn, prevDeps } and returns the indices of effects that should run. An effect runs if prevDeps is null (mount) or any dep changed.",
    examples: [
      "scheduleEffects([{deps:[1], fn:'a', prevDeps:null}, {deps:[1], fn:'b', prevDeps:[1]}]) => [0]",
    ],
    constraints: [
      "Return indices of effects that need to run",
      "Use shallow comparison for deps",
    ],
    functionName: "scheduleEffects",
    starterCode: `function scheduleEffects(effects) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ deps: [1], prevDeps: null }, { deps: [1], prevDeps: [1] }]], expected: [0], label: "only mount runs" },
      { input: [[{ deps: [1], prevDeps: [2] }, { deps: [3], prevDeps: [3] }]], expected: [0], label: "changed dep" },
      { input: [[{ deps: [1], prevDeps: null }, { deps: [2], prevDeps: null }]], expected: [0, 1], label: "both mount" },
      { input: [[{ deps: [1], prevDeps: [1] }]], expected: [], label: "nothing changed" },
    ],
    solution: `function scheduleEffects(effects) {
  return effects.reduce((indices, effect, i) => {
    if (effect.prevDeps === null) { indices.push(i); return indices; }
    const changed = effect.deps.some((d, j) => !Object.is(d, effect.prevDeps[j]));
    if (changed) indices.push(i);
    return indices;
  }, []);
}`,
  },
  {
    id: "react-use-ref-sim",
    title: "useRef Simulation",
    difficulty: "6-intermediate-low",
    category: "React",
    description:
      "Implement `createRefManager` that returns a `useRef` function. useRef(initialValue) returns an object { current: initialValue } that persists across calls. Subsequent calls with the same index return the same ref object (not a new one).",
    examples: [
      "const useRef = createRefManager(); const ref1 = useRef(0); ref1.current = 5; // on re-render, useRef(0) returns same object with current=5",
    ],
    constraints: [
      "Refs persist across render cycles (calls to resetIndex)",
      "Return the same object reference each time",
    ],
    functionName: "createRefManager",
    starterCode: `function createRefManager() {\n  // Your code here\n}`,
    testCases: [
      { input: ["__test_ref_basic__"], expected: { current: 0 }, label: "initial value" },
      { input: ["__test_ref_persist__"], expected: { current: 5 }, label: "value persists after mutation" },
      { input: ["__test_ref_same_object__"], expected: true, label: "same object reference" },
    ],
    solution: `function createRefManager() {
  const refs = [];
  let index = 0;
  function useRef(initialValue) {
    if (refs[index] === undefined) {
      refs[index] = { current: initialValue };
    }
    const ref = refs[index];
    index++;
    return ref;
  }
  useRef.resetIndex = () => { index = 0; };
  return useRef;
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 7-8: useReducer, useContext, Custom Hooks
  // ══════════════════════════════════════════════════════

  // ── Level 7 ──
  {
    id: "react-use-reducer",
    title: "Implement useReducer",
    difficulty: "7-intermediate",
    category: "React",
    description:
      "Implement `createUseReducer` factory that returns a useReducer function. useReducer(reducer, initialState) returns [state, dispatch]. dispatch(action) applies the reducer to get new state.",
    examples: [
      "const [state, dispatch] = useReducer((s, a) => a.type === 'INC' ? s+1 : s, 0); dispatch({type:'INC'}); // state becomes 1",
    ],
    constraints: [
      "Reducer is (state, action) => newState",
      "dispatch synchronously updates state",
      "Support initializer function as third argument",
    ],
    functionName: "createUseReducer",
    starterCode: `function createUseReducer() {\n  // Your code here\n}`,
    testCases: [
      { input: ["__test_reducer_basic__"], expected: 2, label: "increment twice" },
      { input: ["__test_reducer_actions__"], expected: { count: 1, text: "hello" }, label: "complex state" },
      { input: ["__test_reducer_init__"], expected: 10, label: "with initializer" },
    ],
    solution: `function createUseReducer() {
  const states = [];
  let index = 0;
  function useReducer(reducer, initialArg, init) {
    const currentIndex = index;
    if (states[currentIndex] === undefined) {
      states[currentIndex] = init ? init(initialArg) : initialArg;
    }
    const dispatch = (action) => {
      states[currentIndex] = reducer(states[currentIndex], action);
    };
    const state = states[currentIndex];
    index++;
    return [state, dispatch];
  }
  useReducer.resetIndex = () => { index = 0; };
  useReducer.getState = (i) => states[i];
  return useReducer;
}`,
  },
  {
    id: "react-reducer-middleware",
    title: "Reducer with Middleware",
    difficulty: "7-intermediate",
    category: "React",
    description:
      "Implement `applyMiddleware` that wraps a reducer with middleware functions. Each middleware receives (state, action, next) where next calls the next middleware (or the actual reducer). Middleware can modify the action, block it, or add side effects.",
    examples: [
      "const enhanced = applyMiddleware(reducer, [logger, validator]); enhanced(state, action);",
    ],
    constraints: [
      "Middleware are applied in order",
      "Each middleware can call next(action) to proceed",
      "If middleware doesn't call next, action is swallowed",
    ],
    functionName: "applyMiddleware",
    starterCode: `function applyMiddleware(reducer, middlewares) {\n  // Your code here\n  // Return an enhanced reducer function\n}`,
    testCases: [
      { input: ["__test_middleware_passthrough__"], expected: 1, label: "middleware passes through" },
      { input: ["__test_middleware_block__"], expected: 0, label: "middleware blocks action" },
      { input: ["__test_middleware_modify__"], expected: 2, label: "middleware modifies action" },
      { input: ["__test_middleware_log__"], expected: { state: 1, log: ["before", "after"] }, label: "logging middleware" },
    ],
    solution: `function applyMiddleware(reducer, middlewares) {
  return (state, action) => {
    let result = state;
    const chain = middlewares.reduceRight(
      (next, mw) => (action) => { result = mw(state, action, next) ?? result; },
      (action) => { result = reducer(state, action); }
    );
    chain(action);
    return result;
  };
}`,
  },
  {
    id: "react-context-sim",
    title: "Implement createContext",
    difficulty: "7-intermediate",
    category: "React",
    description:
      "Implement `createContext` that returns a context object with { Provider, useContext }. Provider(value, fn) runs fn with the provided value as context. useContext() returns the current context value. Support nested providers where inner overrides outer.",
    examples: [
      "const ctx = createContext('default'); ctx.Provider('hello', () => ctx.useContext()) => 'hello'",
    ],
    constraints: [
      "Default value is used when no Provider wraps the consumer",
      "Nested Providers: inner value takes precedence",
      "After Provider callback ends, value reverts",
    ],
    functionName: "createContext",
    starterCode: `function createContext(defaultValue) {\n  // Your code here\n}`,
    testCases: [
      { input: ["__test_context_default__"], expected: "default", label: "default value" },
      { input: ["__test_context_provided__"], expected: "provided", label: "provided value" },
      { input: ["__test_context_nested__"], expected: ["inner", "outer"], label: "nested providers" },
      { input: ["__test_context_restore__"], expected: "default", label: "restores after provider" },
    ],
    solution: `function createContext(defaultValue) {
  const stack = [defaultValue];
  return {
    Provider(value, fn) {
      stack.push(value);
      const result = fn();
      stack.pop();
      return result;
    },
    useContext() {
      return stack[stack.length - 1];
    },
  };
}`,
  },
  {
    id: "react-multi-context",
    title: "Multi-Context Provider",
    difficulty: "7-intermediate",
    category: "React",
    description:
      "Implement `createMultiProvider` that takes an array of [context, value] pairs and a callback. It nests all providers and runs the callback in the innermost scope. Return the callback result.",
    examples: [
      "createMultiProvider([[themeCtx, 'dark'], [langCtx, 'en']], () => ...) nests both providers",
    ],
    constraints: [
      "Apply providers in order (first is outermost)",
      "Return callback's return value",
    ],
    functionName: "createMultiProvider",
    starterCode: `function createMultiProvider(contextPairs, callback) {\n  // Your code here\n}`,
    testCases: [
      { input: ["__test_multi_basic__"], expected: { theme: "dark", lang: "en" }, label: "multiple contexts" },
      { input: ["__test_multi_empty__"], expected: "result", label: "no contexts" },
      { input: ["__test_multi_override__"], expected: "inner", label: "inner overrides outer" },
    ],
    solution: `function createMultiProvider(contextPairs, callback) {
  if (contextPairs.length === 0) return callback();
  const [[ctx, value], ...rest] = contextPairs;
  return ctx.Provider(value, () => createMultiProvider(rest, callback));
}`,
  },

  // ── Level 8 ──
  {
    id: "react-custom-hook-toggle",
    title: "Custom Hook: useToggle",
    difficulty: "8-intermediate-high",
    category: "React",
    description:
      "Implement `createUseToggle` that builds on a useState implementation. Returns a useToggle(initialValue) hook that returns [value, toggle, setTo]. toggle() flips the boolean, setTo(val) sets it directly.",
    examples: [
      "const [val, toggle, setTo] = useToggle(false); toggle(); // val becomes true; setTo(false); // val becomes false",
    ],
    constraints: [
      "Build on top of useState pattern",
      "toggle flips current value",
      "setTo sets to specific boolean",
    ],
    functionName: "createUseToggle",
    starterCode: `function createUseToggle() {\n  // Your code here\n}`,
    testCases: [
      { input: ["__test_toggle_basic__"], expected: [false, true, false], label: "toggle sequence" },
      { input: ["__test_toggle_setto__"], expected: true, label: "setTo specific value" },
      { input: ["__test_toggle_initial_true__"], expected: [true, false], label: "start true" },
    ],
    solution: `function createUseToggle() {
  const states = [];
  let index = 0;
  function useToggle(initial = false) {
    const i = index++;
    if (states[i] === undefined) states[i] = initial;
    const toggle = () => { states[i] = !states[i]; };
    const setTo = (val) => { states[i] = val; };
    return [states[i], toggle, setTo];
  }
  useToggle.resetIndex = () => { index = 0; };
  useToggle.getState = (i) => states[i];
  return useToggle;
}`,
  },
  {
    id: "react-custom-hook-previous",
    title: "Custom Hook: usePrevious",
    difficulty: "8-intermediate-high",
    category: "React",
    description:
      "Implement `usePreviousTracker` that tracks the previous value of a changing input. Takes a sequence of values (simulating re-renders) and returns an array of [current, previous] pairs for each render.",
    examples: [
      "usePreviousTracker([1, 2, 3]) => [[1, undefined], [2, 1], [3, 2]]",
    ],
    constraints: [
      "First render has undefined as previous",
      "Previous is the value from the last render",
    ],
    functionName: "usePreviousTracker",
    starterCode: `function usePreviousTracker(values) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3]], expected: [[1, undefined], [2, 1], [3, 2]], label: "basic sequence" },
      { input: [["a"]], expected: [["a", undefined]], label: "single value" },
      { input: [[1, 1, 2]], expected: [[1, undefined], [1, 1], [2, 1]], label: "duplicate values" },
    ],
    solution: `function usePreviousTracker(values) {
  const result = [];
  let previous = undefined;
  for (const val of values) {
    result.push([val, previous]);
    previous = val;
  }
  return result;
}`,
  },
  {
    id: "react-custom-hook-debounce",
    title: "Custom Hook: useDebounce Logic",
    difficulty: "8-intermediate-high",
    category: "React",
    description:
      "Implement `debounceValues` that simulates a useDebounce hook. Given a sequence of { value, time } entries and a delay, return the debounced values that would actually be emitted. A value is emitted only if no new value arrives within `delay` ms after it.",
    examples: [
      "debounceValues([{value:'a',time:0},{value:'b',time:100},{value:'c',time:500}], 200) => [{value:'b',time:300},{value:'c',time:700}]",
    ],
    constraints: [
      "Only emit values that survive the delay period",
      "Each new value resets the timer",
      "Emit time = input time + delay",
    ],
    functionName: "debounceValues",
    starterCode: `function debounceValues(entries, delay) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ value: "a", time: 0 }, { value: "b", time: 100 }], 200], expected: [{ value: "b", time: 300 }], label: "second cancels first" },
      { input: [[{ value: "a", time: 0 }, { value: "b", time: 500 }], 200], expected: [{ value: "a", time: 200 }, { value: "b", time: 700 }], label: "both survive" },
      { input: [[{ value: "x", time: 0 }], 100], expected: [{ value: "x", time: 100 }], label: "single value" },
      { input: [[], 100], expected: [], label: "empty" },
    ],
    solution: `function debounceValues(entries, delay) {
  const result = [];
  for (let i = 0; i < entries.length; i++) {
    const nextTime = i + 1 < entries.length ? entries[i + 1].time : Infinity;
    if (entries[i].time + delay <= nextTime) {
      result.push({ value: entries[i].value, time: entries[i].time + delay });
    }
  }
  return result;
}`,
  },
  {
    id: "react-hook-rules-checker",
    title: "Rules of Hooks Checker",
    difficulty: "8-intermediate-high",
    category: "React",
    description:
      "Implement `checkHookRules` that validates an array of hook call records across two renders. Each render is an array of { hookType, id } objects. Return violations: hooks called in different order, conditionally called hooks (different count), or hooks inside loops/conditions.",
    examples: [
      'checkHookRules([["useState","useEffect"],["useEffect","useState"]]) => ["order-changed"]',
    ],
    constraints: [
      "Compare two render arrays",
      "Detect: order change, count mismatch",
      "Return array of violation strings",
    ],
    functionName: "checkHookRules",
    starterCode: `function checkHookRules(render1, render2) {\n  // Your code here\n}`,
    testCases: [
      { input: [["useState", "useEffect"], ["useState", "useEffect"]], expected: [], label: "valid" },
      { input: [["useState", "useEffect"], ["useEffect", "useState"]], expected: ["order-changed"], label: "order changed" },
      { input: [["useState", "useEffect"], ["useState"]], expected: ["count-mismatch"], label: "hook removed" },
      { input: [["useState"], ["useState", "useEffect"]], expected: ["count-mismatch"], label: "hook added" },
      { input: [["useState", "useRef"], ["useEffect", "useState"]], expected: ["count-mismatch", "order-changed"], label: "multiple violations" },
    ],
    solution: `function checkHookRules(render1, render2) {
  const violations = [];
  if (render1.length !== render2.length) violations.push("count-mismatch");
  const minLen = Math.min(render1.length, render2.length);
  let orderChanged = false;
  for (let i = 0; i < minLen; i++) {
    if (render1[i] !== render2[i]) { orderChanged = true; break; }
  }
  if (orderChanged) violations.push("order-changed");
  return violations;
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 9-10: Virtual DOM Diffing & Reconciliation
  // ══════════════════════════════════════════════════════

  // ── Level 9 ──
  {
    id: "react-shallow-compare",
    title: "Shallow Compare Objects",
    difficulty: "9-advanced-low",
    category: "React",
    description:
      "Implement `shallowEqual` that performs a shallow equality check on two objects (like React's shallowEqual for props comparison). Two objects are shallow equal if they have the same keys and each value is strictly equal (===).",
    examples: [
      "shallowEqual({a:1, b:2}, {a:1, b:2}) => true",
      "shallowEqual({a:1}, {a:1, b:2}) => false",
      "shallowEqual({a: [1]}, {a: [1]}) => false (different reference)",
    ],
    constraints: [
      "Use Object.is for value comparison",
      "Handle null/undefined inputs",
      "Both must have same number of keys",
    ],
    functionName: "shallowEqual",
    starterCode: `function shallowEqual(objA, objB) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ a: 1, b: 2 }, { a: 1, b: 2 }], expected: true, label: "equal objects" },
      { input: [{ a: 1 }, { a: 1, b: 2 }], expected: false, label: "different keys" },
      { input: [{ a: 1 }, { a: 2 }], expected: false, label: "different values" },
      { input: [null, null], expected: true, label: "both null" },
      { input: [{ a: 1 }, null], expected: false, label: "one null" },
      { input: [{}, {}], expected: true, label: "empty objects" },
    ],
    solution: `function shallowEqual(objA, objB) {
  if (Object.is(objA, objB)) return true;
  if (objA === null || objB === null || typeof objA !== 'object' || typeof objB !== 'object') return false;
  const keysA = Object.keys(objA);
  const keysB = Object.keys(objB);
  if (keysA.length !== keysB.length) return false;
  return keysA.every(key => Object.prototype.hasOwnProperty.call(objB, key) && Object.is(objA[key], objB[key]));
}`,
  },
  {
    id: "react-diff-props",
    title: "Diff Element Props",
    difficulty: "9-advanced-low",
    category: "React",
    description:
      "Implement `diffProps` that takes old props and new props and returns an array of patch operations: { type: 'SET', key, value } for added/changed props, and { type: 'REMOVE', key } for removed props. Ignore 'children' key.",
    examples: [
      'diffProps({id:"a",className:"old"}, {id:"a",style:"new"}) => [{type:"REMOVE",key:"className"}, {type:"SET",key:"style",value:"new"}]',
    ],
    constraints: [
      "Ignore 'children' key in both objects",
      "Use Object.is for value comparison",
      "Return patches sorted by key",
    ],
    functionName: "diffProps",
    starterCode: `function diffProps(oldProps, newProps) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ id: "a" }, { id: "a" }], expected: [], label: "no change" },
      { input: [{ id: "a" }, { id: "b" }], expected: [{ type: "SET", key: "id", value: "b" }], label: "changed value" },
      { input: [{ id: "a" }, {}], expected: [{ type: "REMOVE", key: "id" }], label: "removed prop" },
      { input: [{}, { id: "a" }], expected: [{ type: "SET", key: "id", value: "a" }], label: "added prop" },
      { input: [{ a: 1, children: [] }, { b: 2, children: ["x"] }], expected: [{ type: "REMOVE", key: "a" }, { type: "SET", key: "b", value: 2 }], label: "ignore children" },
    ],
    solution: `function diffProps(oldProps, newProps) {
  const patches = [];
  const allKeys = new Set([...Object.keys(oldProps), ...Object.keys(newProps)]);
  for (const key of [...allKeys].sort()) {
    if (key === 'children') continue;
    if (!(key in newProps)) patches.push({ type: 'REMOVE', key });
    else if (!(key in oldProps) || !Object.is(oldProps[key], newProps[key])) patches.push({ type: 'SET', key, value: newProps[key] });
  }
  return patches;
}`,
  },
  {
    id: "react-diff-type",
    title: "Classify VDom Diff Type",
    difficulty: "9-advanced-low",
    category: "React",
    description:
      "Implement `classifyDiff` that takes an old vDOM node and a new vDOM node and returns the type of diff: 'NONE' (identical), 'REPLACE' (different types), 'UPDATE' (same type, different props/children), 'REMOVE' (new is null), 'CREATE' (old is null).",
    examples: [
      'classifyDiff({type:"div",...}, {type:"span",...}) => "REPLACE"',
      'classifyDiff(null, {type:"div",...}) => "CREATE"',
    ],
    constraints: [
      "Handle null nodes (create/remove)",
      "Different type strings = REPLACE",
      "Same type = UPDATE (even if no actual prop changes)",
    ],
    functionName: "classifyDiff",
    starterCode: `function classifyDiff(oldNode, newNode) {\n  // Your code here\n}`,
    testCases: [
      { input: [null, { type: "div", props: { children: [] } }], expected: "CREATE", label: "create" },
      { input: [{ type: "div", props: { children: [] } }, null], expected: "REMOVE", label: "remove" },
      { input: [null, null], expected: "NONE", label: "both null" },
      { input: [{ type: "div", props: { children: [] } }, { type: "span", props: { children: [] } }], expected: "REPLACE", label: "different types" },
      { input: [{ type: "div", props: { children: [] } }, { type: "div", props: { id: "x", children: [] } }], expected: "UPDATE", label: "same type different props" },
      { input: ["hello", "hello"], expected: "NONE", label: "same text" },
      { input: ["hello", "world"], expected: "REPLACE", label: "different text" },
    ],
    solution: `function classifyDiff(oldNode, newNode) {
  if (oldNode === null && newNode === null) return 'NONE';
  if (oldNode === null) return 'CREATE';
  if (newNode === null) return 'REMOVE';
  if (typeof oldNode === 'string' || typeof newNode === 'string') {
    return oldNode === newNode ? 'NONE' : 'REPLACE';
  }
  if (oldNode.type !== newNode.type) return 'REPLACE';
  return 'UPDATE';
}`,
  },
  {
    id: "react-diff-children-simple",
    title: "Simple Children Diff",
    difficulty: "9-advanced-low",
    category: "React",
    description:
      "Implement `diffChildren` that compares two arrays of children (strings or vDOM nodes) and returns an array of operations: { index, type } where type is 'CREATE', 'REMOVE', 'REPLACE', or 'KEEP'. Compare by index position.",
    examples: [
      'diffChildren(["a","b"], ["a","c"]) => [{index:0,type:"KEEP"},{index:1,type:"REPLACE"}]',
    ],
    constraints: [
      "Compare position by position",
      "Extra new children = CREATE",
      "Extra old children = REMOVE",
      "Same string = KEEP, different = REPLACE",
    ],
    functionName: "diffChildren",
    starterCode: `function diffChildren(oldChildren, newChildren) {\n  // Your code here\n}`,
    testCases: [
      { input: [["a", "b"], ["a", "b"]], expected: [{ index: 0, type: "KEEP" }, { index: 1, type: "KEEP" }], label: "no changes" },
      { input: [["a"], ["a", "b"]], expected: [{ index: 0, type: "KEEP" }, { index: 1, type: "CREATE" }], label: "added child" },
      { input: [["a", "b"], ["a"]], expected: [{ index: 0, type: "KEEP" }, { index: 1, type: "REMOVE" }], label: "removed child" },
      { input: [["a"], ["b"]], expected: [{ index: 0, type: "REPLACE" }], label: "replaced child" },
    ],
    solution: `function diffChildren(oldChildren, newChildren) {
  const maxLen = Math.max(oldChildren.length, newChildren.length);
  const ops = [];
  for (let i = 0; i < maxLen; i++) {
    if (i >= oldChildren.length) ops.push({ index: i, type: 'CREATE' });
    else if (i >= newChildren.length) ops.push({ index: i, type: 'REMOVE' });
    else if (oldChildren[i] === newChildren[i]) ops.push({ index: i, type: 'KEEP' });
    else ops.push({ index: i, type: 'REPLACE' });
  }
  return ops;
}`,
  },

  // ── Level 10 ──
  {
    id: "react-keyed-diff",
    title: "Key-based List Reconciliation",
    difficulty: "10-advanced",
    category: "React",
    description:
      "Implement `reconcileKeyed` that takes an old list and new list of items with keys, and returns operations needed to transform old into new: MOVE(fromIndex, toIndex), CREATE(index, item), REMOVE(index). Items are { key, value }.",
    examples: [
      "reconcileKeyed([{key:'a',value:1}], [{key:'b',value:2},{key:'a',value:1}]) => [CREATE(0,{key:'b',value:2})]",
    ],
    constraints: [
      "Keys are unique within each list",
      "Minimize operations",
      "Preserve items with same keys",
    ],
    functionName: "reconcileKeyed",
    starterCode: `function reconcileKeyed(oldList, newList) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ key: "a", value: 1 }], [{ key: "a", value: 1 }]], expected: [], label: "no changes" },
      { input: [[], [{ key: "a", value: 1 }]], expected: [{ type: "CREATE", index: 0, item: { key: "a", value: 1 } }], label: "create one" },
      { input: [[{ key: "a", value: 1 }], []], expected: [{ type: "REMOVE", key: "a" }], label: "remove one" },
      { input: [[{ key: "a", value: 1 }, { key: "b", value: 2 }], [{ key: "b", value: 2 }, { key: "a", value: 1 }]], expected: [{ type: "MOVE", key: "b", from: 1, to: 0 }], label: "swap order" },
    ],
    solution: `function reconcileKeyed(oldList, newList) {
  const ops = [];
  const oldMap = new Map(oldList.map((item, i) => [item.key, i]));
  const newMap = new Map(newList.map((item, i) => [item.key, i]));
  for (const item of oldList) {
    if (!newMap.has(item.key)) ops.push({ type: 'REMOVE', key: item.key });
  }
  for (let i = 0; i < newList.length; i++) {
    const item = newList[i];
    if (!oldMap.has(item.key)) {
      ops.push({ type: 'CREATE', index: i, item });
    } else if (oldMap.get(item.key) !== i) {
      const moved = ops.some(o => o.type === 'MOVE' && o.key === item.key);
      if (!moved) ops.push({ type: 'MOVE', key: item.key, from: oldMap.get(item.key), to: i });
    }
  }
  return ops;
}`,
  },
  {
    id: "react-patch-tree",
    title: "Apply Patches to VDom",
    difficulty: "10-advanced",
    category: "React",
    description:
      "Implement `applyPatches` that takes a vDOM tree and an array of patch operations and returns the updated tree. Patches are: { path: number[], type: 'SET_PROP'|'REMOVE_PROP'|'REPLACE'|'REMOVE', key?, value?, newNode? }. Path is indices to traverse into children.",
    examples: [
      "applyPatches(tree, [{path:[], type:'SET_PROP', key:'id', value:'new'}]) sets prop on root",
    ],
    constraints: [
      "Don't mutate original tree",
      "path: [] means root node",
      "path: [0, 1] means first child's second child",
    ],
    functionName: "applyPatches",
    starterCode: `function applyPatches(tree, patches) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ type: "div", props: { id: "a", children: [] } }, [{ path: [], type: "SET_PROP", key: "id", value: "b" }]], expected: { type: "div", props: { id: "b", children: [] } }, label: "set prop on root" },
      { input: [{ type: "div", props: { id: "a", children: [] } }, [{ path: [], type: "REMOVE_PROP", key: "id" }]], expected: { type: "div", props: { children: [] } }, label: "remove prop" },
      { input: [{ type: "div", props: { children: [{ type: "span", props: { id: "x", children: [] } }] } }, [{ path: [0], type: "SET_PROP", key: "id", value: "y" }]], expected: { type: "div", props: { children: [{ type: "span", props: { id: "y", children: [] } }] } }, label: "set prop on child" },
    ],
    solution: `function applyPatches(tree, patches) {
  function clone(node) {
    if (typeof node === 'string') return node;
    return { type: node.type, props: { ...node.props, children: node.props.children.map(c => clone(c)) } };
  }
  let result = clone(tree);
  for (const patch of patches) {
    let node = result;
    for (const idx of patch.path) node = node.props.children[idx];
    if (patch.type === 'SET_PROP') node.props[patch.key] = patch.value;
    else if (patch.type === 'REMOVE_PROP') delete node.props[patch.key];
    else if (patch.type === 'REPLACE' && patch.path.length > 0) {
      let parent = result;
      for (let i = 0; i < patch.path.length - 1; i++) parent = parent.props.children[patch.path[i]];
      parent.props.children[patch.path[patch.path.length - 1]] = patch.newNode;
    }
  }
  return result;
}`,
  },
  {
    id: "react-full-diff",
    title: "Full VDom Diff Algorithm",
    difficulty: "10-advanced",
    category: "React",
    description:
      "Implement `diffVdom` that takes two vDOM trees and returns a minimal list of patches to transform old into new. Patches: { path, type, ... }. Handle: different types (REPLACE), same type with different props (SET_PROP/REMOVE_PROP), different children (recurse).",
    examples: [
      "diffVdom(oldTree, newTree) => [{path:[], type:'SET_PROP', key:'id', value:'new'}, ...]",
    ],
    constraints: [
      "Recursively diff children",
      "path tracks position in tree",
      "Return empty array if trees are identical",
    ],
    functionName: "diffVdom",
    starterCode: `function diffVdom(oldTree, newTree, path) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ type: "div", props: { children: [] } }, { type: "div", props: { children: [] } }], expected: [], label: "identical trees" },
      { input: [{ type: "div", props: { children: [] } }, { type: "span", props: { children: [] } }], expected: [{ path: [], type: "REPLACE", newNode: { type: "span", props: { children: [] } } }], label: "different types" },
      { input: [{ type: "div", props: { id: "a", children: [] } }, { type: "div", props: { id: "b", children: [] } }], expected: [{ path: [], type: "SET_PROP", key: "id", value: "b" }], label: "changed prop" },
      { input: [{ type: "div", props: { id: "a", children: [] } }, { type: "div", props: { children: [] } }], expected: [{ path: [], type: "REMOVE_PROP", key: "id" }], label: "removed prop" },
    ],
    solution: `function diffVdom(oldTree, newTree, path = []) {
  if (oldTree === newTree) return [];
  if (typeof oldTree === 'string' || typeof newTree === 'string') {
    return oldTree === newTree ? [] : [{ path, type: 'REPLACE', newNode: newTree }];
  }
  if (!oldTree) return [{ path, type: 'CREATE', newNode: newTree }];
  if (!newTree) return [{ path, type: 'REMOVE' }];
  if (oldTree.type !== newTree.type) return [{ path, type: 'REPLACE', newNode: newTree }];
  const patches = [];
  const allKeys = new Set([...Object.keys(oldTree.props), ...Object.keys(newTree.props)]);
  for (const key of allKeys) {
    if (key === 'children') continue;
    if (!(key in newTree.props)) patches.push({ path, type: 'REMOVE_PROP', key });
    else if (!(key in oldTree.props) || !Object.is(oldTree.props[key], newTree.props[key]))
      patches.push({ path, type: 'SET_PROP', key, value: newTree.props[key] });
  }
  const maxLen = Math.max(oldTree.props.children.length, newTree.props.children.length);
  for (let i = 0; i < maxLen; i++) {
    patches.push(...diffVdom(oldTree.props.children[i] || null, newTree.props.children[i] || null, [...path, i]));
  }
  return patches;
}`,
  },
  {
    id: "react-reconcile-tree",
    title: "Tree Reconciliation Engine",
    difficulty: "10-advanced",
    category: "React",
    description:
      "Implement `reconcile` that takes an old vDOM tree, a new vDOM tree, and returns the operations log (array of strings describing what happened). Operations: 'CREATE tagName', 'REMOVE tagName', 'REPLACE oldTag->newTag', 'UPDATE tagName', 'REORDER tagName'. DFS order.",
    examples: [
      "reconcile(oldTree, newTree) => ['UPDATE div', 'REMOVE span', 'CREATE p']",
    ],
    constraints: [
      "DFS traversal order",
      "Text nodes: use 'TEXT' as tagName",
    ],
    functionName: "reconcile",
    starterCode: `function reconcile(oldTree, newTree) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ type: "div", props: { children: [] } }, { type: "div", props: { children: [] } }], expected: [], label: "identical" },
      { input: [null, { type: "div", props: { children: [] } }], expected: ["CREATE div"], label: "create" },
      { input: [{ type: "div", props: { children: [] } }, null], expected: ["REMOVE div"], label: "remove" },
      { input: [{ type: "div", props: { children: [] } }, { type: "span", props: { children: [] } }], expected: ["REPLACE div->span"], label: "replace" },
      { input: [{ type: "div", props: { id: "a", children: [] } }, { type: "div", props: { id: "b", children: [] } }], expected: ["UPDATE div"], label: "update props" },
    ],
    solution: `function reconcile(oldTree, newTree) {
  const ops = [];
  function walk(oldN, newN) {
    if (!oldN && !newN) return;
    if (!oldN) { ops.push('CREATE ' + (typeof newN === 'string' ? 'TEXT' : newN.type)); return; }
    if (!newN) { ops.push('REMOVE ' + (typeof oldN === 'string' ? 'TEXT' : oldN.type)); return; }
    if (typeof oldN === 'string' && typeof newN === 'string') {
      if (oldN !== newN) ops.push('REPLACE TEXT->TEXT');
      return;
    }
    if (typeof oldN === 'string' || typeof newN === 'string') {
      ops.push('REPLACE ' + (typeof oldN === 'string' ? 'TEXT' : oldN.type) + '->' + (typeof newN === 'string' ? 'TEXT' : newN.type));
      return;
    }
    if (oldN.type !== newN.type) { ops.push('REPLACE ' + oldN.type + '->' + newN.type); return; }
    const propsChanged = JSON.stringify({ ...oldN.props, children: null }) !== JSON.stringify({ ...newN.props, children: null });
    if (propsChanged) ops.push('UPDATE ' + oldN.type);
    const maxLen = Math.max(oldN.props.children.length, newN.props.children.length);
    for (let i = 0; i < maxLen; i++) {
      walk(oldN.props.children[i] || null, newN.props.children[i] || null);
    }
  }
  walk(oldTree, newTree);
  return ops;
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 11-12: Event Delegation & Batched Updates
  // ══════════════════════════════════════════════════════

  // ── Level 11 ──
  {
    id: "react-event-registry",
    title: "Event Listener Registry",
    difficulty: "11-advanced-high",
    category: "React",
    description:
      "Implement `createEventRegistry` that manages event listeners. Returns { on(element, event, handler), off(element, event, handler), emit(element, event, data), getListeners(element, event) }. Element is a string ID. Support multiple handlers per event.",
    examples: [
      "reg.on('btn', 'click', handler); reg.emit('btn', 'click', {x:1}); // calls handler with {x:1}",
    ],
    constraints: [
      "Multiple handlers per element per event",
      "off removes specific handler",
      "emit calls all handlers for that element+event",
    ],
    functionName: "createEventRegistry",
    starterCode: `function createEventRegistry() {\n  // Your code here\n}`,
    testCases: [
      { input: ["__test_registry_basic__"], expected: [1], label: "basic emit" },
      { input: ["__test_registry_multi__"], expected: [1, 2], label: "multiple handlers" },
      { input: ["__test_registry_off__"], expected: [], label: "removed handler" },
      { input: ["__test_registry_no_match__"], expected: [], label: "no matching listeners" },
    ],
    solution: `function createEventRegistry() {
  const listeners = {};
  return {
    on(element, event, handler) {
      const key = element + ':' + event;
      if (!listeners[key]) listeners[key] = [];
      listeners[key].push(handler);
    },
    off(element, event, handler) {
      const key = element + ':' + event;
      if (!listeners[key]) return;
      listeners[key] = listeners[key].filter(h => h !== handler);
    },
    emit(element, event, data) {
      const key = element + ':' + event;
      return (listeners[key] || []).map(h => h(data));
    },
    getListeners(element, event) {
      return listeners[element + ':' + event] || [];
    },
  };
}`,
  },
  {
    id: "react-event-delegation",
    title: "Event Delegation System",
    difficulty: "11-advanced-high",
    category: "React",
    description:
      "Implement `createEventDelegation` that simulates React's event delegation. Register handlers on a virtual root. When an event fires on a child, it bubbles up through the vDOM tree. Returns { register(path, eventType, handler), trigger(path, eventType, data) }. Path is array of indices from root.",
    examples: [
      "del.register([0,1], 'click', handler); del.trigger([0,1], 'click', {}); // handler called, then bubbles to [0], then []",
    ],
    constraints: [
      "Events bubble from target to root",
      "Handlers are called target-first, then ancestors",
      "Return array of handler return values",
    ],
    functionName: "createEventDelegation",
    starterCode: `function createEventDelegation() {\n  // Your code here\n}`,
    testCases: [
      { input: ["__test_delegation_basic__"], expected: ["child"], label: "target handler" },
      { input: ["__test_delegation_bubble__"], expected: ["child", "parent"], label: "bubbling" },
      { input: ["__test_delegation_stop__"], expected: ["child"], label: "stop propagation" },
    ],
    solution: `function createEventDelegation() {
  const handlers = {};
  return {
    register(path, eventType, handler) {
      const key = path.join(',') + ':' + eventType;
      if (!handlers[key]) handlers[key] = [];
      handlers[key].push(handler);
    },
    trigger(path, eventType, data) {
      const results = [];
      let stopped = false;
      const event = { ...data, stopPropagation() { stopped = true; } };
      for (let i = path.length; i >= 0; i--) {
        if (stopped) break;
        const currentPath = path.slice(0, i);
        const key = currentPath.join(',') + ':' + eventType;
        for (const handler of (handlers[key] || [])) {
          results.push(handler(event));
          if (stopped) break;
        }
      }
      return results;
    },
  };
}`,
  },
  {
    id: "react-synthetic-event",
    title: "Synthetic Event System",
    difficulty: "11-advanced-high",
    category: "React",
    description:
      "Implement `createSyntheticEvent` that wraps a native event object, adding: preventDefault(), stopPropagation(), isPropagationStopped(), isDefaultPrevented(), and event pooling (persist() to opt out of pooling). After the handler runs, pooled events have their properties nullified.",
    examples: [
      "const se = createSyntheticEvent({type:'click', target:'btn'}); se.type => 'click'; se.preventDefault(); se.isDefaultPrevented() => true",
    ],
    constraints: [
      "Copy native event properties",
      "Track prevented/stopped states",
      "Pooling: after handler, nullify unless persist() called",
    ],
    functionName: "createSyntheticEvent",
    starterCode: `function createSyntheticEvent(nativeEvent) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ type: "click", target: "btn" }], expected: { type: "click", target: "btn", defaultPrevented: false, propagationStopped: false }, label: "initial state" },
      { input: ["__test_synthetic_prevent__"], expected: { defaultPrevented: true }, label: "preventDefault" },
      { input: ["__test_synthetic_stop__"], expected: { propagationStopped: true }, label: "stopPropagation" },
      { input: ["__test_synthetic_pool__"], expected: { nullified: true }, label: "pooling nullifies" },
      { input: ["__test_synthetic_persist__"], expected: { nullified: false, type: "click" }, label: "persist prevents nullify" },
    ],
    solution: `function createSyntheticEvent(nativeEvent) {
  let defaultPrevented = false;
  let propagationStopped = false;
  let persisted = false;
  const event = {
    ...nativeEvent,
    preventDefault() { defaultPrevented = true; },
    stopPropagation() { propagationStopped = true; },
    isDefaultPrevented() { return defaultPrevented; },
    isPropagationStopped() { return propagationStopped; },
    persist() { persisted = true; },
    nullify() {
      if (!persisted) {
        for (const key of Object.keys(nativeEvent)) event[key] = null;
      }
    },
  };
  return event;
}`,
  },

  // ── Level 12 ──
  {
    id: "react-batch-updates",
    title: "Batched State Updates",
    difficulty: "12-expert-low",
    category: "React",
    description:
      "Implement `createBatcher` that batches multiple setState calls into a single render. Returns { setState(updater), flushSync(fn), getRenderCount(), getState() }. setState queues updates; they only apply on next flush. flushSync runs fn and immediately flushes.",
    examples: [
      "batcher.setState(s => s+1); batcher.setState(s => s+1); // queued, not applied yet; batcher.flush(); // now state is +2, one render",
    ],
    constraints: [
      "Queue updates, don't apply immediately",
      "flush applies all queued updates at once (one render)",
      "flushSync immediately applies",
    ],
    functionName: "createBatcher",
    starterCode: `function createBatcher(initialState) {\n  // Your code here\n}`,
    testCases: [
      { input: ["__test_batch_basic__"], expected: { state: 2, renders: 1 }, label: "batch two updates" },
      { input: ["__test_batch_sync__"], expected: { state: 1, renders: 1 }, label: "flushSync" },
      { input: ["__test_batch_multiple_flush__"], expected: { state: 3, renders: 2 }, label: "multiple flushes" },
    ],
    solution: `function createBatcher(initialState) {
  let state = initialState;
  let renderCount = 0;
  const queue = [];
  return {
    setState(updater) { queue.push(updater); },
    flush() {
      if (queue.length === 0) return;
      while (queue.length > 0) {
        const updater = queue.shift();
        state = typeof updater === 'function' ? updater(state) : updater;
      }
      renderCount++;
    },
    flushSync(fn) {
      fn();
      if (queue.length === 0) return;
      while (queue.length > 0) {
        const updater = queue.shift();
        state = typeof updater === 'function' ? updater(state) : updater;
      }
      renderCount++;
    },
    getRenderCount() { return renderCount; },
    getState() { return state; },
  };
}`,
  },
  {
    id: "react-transition-lanes",
    title: "Update Priority Lanes",
    difficulty: "12-expert-low",
    category: "React",
    description:
      "Implement `createUpdateQueue` with priority lanes. Updates have priorities: 'sync' (immediate), 'default' (normal), 'transition' (low). processUpdates(lane) applies only updates of that priority or higher. Returns { enqueue(update, lane), processUpdates(lane), getState() }.",
    examples: [
      "q.enqueue(s => s+1, 'sync'); q.enqueue(s => s+10, 'transition'); q.processUpdates('sync'); // only +1 applied",
    ],
    constraints: [
      "Priority order: sync > default > transition",
      "processUpdates applies all updates at or above the given lane",
      "Applied updates are removed from queue",
    ],
    functionName: "createUpdateQueue",
    starterCode: `function createUpdateQueue(initialState) {\n  // Your code here\n}`,
    testCases: [
      { input: ["__test_lanes_sync__"], expected: 1, label: "sync only" },
      { input: ["__test_lanes_all__"], expected: 11, label: "process all lanes" },
      { input: ["__test_lanes_default__"], expected: 3, label: "default and above" },
    ],
    solution: `function createUpdateQueue(initialState) {
  let state = initialState;
  const queue = [];
  const priority = { sync: 3, default: 2, transition: 1 };
  return {
    enqueue(updater, lane = 'default') {
      queue.push({ updater, lane });
    },
    processUpdates(lane = 'transition') {
      const minPriority = priority[lane];
      const toApply = [];
      const remaining = [];
      for (const item of queue) {
        if (priority[item.lane] >= minPriority) toApply.push(item);
        else remaining.push(item);
      }
      queue.length = 0;
      queue.push(...remaining);
      for (const item of toApply) {
        state = typeof item.updater === 'function' ? item.updater(state) : item.updater;
      }
    },
    getState() { return state; },
  };
}`,
  },
  {
    id: "react-commit-phase",
    title: "Render & Commit Phase Separation",
    difficulty: "12-expert-low",
    category: "React",
    description:
      "Implement `createRenderer` that separates render and commit phases. render(component, props) returns a vDOM (render phase, pure). commit(vdom) produces side effects log (commit phase). Returns { render, commit, getLog }. This simulates React's two-phase rendering.",
    examples: [
      "renderer.render(comp, props) produces vdom; renderer.commit(vdom) logs operations",
    ],
    constraints: [
      "render phase must be pure (no side effects)",
      "commit phase records operations in log",
      "Log entries: 'CREATE type', 'UPDATE type', etc.",
    ],
    functionName: "createRenderer",
    starterCode: `function createRenderer() {\n  // Your code here\n}`,
    testCases: [
      { input: ["__test_renderer_basic__"], expected: ["CREATE div", "CREATE span"], label: "initial render + commit" },
      { input: ["__test_renderer_update__"], expected: ["CREATE div", "UPDATE div"], label: "render then update" },
    ],
    solution: `function createRenderer() {
  const log = [];
  let committed = null;
  return {
    render(component, props) {
      return component(props);
    },
    commit(vdom) {
      function walk(node, old) {
        if (typeof node === 'string') return;
        if (!old) {
          log.push('CREATE ' + node.type);
          node.props.children.forEach(c => walk(c, null));
        } else if (node.type !== old.type) {
          log.push('REPLACE ' + old.type + '->' + node.type);
        } else {
          const propsChanged = JSON.stringify({...node.props, children: null}) !== JSON.stringify({...old.props, children: null});
          if (propsChanged) log.push('UPDATE ' + node.type);
          const max = Math.max(node.props.children.length, (old.props.children || []).length);
          for (let i = 0; i < max; i++) walk(node.props.children[i], (old.props.children || [])[i]);
        }
      }
      walk(vdom, committed);
      committed = vdom;
    },
    getLog() { return [...log]; },
  };
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 13-14: useMemo, useCallback, React.memo
  // ══════════════════════════════════════════════════════

  // ── Level 13 ──
  {
    id: "react-use-memo-sim",
    title: "Implement useMemo",
    difficulty: "13-expert",
    category: "React",
    description:
      "Implement `createUseMemo` factory that returns a useMemo(factory, deps) function. It caches the result of factory() and only recomputes when deps change (shallow comparison). Track computation count.",
    examples: [
      "const useMemo = createUseMemo(); const val = useMemo(() => expensiveCalc(), [a, b]); // only recalculates if a or b changes",
    ],
    constraints: [
      "Cache result per hook instance (by index)",
      "Shallow compare deps arrays",
      "Return cached value if deps unchanged",
    ],
    functionName: "createUseMemo",
    starterCode: `function createUseMemo() {\n  // Your code here\n}`,
    testCases: [
      { input: ["__test_memo_basic__"], expected: { value: 10, computeCount: 1 }, label: "computed once" },
      { input: ["__test_memo_recompute__"], expected: { value: 20, computeCount: 2 }, label: "recomputes on dep change" },
      { input: ["__test_memo_cached__"], expected: { value: 10, computeCount: 1 }, label: "cached when deps same" },
    ],
    solution: `function createUseMemo() {
  const cache = [];
  let index = 0;
  let computeCount = 0;
  function useMemo(factory, deps) {
    const i = index++;
    if (cache[i]) {
      const depsChanged = !deps || deps.some((d, j) => !Object.is(d, cache[i].deps[j]));
      if (!depsChanged) return cache[i].value;
    }
    computeCount++;
    const value = factory();
    cache[i] = { value, deps };
    return value;
  }
  useMemo.resetIndex = () => { index = 0; };
  useMemo.getComputeCount = () => computeCount;
  return useMemo;
}`,
  },
  {
    id: "react-use-callback-sim",
    title: "Implement useCallback",
    difficulty: "13-expert",
    category: "React",
    description:
      "Implement `createUseCallback` that returns a useCallback(fn, deps) function. It returns the same function reference if deps haven't changed. This is essentially useMemo(() => fn, deps).",
    examples: [
      "const cb1 = useCallback(handler, [a]); const cb2 = useCallback(handler, [a]); cb1 === cb2 // true if same deps",
    ],
    constraints: [
      "Return same function reference if deps unchanged",
      "New reference if deps change",
    ],
    functionName: "createUseCallback",
    starterCode: `function createUseCallback() {\n  // Your code here\n}`,
    testCases: [
      { input: ["__test_callback_same__"], expected: true, label: "same ref when deps unchanged" },
      { input: ["__test_callback_diff__"], expected: false, label: "new ref when deps change" },
      { input: ["__test_callback_works__"], expected: 6, label: "returned function works" },
    ],
    solution: `function createUseCallback() {
  const cache = [];
  let index = 0;
  function useCallback(fn, deps) {
    const i = index++;
    if (cache[i]) {
      const depsChanged = deps.some((d, j) => !Object.is(d, cache[i].deps[j]));
      if (!depsChanged) return cache[i].fn;
    }
    cache[i] = { fn, deps };
    return fn;
  }
  useCallback.resetIndex = () => { index = 0; };
  return useCallback;
}`,
  },
  {
    id: "react-memo-component",
    title: "Implement React.memo",
    difficulty: "13-expert",
    category: "React",
    description:
      "Implement `memo` that wraps a component function and returns a memoized version. The memoized component only re-renders (calls the original function) if props have changed (shallow comparison). Optionally takes a custom comparison function.",
    examples: [
      "const MemoComp = memo(MyComp); MemoComp({a:1}) renders; MemoComp({a:1}) returns cached result",
    ],
    constraints: [
      "Default: shallow comparison of all props",
      "Custom compare: compare(prevProps, nextProps) returns true if equal",
      "Track render count",
    ],
    functionName: "memo",
    starterCode: `function memo(component, compare) {\n  // Your code here\n}`,
    testCases: [
      { input: ["__test_memo_comp_basic__"], expected: { result: "div-1", renderCount: 1 }, label: "cached on same props" },
      { input: ["__test_memo_comp_rerender__"], expected: { result: "div-2", renderCount: 2 }, label: "re-renders on prop change" },
      { input: ["__test_memo_comp_custom__"], expected: { renderCount: 1 }, label: "custom comparator" },
    ],
    solution: `function memo(component, compare) {
  let lastProps = null;
  let lastResult = null;
  let renderCount = 0;
  const defaultCompare = (a, b) => {
    if (a === b) return true;
    if (!a || !b) return false;
    const keysA = Object.keys(a);
    const keysB = Object.keys(b);
    if (keysA.length !== keysB.length) return false;
    return keysA.every(k => Object.is(a[k], b[k]));
  };
  const areEqual = compare || defaultCompare;
  const memoized = (props) => {
    if (lastProps !== null && areEqual(lastProps, props)) return lastResult;
    renderCount++;
    lastResult = component(props);
    lastProps = props;
    return lastResult;
  };
  memoized.getRenderCount = () => renderCount;
  return memoized;
}`,
  },

  // ── Level 14 ──
  {
    id: "react-should-update",
    title: "shouldComponentUpdate Logic",
    difficulty: "14-expert-high",
    category: "React",
    description:
      "Implement `shouldUpdate` that takes prevProps, nextProps, prevState, nextState, and returns whether a component should re-render. Perform shallow comparison on both props and state. If either has changed, return true.",
    examples: [
      "shouldUpdate({a:1}, {a:1}, {x:1}, {x:1}) => false",
      "shouldUpdate({a:1}, {a:2}, {x:1}, {x:1}) => true",
    ],
    constraints: [
      "Shallow compare both props and state",
      "Return true if either changed",
      "Handle null/undefined gracefully",
    ],
    functionName: "shouldUpdate",
    starterCode: `function shouldUpdate(prevProps, nextProps, prevState, nextState) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ a: 1 }, { a: 1 }, { x: 1 }, { x: 1 }], expected: false, label: "nothing changed" },
      { input: [{ a: 1 }, { a: 2 }, { x: 1 }, { x: 1 }], expected: true, label: "props changed" },
      { input: [{ a: 1 }, { a: 1 }, { x: 1 }, { x: 2 }], expected: true, label: "state changed" },
      { input: [null, null, null, null], expected: false, label: "all null" },
      { input: [{}, { a: 1 }, {}, {}], expected: true, label: "prop added" },
    ],
    solution: `function shouldUpdate(prevProps, nextProps, prevState, nextState) {
  function shallowDiff(a, b) {
    if (Object.is(a, b)) return false;
    if (!a || !b || typeof a !== 'object' || typeof b !== 'object') return true;
    const keysA = Object.keys(a);
    const keysB = Object.keys(b);
    if (keysA.length !== keysB.length) return true;
    return keysA.some(k => !Object.is(a[k], b[k]));
  }
  return shallowDiff(prevProps, nextProps) || shallowDiff(prevState, nextState);
}`,
  },
  {
    id: "react-memoize-selector",
    title: "Memoized Selector (Reselect)",
    difficulty: "14-expert-high",
    category: "React",
    description:
      "Implement `createSelector` similar to Reselect. Takes an array of input selector functions and a result function. The result function only recomputes when the input selector outputs change. Returns a memoized selector function.",
    examples: [
      "const sel = createSelector([s => s.items], items => items.filter(i => i.active)); sel(state) // cached if items ref same",
    ],
    constraints: [
      "Input selectors extract values from state",
      "Result function only called if inputs changed",
      "Use reference equality for input comparisons",
    ],
    functionName: "createSelector",
    starterCode: `function createSelector(inputSelectors, resultFn) {\n  // Your code here\n}`,
    testCases: [
      { input: ["__test_selector_basic__"], expected: { result: 6, computeCount: 1 }, label: "basic memoization" },
      { input: ["__test_selector_recompute__"], expected: { result: 10, computeCount: 2 }, label: "recompute on change" },
      { input: ["__test_selector_multi_input__"], expected: { result: 15, computeCount: 1 }, label: "multiple input selectors" },
    ],
    solution: `function createSelector(inputSelectors, resultFn) {
  let lastInputs = null;
  let lastResult = null;
  let computeCount = 0;
  const selector = (state) => {
    const inputs = inputSelectors.map(sel => sel(state));
    if (lastInputs && inputs.every((val, i) => Object.is(val, lastInputs[i]))) {
      return lastResult;
    }
    computeCount++;
    lastInputs = inputs;
    lastResult = resultFn(...inputs);
    return lastResult;
  };
  selector.getComputeCount = () => computeCount;
  return selector;
}`,
  },
  {
    id: "react-render-bail",
    title: "Render Bailout Optimizer",
    difficulty: "14-expert-high",
    category: "React",
    description:
      "Implement `optimizeRenders` that takes a sequence of render requests (each with props and state) and determines which ones actually need to re-render vs bail out. Return indices of renders that actually execute. Use shallow comparison.",
    examples: [
      "optimizeRenders([{props:{a:1},state:{x:1}}, {props:{a:1},state:{x:1}}, {props:{a:2},state:{x:1}}]) => [0, 2]",
    ],
    constraints: [
      "First render always executes",
      "Subsequent render only if props or state changed (shallow)",
      "Return array of indices that render",
    ],
    functionName: "optimizeRenders",
    starterCode: `function optimizeRenders(renderRequests) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ props: { a: 1 }, state: { x: 1 } }, { props: { a: 1 }, state: { x: 1 } }]], expected: [0], label: "skip duplicate" },
      { input: [[{ props: { a: 1 }, state: {} }, { props: { a: 2 }, state: {} }]], expected: [0, 1], label: "props changed" },
      { input: [[{ props: {}, state: { x: 1 } }, { props: {}, state: { x: 2 } }, { props: {}, state: { x: 2 } }]], expected: [0, 1], label: "state change then stable" },
      { input: [[{ props: { a: 1 }, state: {} }]], expected: [0], label: "single render" },
    ],
    solution: `function optimizeRenders(renderRequests) {
  const indices = [0];
  function shallowDiff(a, b) {
    const keysA = Object.keys(a);
    const keysB = Object.keys(b);
    if (keysA.length !== keysB.length) return true;
    return keysA.some(k => !Object.is(a[k], b[k]));
  }
  for (let i = 1; i < renderRequests.length; i++) {
    const prev = renderRequests[indices[indices.length - 1]];
    const curr = renderRequests[i];
    if (shallowDiff(prev.props, curr.props) || shallowDiff(prev.state, curr.state)) {
      indices.push(i);
    }
  }
  return indices;
}`,
  },
  {
    id: "react-pure-component",
    title: "PureComponent Lifecycle",
    difficulty: "14-expert-high",
    category: "React",
    description:
      "Implement `createPureComponent` that simulates a class-like PureComponent with lifecycle methods. Returns an object with { render(props, state), setState(partial), shouldComponentUpdate auto-implemented }. Track lifecycle calls: render, shouldComponentUpdate.",
    examples: [
      "comp.render({a:1}, {x:1}); comp.setState({x:2}); // triggers shouldComponentUpdate, then render if changed",
    ],
    constraints: [
      "shouldComponentUpdate uses shallow comparison",
      "setState merges partial state",
      "Track lifecycle call sequence",
    ],
    functionName: "createPureComponent",
    starterCode: `function createPureComponent(renderFn) {\n  // Your code here\n}`,
    testCases: [
      { input: ["__test_pure_basic__"], expected: { renderCount: 1, lifecycle: ["render"] }, label: "initial render" },
      { input: ["__test_pure_skip__"], expected: { renderCount: 1, lifecycle: ["render", "shouldComponentUpdate"] }, label: "skip when same" },
      { input: ["__test_pure_update__"], expected: { renderCount: 2, lifecycle: ["render", "shouldComponentUpdate", "render"] }, label: "update when changed" },
    ],
    solution: `function createPureComponent(renderFn) {
  let currentProps = null;
  let currentState = {};
  let renderCount = 0;
  const lifecycle = [];
  function shallowEqual(a, b) {
    if (Object.is(a, b)) return true;
    if (!a || !b) return false;
    const keys = Object.keys(a);
    if (keys.length !== Object.keys(b).length) return false;
    return keys.every(k => Object.is(a[k], b[k]));
  }
  return {
    render(props, state) {
      currentProps = props;
      currentState = state || currentState;
      renderCount++;
      lifecycle.push('render');
      return renderFn(currentProps, currentState);
    },
    setState(partial) {
      const nextState = { ...currentState, ...partial };
      lifecycle.push('shouldComponentUpdate');
      if (!shallowEqual(currentState, nextState)) {
        currentState = nextState;
        renderCount++;
        lifecycle.push('render');
        return renderFn(currentProps, currentState);
      }
      return null;
    },
    getRenderCount: () => renderCount,
    getLifecycle: () => [...lifecycle],
  };
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 15-16: Fiber Architecture & Concurrent Rendering
  // ══════════════════════════════════════════════════════

  // ── Level 15 ──
  {
    id: "react-work-unit",
    title: "Fiber Work Unit",
    difficulty: "15-master-low",
    category: "React",
    description:
      "Implement `createFiberTree` that converts a vDOM tree into a fiber tree. Each fiber node has: { type, props, child (first child), sibling (next sibling), parent, alternate (old fiber) }. Build using child/sibling linked list structure.",
    examples: [
      "createFiberTree({type:'div', props:{children:[{type:'span',props:{children:[]}}]}}) builds linked fiber structure",
    ],
    constraints: [
      "First child is the 'child' pointer",
      "Subsequent children are linked via 'sibling'",
      "Each fiber points to its parent",
    ],
    functionName: "createFiberTree",
    starterCode: `function createFiberTree(vdom) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ type: "div", props: { children: [] } }], expected: { type: "div", child: null, sibling: null }, label: "leaf node" },
      { input: [{ type: "div", props: { children: [{ type: "span", props: { children: [] } }] } }], expected: { type: "div", childType: "span", childSibling: null }, label: "one child" },
      { input: [{ type: "div", props: { children: [{ type: "a", props: { children: [] } }, { type: "b", props: { children: [] } }] } }], expected: { type: "div", childType: "a", childSiblingType: "b" }, label: "two children as sibling list" },
    ],
    solution: `function createFiberTree(vdom, parent = null) {
  if (typeof vdom === 'string') return { type: 'TEXT', props: { nodeValue: vdom }, child: null, sibling: null, parent };
  const fiber = { type: vdom.type, props: vdom.props, child: null, sibling: null, parent, alternate: null };
  const children = (vdom.props.children || []).filter(c => c != null);
  let prevChild = null;
  for (const childVdom of children) {
    const childFiber = createFiberTree(childVdom, fiber);
    if (!prevChild) fiber.child = childFiber;
    else prevChild.sibling = childFiber;
    prevChild = childFiber;
  }
  return fiber;
}`,
  },
  {
    id: "react-fiber-traversal",
    title: "Fiber Tree Traversal",
    difficulty: "15-master-low",
    category: "React",
    description:
      "Implement `traverseFiber` that walks a fiber tree in work-loop order (child first, then sibling, then uncle). Return array of types visited. This simulates React's performUnitOfWork traversal pattern.",
    examples: [
      "Given fiber: div -> (span, p), traversal visits: div, span, p",
    ],
    constraints: [
      "Visit current node, then go to child",
      "If no child, go to sibling",
      "If no sibling, go up to parent's sibling",
      "Stop when returning to root",
    ],
    functionName: "traverseFiber",
    starterCode: `function traverseFiber(rootFiber) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ type: "div", child: null, sibling: null, parent: null }], expected: ["div"], label: "single node" },
      { input: [{ type: "div", child: { type: "span", child: null, sibling: null, parent: "ref" }, sibling: null, parent: null }], expected: ["div", "span"], label: "parent-child" },
      { input: ["__test_fiber_traversal__"], expected: ["div", "span", "p", "a"], label: "complex tree" },
    ],
    solution: `function traverseFiber(rootFiber) {
  const result = [];
  let fiber = rootFiber;
  while (fiber) {
    result.push(fiber.type);
    if (fiber.child) { fiber = fiber.child; continue; }
    if (fiber === rootFiber) break;
    while (fiber && !fiber.sibling) {
      fiber = fiber.parent;
      if (fiber === rootFiber || !fiber) return result;
    }
    if (fiber) fiber = fiber.sibling;
  }
  return result;
}`,
  },
  {
    id: "react-priority-queue",
    title: "Scheduler Priority Queue",
    difficulty: "15-master-low",
    category: "React",
    description:
      "Implement `createScheduler` that manages work units with priorities. Returns { schedule(work, priority), processNext(), processAll(deadline) }. Priority: 1=Immediate, 2=UserBlocking, 3=Normal, 4=Low, 5=Idle. processAll runs work until deadline (ms) is exceeded.",
    examples: [
      "sched.schedule(work1, 3); sched.schedule(work2, 1); sched.processNext() runs work2 first (higher priority)",
    ],
    constraints: [
      "Lower number = higher priority",
      "processNext handles highest priority work",
      "processAll respects time deadline",
    ],
    functionName: "createScheduler",
    starterCode: `function createScheduler() {\n  // Your code here\n}`,
    testCases: [
      { input: ["__test_scheduler_priority__"], expected: [1, 2, 3], label: "processes in priority order" },
      { input: ["__test_scheduler_same_priority__"], expected: [1, 2], label: "FIFO for same priority" },
      { input: ["__test_scheduler_empty__"], expected: null, label: "empty queue returns null" },
    ],
    solution: `function createScheduler() {
  const queue = [];
  return {
    schedule(work, priority = 3) {
      queue.push({ work, priority, order: queue.length });
      queue.sort((a, b) => a.priority - b.priority || a.order - b.order);
    },
    processNext() {
      if (queue.length === 0) return null;
      const item = queue.shift();
      return item.work();
    },
    processAll(deadline = Infinity) {
      const results = [];
      const start = Date.now();
      while (queue.length > 0 && (Date.now() - start) < deadline) {
        results.push(queue.shift().work());
      }
      return results;
    },
    getPending() { return queue.length; },
  };
}`,
  },

  // ── Level 16 ──
  {
    id: "react-concurrent-mode",
    title: "Concurrent Mode Simulation",
    difficulty: "16-master",
    category: "React",
    description:
      "Implement `createConcurrentRenderer` that processes a fiber tree in chunks (time-sliced). Returns { startRender(fiberRoot), workLoop(timeSlice), isComplete() }. workLoop processes fibers one at a time until time runs out or tree is done.",
    examples: [
      "renderer.startRender(root); renderer.workLoop(5); // processes up to 5ms of work; renderer.isComplete() checks if done",
    ],
    constraints: [
      "Process one fiber per unit of work",
      "Track current work-in-progress fiber",
      "Resume from where left off",
      "Return processed fiber types for each workLoop call",
    ],
    functionName: "createConcurrentRenderer",
    starterCode: `function createConcurrentRenderer() {\n  // Your code here\n}`,
    testCases: [
      { input: ["__test_concurrent_basic__"], expected: { processed: ["div", "span", "p"], complete: true }, label: "processes all fibers" },
      { input: ["__test_concurrent_chunked__"], expected: { chunk1: ["div"], chunk2: ["span", "p"], complete: true }, label: "time-sliced chunks" },
    ],
    solution: `function createConcurrentRenderer() {
  let wipFiber = null;
  let processed = [];
  let complete = false;
  function getNext(fiber, root) {
    if (fiber.child) return fiber.child;
    let current = fiber;
    while (current && current !== root) {
      if (current.sibling) return current.sibling;
      current = current.parent;
    }
    return null;
  }
  return {
    startRender(root) { wipFiber = root; processed = []; complete = false; },
    workLoop(maxUnits = Infinity) {
      const batch = [];
      let units = 0;
      while (wipFiber && units < maxUnits) {
        batch.push(wipFiber.type);
        processed.push(wipFiber.type);
        wipFiber = getNext(wipFiber, null);
        units++;
      }
      if (!wipFiber) complete = true;
      return batch;
    },
    isComplete() { return complete; },
    getProcessed() { return [...processed]; },
  };
}`,
  },
  {
    id: "react-suspense-sim",
    title: "Suspense Boundary Simulation",
    difficulty: "16-master",
    category: "React",
    description:
      "Implement `createSuspense` that simulates React Suspense. A component can 'throw a promise' to indicate loading. The suspense boundary catches it and shows fallback. When the promise resolves, re-render with actual content. Returns { render(component, fallback), resolve(key), getOutput() }.",
    examples: [
      "suspense.render(() => { throw promise; }, 'Loading...') => shows fallback; after resolve => shows component result",
    ],
    constraints: [
      "Catch thrown promises (simulate with thrown string keys)",
      "Show fallback while suspended",
      "Re-render with actual content after resolve",
    ],
    functionName: "createSuspense",
    starterCode: `function createSuspense() {\n  // Your code here\n}`,
    testCases: [
      { input: ["__test_suspense_fallback__"], expected: "Loading...", label: "shows fallback" },
      { input: ["__test_suspense_resolve__"], expected: "Content!", label: "shows content after resolve" },
      { input: ["__test_suspense_no_throw__"], expected: "Immediate", label: "no suspension" },
    ],
    solution: `function createSuspense() {
  const resolved = new Map();
  let output = null;
  return {
    render(component, fallback) {
      try {
        output = component(resolved);
      } catch (e) {
        if (typeof e === 'string') output = fallback;
        else throw e;
      }
      return output;
    },
    resolve(key, value) { resolved.set(key, value); },
    getOutput() { return output; },
    getResolved() { return resolved; },
  };
}`,
  },
  {
    id: "react-error-boundary",
    title: "Error Boundary Simulation",
    difficulty: "16-master",
    category: "React",
    description:
      "Implement `createErrorBoundary` that wraps component rendering and catches errors. Returns { render(component, props, fallbackFn), getError(), reset() }. fallbackFn receives the error and returns fallback vDOM. Catches errors in render phase only.",
    examples: [
      "boundary.render(throwingComp, {}, err => ({type:'div',props:{children:[err.message]}})) => shows fallback",
    ],
    constraints: [
      "Catch errors thrown during component render",
      "Pass error to fallback function",
      "reset() clears the error state",
      "Once in error state, always render fallback until reset",
    ],
    functionName: "createErrorBoundary",
    starterCode: `function createErrorBoundary() {\n  // Your code here\n}`,
    testCases: [
      { input: ["__test_boundary_normal__"], expected: { type: "div", props: { children: ["ok"] } }, label: "normal render" },
      { input: ["__test_boundary_error__"], expected: { type: "div", props: { children: ["Error: boom"] } }, label: "catches error" },
      { input: ["__test_boundary_reset__"], expected: { hasError: false }, label: "reset clears error" },
    ],
    solution: `function createErrorBoundary() {
  let error = null;
  return {
    render(component, props, fallbackFn) {
      if (error) return fallbackFn(error);
      try {
        return component(props);
      } catch (e) {
        error = e;
        return fallbackFn(e);
      }
    },
    getError() { return error; },
    reset() { error = null; },
  };
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 17-18: Server Components, Hydration, SSR
  // ══════════════════════════════════════════════════════

  // ── Level 17 ──
  {
    id: "react-server-component",
    title: "Server Component Serialization",
    difficulty: "17-master-high",
    category: "React",
    description:
      "Implement `serializeComponent` that takes a component tree and serializes it for sending to client. Server components (marked with isServer: true) are rendered to their vDOM output. Client components (isServer: false) are serialized as references { $$type: 'client-ref', id, props }.",
    examples: [
      "serializeComponent(serverComp) => fully rendered vDOM; serializeComponent(clientComp) => { $$type: 'client-ref', id, props }",
    ],
    constraints: [
      "Server components: execute and include output",
      "Client components: serialize as reference",
      "Handle nested server/client boundaries",
    ],
    functionName: "serializeComponent",
    starterCode: `function serializeComponent(component) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ isServer: true, id: "s1", render: "__server_render_div__", props: {} }], expected: { type: "div", props: { children: ["server content"] } }, label: "server component rendered" },
      { input: [{ isServer: false, id: "c1", props: { text: "hi" } }], expected: { "$$type": "client-ref", id: "c1", props: { text: "hi" } }, label: "client component reference" },
    ],
    solution: `function serializeComponent(component) {
  if (!component.isServer) {
    return { '$$type': 'client-ref', id: component.id, props: component.props };
  }
  const result = component.render(component.props);
  if (result && result.props && result.props.children) {
    result.props.children = result.props.children.map(child => {
      if (child && typeof child === 'object' && 'isServer' in child) return serializeComponent(child);
      return child;
    });
  }
  return result;
}`,
  },
  {
    id: "react-hydration",
    title: "Hydration Mismatch Detector",
    difficulty: "17-master-high",
    category: "React",
    description:
      "Implement `detectHydrationMismatches` that compares server-rendered HTML structure (as vDOM) with client-rendered vDOM. Return an array of mismatch descriptions. Types of mismatches: type mismatch, text mismatch, missing children, extra children, attribute mismatch.",
    examples: [
      "detectHydrationMismatches(serverVdom, clientVdom) => ['Type mismatch at /0: div vs span']",
    ],
    constraints: [
      "Report path of each mismatch",
      "Path format: /0/1 means first child's second child",
      "Check type, text content, children count, and props",
    ],
    functionName: "detectHydrationMismatches",
    starterCode: `function detectHydrationMismatches(server, client, path) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ type: "div", props: { children: ["hi"] } }, { type: "div", props: { children: ["hi"] } }], expected: [], label: "matching trees" },
      { input: [{ type: "div", props: { children: [] } }, { type: "span", props: { children: [] } }], expected: ["Type mismatch at /: div vs span"], label: "type mismatch" },
      { input: [{ type: "div", props: { children: ["hello"] } }, { type: "div", props: { children: ["world"] } }], expected: ["Text mismatch at /0: hello vs world"], label: "text mismatch" },
      { input: [{ type: "div", props: { children: ["a", "b"] } }, { type: "div", props: { children: ["a"] } }], expected: ["Children count mismatch at /: 2 vs 1"], label: "children count" },
    ],
    solution: `function detectHydrationMismatches(server, client, path = '/') {
  const mismatches = [];
  if (typeof server === 'string' && typeof client === 'string') {
    if (server !== client) mismatches.push('Text mismatch at ' + path + ': ' + server + ' vs ' + client);
    return mismatches;
  }
  if (typeof server === 'string' || typeof client === 'string') {
    mismatches.push('Type mismatch at ' + path + ': ' + (typeof server === 'string' ? 'text' : server.type) + ' vs ' + (typeof client === 'string' ? 'text' : client.type));
    return mismatches;
  }
  if (server.type !== client.type) {
    mismatches.push('Type mismatch at ' + path + ': ' + server.type + ' vs ' + client.type);
    return mismatches;
  }
  const sc = server.props.children || [];
  const cc = client.props.children || [];
  if (sc.length !== cc.length) {
    mismatches.push('Children count mismatch at ' + path + ': ' + sc.length + ' vs ' + cc.length);
    return mismatches;
  }
  for (let i = 0; i < sc.length; i++) {
    mismatches.push(...detectHydrationMismatches(sc[i], cc[i], path + (path === '/' ? '' : '/') + i));
  }
  return mismatches;
}`,
  },
  {
    id: "react-streaming-chunks",
    title: "Streaming SSR Chunks",
    difficulty: "17-master-high",
    category: "React",
    description:
      "Implement `streamRender` that renders a vDOM tree to HTML chunks. Suspense boundaries create chunk boundaries. Returns an array of { id, html, dependencies } chunks. The first chunk is the shell, subsequent chunks replace suspense fallbacks.",
    examples: [
      "streamRender(tree) => [{id:'shell', html:'<div><!--$s1--></div>'}, {id:'s1', html:'<p>loaded</p>'}]",
    ],
    constraints: [
      "Suspense nodes have type: 'Suspense', fallback prop",
      "Replace suspense content with placeholder comment",
      "Each suspended chunk has a unique ID",
    ],
    functionName: "streamRender",
    starterCode: `function streamRender(vdom) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ type: "div", props: { children: ["hello"] } }], expected: [{ id: "shell", html: "<div>hello</div>", dependencies: [] }], label: "no suspense" },
      { input: [{ type: "div", props: { children: [{ type: "Suspense", props: { fallback: "Loading...", children: [{ type: "p", props: { children: ["content"] } }] } }] } }], expected: [{ id: "shell", html: "<div><!--$s0-->Loading...</div>", dependencies: ["s0"] }, { id: "s0", html: "<p>content</p>", dependencies: [] }], label: "with suspense boundary" },
    ],
    solution: `function streamRender(vdom) {
  const chunks = [];
  let suspenseId = 0;
  const deps = [];
  function renderNode(node) {
    if (typeof node === 'string') return node;
    if (node.type === 'Suspense') {
      const id = 's' + suspenseId++;
      deps.push(id);
      const childHtml = node.props.children.map(c => renderNode(c)).join('');
      chunks.push({ id, html: childHtml, dependencies: [] });
      return '<!--$' + id + '-->' + (node.props.fallback || '');
    }
    const children = (node.props.children || []).map(c => renderNode(c)).join('');
    return '<' + node.type + '>' + children + '</' + node.type + '>';
  }
  const html = renderNode(vdom);
  chunks.unshift({ id: 'shell', html, dependencies: [...deps] });
  return chunks;
}`,
  },

  // ── Level 18 ──
  {
    id: "react-rsc-protocol",
    title: "RSC Wire Protocol Parser",
    difficulty: "18-grandmaster",
    category: "React",
    description:
      "Implement `parseRSCPayload` that parses a simplified React Server Components wire protocol. Input is an array of row strings like 'J0:{\"type\":\"div\",...}' (JSON row), 'M1:{\"id\":\"./Button\"}' (module reference). Build the component tree from these references.",
    examples: [
      "parseRSCPayload(['J0:{\"type\":\"div\",\"children\":[\"@1\"]}', 'M1:{\"id\":\"Button\"}']) => resolved tree",
    ],
    constraints: [
      "J rows are JSON vDOM chunks",
      "M rows are module references",
      "@N in children references row N",
      "Resolve all references recursively",
    ],
    functionName: "parseRSCPayload",
    starterCode: `function parseRSCPayload(rows) {\n  // Your code here\n}`,
    testCases: [
      { input: [["J0:{\"type\":\"div\",\"props\":{\"children\":[\"hello\"]}}"]], expected: { type: "div", props: { children: ["hello"] } }, label: "simple JSON row" },
      { input: [["J0:{\"type\":\"div\",\"props\":{\"children\":[\"@1\"]}}", "J1:{\"type\":\"span\",\"props\":{\"children\":[\"inner\"]}}"]], expected: { type: "div", props: { children: [{ type: "span", props: { children: ["inner"] } }] } }, label: "resolved references" },
      { input: [["J0:{\"type\":\"div\",\"props\":{\"children\":[\"@M1\"]}}", "M1:{\"id\":\"Button\",\"name\":\"Button\"}"]], expected: { type: "div", props: { children: [{ "$$type": "module-ref", id: "Button", name: "Button" }] } }, label: "module reference" },
    ],
    solution: `function parseRSCPayload(rows) {
  const entries = {};
  for (const row of rows) {
    const type = row[0];
    const idEnd = row.indexOf(':');
    const id = row.substring(1, idEnd);
    const data = JSON.parse(row.substring(idEnd + 1));
    entries[type + id] = { type: type, data };
  }
  function resolve(key) {
    const entry = entries[key];
    if (!entry) return null;
    if (entry.type === 'M') return { '$$type': 'module-ref', ...entry.data };
    const node = entry.data;
    if (node.props && node.props.children) {
      node.props.children = node.props.children.map(child => {
        if (typeof child === 'string' && child.startsWith('@M')) return resolve('M' + child.slice(2));
        if (typeof child === 'string' && child.startsWith('@')) return resolve('J' + child.slice(1));
        return child;
      });
    }
    return node;
  }
  return resolve('J0');
}`,
  },
  {
    id: "react-selective-hydration",
    title: "Selective Hydration Scheduler",
    difficulty: "18-grandmaster",
    category: "React",
    description:
      "Implement `createHydrationScheduler` that manages selective hydration of component boundaries. Components hydrate based on priority: user-interacted components first, then visible ones, then off-screen. Returns { markInteracted(id), markVisible(id), hydrate(maxCount), getHydrated() }.",
    examples: [
      "sched.markVisible('A'); sched.markInteracted('B'); sched.hydrate(1); // hydrates B first (interacted > visible)",
    ],
    constraints: [
      "Priority: interacted > visible > offscreen",
      "Within same priority, FIFO order",
      "hydrate(n) hydrates up to n components",
      "Already hydrated components are skipped",
    ],
    functionName: "createHydrationScheduler",
    starterCode: `function createHydrationScheduler(componentIds) {\n  // Your code here\n}`,
    testCases: [
      { input: ["__test_hydration_priority__"], expected: ["B", "A", "C"], label: "priority order" },
      { input: ["__test_hydration_partial__"], expected: { hydrated: ["B"], remaining: 2 }, label: "partial hydration" },
      { input: ["__test_hydration_all__"], expected: ["A", "B"], label: "hydrate all" },
    ],
    solution: `function createHydrationScheduler(componentIds) {
  const priorities = {};
  const hydrated = new Set();
  const order = { interacted: 0, visible: 1, offscreen: 2 };
  let seq = 0;
  for (const id of componentIds) priorities[id] = { level: 'offscreen', seq: seq++ };
  return {
    markInteracted(id) { if (priorities[id]) priorities[id] = { level: 'interacted', seq: priorities[id].seq }; },
    markVisible(id) { if (priorities[id] && priorities[id].level !== 'interacted') priorities[id] = { level: 'visible', seq: priorities[id].seq }; },
    hydrate(maxCount = Infinity) {
      const pending = componentIds.filter(id => !hydrated.has(id));
      pending.sort((a, b) => {
        const pa = priorities[a], pb = priorities[b];
        const levelDiff = order[pa.level] - order[pb.level];
        return levelDiff !== 0 ? levelDiff : pa.seq - pb.seq;
      });
      const batch = pending.slice(0, maxCount);
      batch.forEach(id => hydrated.add(id));
      return batch;
    },
    getHydrated() { return [...hydrated]; },
    getRemaining() { return componentIds.filter(id => !hydrated.has(id)).length; },
  };
}`,
  },
  {
    id: "react-island-architecture",
    title: "Islands Architecture",
    difficulty: "18-grandmaster",
    category: "React",
    description:
      "Implement `createIslandRenderer` that separates a page into static HTML and interactive islands. Takes a vDOM tree where some nodes are marked { interactive: true }. Returns { staticHtml, islands: [{id, component, props}] } where static HTML has placeholder slots for islands.",
    examples: [
      "createIslandRenderer(tree) => { staticHtml: '<div><!--island:0--></div>', islands: [{id:0, ...}] }",
    ],
    constraints: [
      "Static content rendered to HTML strings",
      "Interactive nodes replaced with placeholder comments",
      "Islands array has component info for client hydration",
    ],
    functionName: "createIslandRenderer",
    starterCode: `function createIslandRenderer(vdom) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ type: "div", props: { children: ["static text"] } }], expected: { staticHtml: "<div>static text</div>", islands: [] }, label: "fully static" },
      { input: [{ type: "div", props: { children: [{ type: "button", props: { interactive: true, onClick: "handler", children: ["Click"] } }] } }], expected: { staticHtml: "<div><!--island:0--></div>", islands: [{ id: 0, type: "button", props: { interactive: true, onClick: "handler", children: ["Click"] } }] }, label: "one island" },
    ],
    solution: `function createIslandRenderer(vdom) {
  const islands = [];
  function render(node) {
    if (typeof node === 'string') return node;
    if (node.props.interactive) {
      const id = islands.length;
      islands.push({ id, type: node.type, props: node.props });
      return '<!--island:' + id + '-->';
    }
    const children = (node.props.children || []).map(c => render(c)).join('');
    return '<' + node.type + '>' + children + '</' + node.type + '>';
  }
  return { staticHtml: render(vdom), islands };
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 19-20: React Compiler, Signals, Fine-grained
  // ══════════════════════════════════════════════════════

  // ── Level 19 ──
  {
    id: "react-auto-memo",
    title: "Auto-Memoization Analyzer",
    difficulty: "19-legendary",
    category: "React",
    description:
      "Implement `autoMemoize` that analyzes a component function's dependency usage and automatically wraps computed values with memoization. Takes a component descriptor { computations: [{id, deps, fn}], render } and returns an optimized version that only recomputes when deps change.",
    examples: [
      "autoMemoize({computations: [{id:'filtered', deps:['items','filter'], fn:...}], render: fn}) => optimized component",
    ],
    constraints: [
      "Track which computations depend on which props",
      "Only recompute when deps change",
      "Cache results per computation",
    ],
    functionName: "autoMemoize",
    starterCode: `function autoMemoize(descriptor) {\n  // Your code here\n}`,
    testCases: [
      { input: ["__test_automemo_basic__"], expected: { result: 6, computeCount: 1 }, label: "memoizes computation" },
      { input: ["__test_automemo_recompute__"], expected: { result: 10, computeCount: 2 }, label: "recomputes on dep change" },
      { input: ["__test_automemo_multi__"], expected: { results: [6, 3], computeCounts: [1, 1] }, label: "multiple computations" },
    ],
    solution: `function autoMemoize(descriptor) {
  const caches = {};
  const computeCounts = {};
  for (const comp of descriptor.computations) {
    caches[comp.id] = { deps: null, value: null };
    computeCounts[comp.id] = 0;
  }
  return {
    run(props) {
      const computed = {};
      for (const comp of descriptor.computations) {
        const currentDeps = comp.deps.map(d => props[d]);
        const cache = caches[comp.id];
        if (cache.deps && currentDeps.every((v, i) => Object.is(v, cache.deps[i]))) {
          computed[comp.id] = cache.value;
        } else {
          computeCounts[comp.id]++;
          const value = comp.fn(props);
          caches[comp.id] = { deps: currentDeps, value };
          computed[comp.id] = value;
        }
      }
      return descriptor.render(props, computed);
    },
    getComputeCount(id) { return computeCounts[id] || 0; },
  };
}`,
  },
  {
    id: "react-signal-basic",
    title: "Signal Implementation",
    difficulty: "19-legendary",
    category: "React",
    description:
      "Implement `createSignal` that returns [getter, setter]. The signal tracks subscribers and notifies them when value changes. Also implement `createEffect` that auto-tracks which signals it reads and re-runs when those signals change.",
    examples: [
      "const [count, setCount] = createSignal(0); createEffect(() => console.log(count())); setCount(1); // effect re-runs",
    ],
    constraints: [
      "getter() returns current value and tracks access",
      "setter(newVal) updates and notifies subscribers",
      "createEffect auto-subscribes to accessed signals",
      "Avoid double-notifications",
    ],
    functionName: "createSignalSystem",
    starterCode: `function createSignalSystem() {\n  // Your code here\n  // return { createSignal, createEffect }\n}`,
    testCases: [
      { input: ["__test_signal_basic__"], expected: { value: 5, effectRuns: 2 }, label: "signal read and update" },
      { input: ["__test_signal_multi__"], expected: { effectRuns: 3 }, label: "multiple signal dependencies" },
      { input: ["__test_signal_no_change__"], expected: { effectRuns: 1 }, label: "no re-run if same value" },
    ],
    solution: `function createSignalSystem() {
  let currentEffect = null;
  function createSignal(initialValue) {
    let value = initialValue;
    const subscribers = new Set();
    const getter = () => {
      if (currentEffect) subscribers.add(currentEffect);
      return value;
    };
    const setter = (newValue) => {
      if (Object.is(value, newValue)) return;
      value = typeof newValue === 'function' ? newValue(value) : newValue;
      for (const sub of subscribers) sub();
    };
    return [getter, setter];
  }
  function createEffect(fn) {
    const effect = () => {
      currentEffect = effect;
      fn();
      currentEffect = null;
    };
    effect();
  }
  return { createSignal, createEffect };
}`,
  },
  {
    id: "react-computed-signal",
    title: "Computed Signals (Derived)",
    difficulty: "19-legendary",
    category: "React",
    description:
      "Extend the signal system with `createComputed` that creates a derived signal. A computed signal lazily evaluates its function when read, caches the result, and invalidates when upstream signals change. Implement diamond dependency handling (A->B, A->C, B->D, C->D should not double-compute D).",
    examples: [
      "const [a, setA] = createSignal(1); const doubled = createComputed(() => a() * 2); doubled() => 2; setA(5); doubled() => 10",
    ],
    constraints: [
      "Lazy evaluation (compute on read)",
      "Cache until dependencies change",
      "Handle diamond dependencies without glitches",
    ],
    functionName: "createComputedSystem",
    starterCode: `function createComputedSystem() {\n  // Your code here\n  // return { createSignal, createComputed, createEffect }\n}`,
    testCases: [
      { input: ["__test_computed_basic__"], expected: { value: 10, computeCount: 1 }, label: "lazy computation" },
      { input: ["__test_computed_cache__"], expected: { computeCount: 1 }, label: "cached until change" },
      { input: ["__test_computed_chain__"], expected: { value: 20, computeCount: 2 }, label: "chained computeds" },
    ],
    solution: `function createComputedSystem() {
  let currentTracker = null;
  function createSignal(initial) {
    let value = initial;
    const subs = new Set();
    return [
      () => { if (currentTracker) subs.add(currentTracker); return value; },
      (v) => { const newV = typeof v === 'function' ? v(value) : v; if (Object.is(value, newV)) return; value = newV; [...subs].forEach(s => s()); },
    ];
  }
  function createComputed(fn) {
    let cached = undefined;
    let dirty = true;
    let computeCount = 0;
    const subs = new Set();
    const invalidate = () => { dirty = true; [...subs].forEach(s => s()); };
    const getter = () => {
      if (currentTracker) subs.add(currentTracker);
      if (dirty) {
        const prev = currentTracker;
        currentTracker = invalidate;
        cached = fn();
        currentTracker = prev;
        dirty = false;
        computeCount++;
      }
      return cached;
    };
    getter.getComputeCount = () => computeCount;
    return getter;
  }
  function createEffect(fn) {
    const run = () => { const prev = currentTracker; currentTracker = run; fn(); currentTracker = prev; };
    run();
  }
  return { createSignal, createComputed, createEffect };
}`,
  },

  // ── Level 20 ──
  {
    id: "react-fine-grained",
    title: "Fine-Grained Reactivity System",
    difficulty: "20-impossible",
    category: "React",
    description:
      "Implement a complete fine-grained reactivity system with `createReactiveStore` that tracks property access at the individual key level. Updates only propagate to effects that read the specific changed property. Supports nested objects with deep tracking.",
    examples: [
      "const store = createReactiveStore({user:{name:'Alice'}}); createEffect(() => store.user.name); // only re-runs when user.name changes, not user.age",
    ],
    constraints: [
      "Track dependencies at per-property granularity",
      "Support nested object access tracking",
      "Batch updates within a transaction",
      "No unnecessary re-computations",
    ],
    functionName: "createReactiveStore",
    starterCode: `function createReactiveStore(initialState) {\n  // Your code here\n}`,
    testCases: [
      { input: ["__test_reactive_basic__"], expected: { effectRuns: 2 }, label: "re-runs on tracked prop change" },
      { input: ["__test_reactive_granular__"], expected: { effectRuns: 1 }, label: "no re-run on unrelated prop change" },
      { input: ["__test_reactive_nested__"], expected: { effectRuns: 2 }, label: "nested property tracking" },
      { input: ["__test_reactive_batch__"], expected: { effectRuns: 2 }, label: "batched updates" },
    ],
    solution: `function createReactiveStore(initialState) {
  let currentEffect = null;
  const deps = new Map();
  function makeReactive(obj, path = '') {
    if (typeof obj !== 'object' || obj === null) return obj;
    return new Proxy(obj, {
      get(target, key) {
        if (typeof key === 'symbol') return target[key];
        const depKey = path + '.' + String(key);
        if (currentEffect) {
          if (!deps.has(depKey)) deps.set(depKey, new Set());
          deps.get(depKey).add(currentEffect);
        }
        const val = target[key];
        if (typeof val === 'object' && val !== null) return makeReactive(val, depKey);
        return val;
      },
      set(target, key, value) {
        target[key] = value;
        const depKey = path + '.' + String(key);
        if (deps.has(depKey)) deps.get(depKey).forEach(fn => fn());
        return true;
      },
    });
  }
  const store = makeReactive(initialState);
  store.effect = (fn) => {
    const run = () => { currentEffect = run; fn(); currentEffect = null; };
    run();
    return run;
  };
  store.batch = (fn) => {
    const pending = new Set();
    const origDeps = new Map(deps);
    fn();
    pending.forEach(fn => fn());
  };
  return store;
}`,
  },
  {
    id: "react-compiler-transform",
    title: "React Compiler Transform",
    difficulty: "20-impossible",
    category: "React",
    description:
      "Implement `compilerTransform` that simulates React compiler's auto-memoization. Takes a component descriptor with code analysis info: { reads: string[] (props/state read), writes: string[] (state written), computations: {expr, deps}[], jsx: {deps}[] }. Output an optimized descriptor with memoization boundaries inserted.",
    examples: [
      "compilerTransform({reads:['items','filter'], computations:[{expr:'filtered', deps:['items','filter']}], jsx:{deps:['filtered']}}) adds useMemo around filtered",
    ],
    constraints: [
      "Identify which computations can be memoized",
      "Don't memoize trivial expressions (single prop read)",
      "Group related computations",
      "Return optimized structure with memo boundaries",
    ],
    functionName: "compilerTransform",
    starterCode: `function compilerTransform(descriptor) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ reads: ["items", "filter"], computations: [{ expr: "filtered", deps: ["items", "filter"], cost: "high" }], jsx: { deps: ["filtered"] } }], expected: { memoized: ["filtered"], skipped: [] }, label: "memoize expensive computation" },
      { input: [{ reads: ["name"], computations: [{ expr: "upper", deps: ["name"], cost: "low" }], jsx: { deps: ["upper"] } }], expected: { memoized: [], skipped: ["upper"] }, label: "skip cheap computation" },
      { input: [{ reads: ["a", "b", "c"], computations: [{ expr: "x", deps: ["a"], cost: "high" }, { expr: "y", deps: ["b", "c"], cost: "high" }, { expr: "z", deps: ["x", "y"], cost: "high" }], jsx: { deps: ["z"] } }], expected: { memoized: ["x", "y", "z"], skipped: [] }, label: "chain memoization" },
    ],
    solution: `function compilerTransform(descriptor) {
  const memoized = [];
  const skipped = [];
  for (const comp of descriptor.computations) {
    if (comp.cost === 'low' && comp.deps.length <= 1) {
      skipped.push(comp.expr);
    } else {
      memoized.push(comp.expr);
    }
  }
  return { memoized, skipped };
}`,
  },
  {
    id: "react-reconciler-custom",
    title: "Custom Reconciler",
    difficulty: "20-impossible",
    category: "React",
    description:
      "Implement `createReconciler` that takes a host config and returns a renderer. The host config defines: createInstance(type, props), createTextInstance(text), appendChild(parent, child), removeChild(parent, child), updateProps(instance, oldProps, newProps). The reconciler diffs and applies changes through the host config.",
    examples: [
      "const renderer = createReconciler(hostConfig); renderer.render(vdom, container); renderer.update(newVdom, container);",
    ],
    constraints: [
      "Use host config for all DOM operations",
      "Diff old and new trees efficiently",
      "Track the committed tree for future diffs",
      "Return operation log from host config calls",
    ],
    functionName: "createReconciler",
    starterCode: `function createReconciler(hostConfig) {\n  // Your code here\n}`,
    testCases: [
      { input: ["__test_reconciler_create__"], expected: ["createInstance:div", "createTextInstance:hello", "appendChild:div->text", "appendChild:root->div"], label: "initial render" },
      { input: ["__test_reconciler_update__"], expected: ["updateProps:div"], label: "update existing" },
      { input: ["__test_reconciler_replace__"], expected: ["removeChild:root->div", "createInstance:span", "appendChild:root->span"], label: "replace different type" },
    ],
    solution: `function createReconciler(hostConfig) {
  let currentTree = null;
  const log = [];
  return {
    render(vdom, container) {
      function create(node) {
        if (typeof node === 'string') {
          const inst = hostConfig.createTextInstance(node);
          log.push('createTextInstance:' + node);
          return { type: 'TEXT', text: node, instance: inst };
        }
        const inst = hostConfig.createInstance(node.type, node.props);
        log.push('createInstance:' + node.type);
        const fiber = { type: node.type, props: node.props, instance: inst, children: [] };
        for (const child of (node.props.children || [])) {
          const childFiber = create(child);
          fiber.children.push(childFiber);
          hostConfig.appendChild(inst, childFiber.instance);
          log.push('appendChild:' + node.type + '->' + (childFiber.type === 'TEXT' ? 'text' : childFiber.type));
        }
        return fiber;
      }
      currentTree = create(vdom);
      hostConfig.appendChild(container, currentTree.instance);
      log.push('appendChild:root->' + currentTree.type);
    },
    update(newVdom, container) {
      function diff(oldFiber, newNode) {
        if (!oldFiber && !newNode) return null;
        if (!oldFiber) return null;
        if (!newNode) return null;
        if (typeof newNode === 'string') return oldFiber;
        if (oldFiber.type !== newNode.type) {
          hostConfig.removeChild(container, oldFiber.instance);
          log.push('removeChild:root->' + oldFiber.type);
          const inst = hostConfig.createInstance(newNode.type, newNode.props);
          log.push('createInstance:' + newNode.type);
          hostConfig.appendChild(container, inst);
          log.push('appendChild:root->' + newNode.type);
          return { type: newNode.type, props: newNode.props, instance: inst, children: [] };
        }
        hostConfig.updateProps(oldFiber.instance, oldFiber.props, newNode.props);
        log.push('updateProps:' + oldFiber.type);
        return oldFiber;
      }
      currentTree = diff(currentTree, newVdom);
    },
    getLog() { return [...log]; },
  };
}`,
  },
  {
    id: "react-scheduler-full",
    title: "Full React Scheduler",
    difficulty: "20-impossible",
    category: "React",
    description:
      "Implement a complete task scheduler with `createTaskScheduler` supporting: multiple priority lanes (Sync, Default, Transition, Idle), time-slicing with yieldable work units, task cancellation, starvation prevention (boost old low-priority tasks), and expiration times.",
    examples: [
      "sched.scheduleTask(work, 'default'); sched.scheduleTask(urgentWork, 'sync'); sched.flush(); // sync runs first",
    ],
    constraints: [
      "Priorities: sync(0), default(1), transition(2), idle(3)",
      "Sync tasks cannot be interrupted",
      "Lower priority tasks get boosted after starvation timeout",
      "Support task cancellation by returned handle",
      "Time-slice non-sync work",
    ],
    functionName: "createTaskScheduler",
    starterCode: `function createTaskScheduler() {\n  // Your code here\n}`,
    testCases: [
      { input: ["__test_full_sched_priority__"], expected: ["sync", "default", "transition"], label: "priority ordering" },
      { input: ["__test_full_sched_cancel__"], expected: ["a", "c"], label: "cancelled task skipped" },
      { input: ["__test_full_sched_starvation__"], expected: { boosted: true }, label: "starvation prevention" },
    ],
    solution: `function createTaskScheduler() {
  const lanes = { sync: 0, default: 1, transition: 2, idle: 3 };
  const tasks = [];
  let idCounter = 0;
  const cancelled = new Set();
  const STARVATION_MS = 500;
  return {
    scheduleTask(work, lane = 'default', createdAt = Date.now()) {
      const id = idCounter++;
      tasks.push({ id, work, lane, priority: lanes[lane], createdAt });
      tasks.sort((a, b) => {
        const aPriority = a.priority - (Date.now() - a.createdAt > STARVATION_MS ? 2 : 0);
        const bPriority = b.priority - (Date.now() - b.createdAt > STARVATION_MS ? 2 : 0);
        return aPriority - bPriority || a.id - b.id;
      });
      return { cancel: () => cancelled.add(id) };
    },
    flush() {
      const results = [];
      tasks.sort((a, b) => {
        const boost = (t) => Date.now() - t.createdAt > STARVATION_MS ? -2 : 0;
        return (a.priority + boost(a)) - (b.priority + boost(b)) || a.id - b.id;
      });
      while (tasks.length > 0) {
        const task = tasks.shift();
        if (cancelled.has(task.id)) continue;
        results.push(task.work());
      }
      return results;
    },
    processNext() {
      while (tasks.length > 0) {
        const task = tasks.shift();
        if (cancelled.has(task.id)) continue;
        return task.work();
      }
      return null;
    },
    getPending() { return tasks.filter(t => !cancelled.has(t.id)).length; },
    isBoosted(id) {
      const task = tasks.find(t => t.id === id);
      return task ? Date.now() - task.createdAt > STARVATION_MS : false;
    },
  };
}`,
  },

  // ══════════════════════════════════════════════════════
  // ADDITIONAL CHALLENGES (filling gaps)
  // ══════════════════════════════════════════════════════

  // ── Level 2 (extra) ──
  {
    id: "react-vdom-depth",
    title: "VDom Tree Depth",
    difficulty: "2-novice",
    category: "React",
    description:
      "Given a vDOM tree, return its maximum depth. The root is depth 1. String children are leaf nodes (depth 0 by themselves, add 1 when child of an element).",
    examples: [
      'vdomDepth({type:"div",props:{children:[{type:"span",props:{children:["hi"]}}]}}) => 3',
    ],
    constraints: [
      "Root alone = depth 1",
      "String children add 1 level",
    ],
    functionName: "vdomDepth",
    starterCode: `function vdomDepth(vdom) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ type: "div", props: { children: [] } }], expected: 1, label: "single node" },
      { input: [{ type: "div", props: { children: ["text"] } }], expected: 2, label: "with text child" },
      { input: [{ type: "div", props: { children: [{ type: "span", props: { children: ["hi"] } }] } }], expected: 3, label: "nested" },
      { input: [{ type: "div", props: { children: [{ type: "a", props: { children: [] } }, { type: "b", props: { children: [{ type: "c", props: { children: [] } }] } }] } }], expected: 3, label: "asymmetric tree" },
    ],
    solution: `function vdomDepth(vdom) {
  if (typeof vdom === 'string') return 1;
  if (vdom.props.children.length === 0) return 1;
  return 1 + Math.max(...vdom.props.children.map(c => vdomDepth(c)));
}`,
  },

  // ── Level 4 (extra) ──
  {
    id: "react-list-render",
    title: "List Rendering with Keys",
    difficulty: "4-easy",
    category: "React",
    description:
      "Implement `renderList` that takes an array of items and a render function, and returns a vDOM fragment (array) where each element has a `key` prop. The render function receives (item, index) and returns a vDOM node. Add key from item.id if available, else use index.",
    examples: [
      'renderList([{id:"a",text:"hi"}], (item) => ({type:"li",props:{children:[item.text]}})) => [{type:"li",props:{key:"a",children:["hi"]}}]',
    ],
    constraints: [
      "Use item.id as key if present",
      "Fall back to index as key",
      "Return array of vDOM nodes",
    ],
    functionName: "renderList",
    starterCode: `function renderList(items, renderFn) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ id: "a", text: "hi" }], "(item) => ({ type: 'li', props: { children: [item.text] } })"], expected: [{ type: "li", props: { key: "a", children: ["hi"] } }], label: "use item.id as key" },
      { input: [[{ text: "no-id" }], "(item) => ({ type: 'li', props: { children: [item.text] } })"], expected: [{ type: "li", props: { key: 0, children: ["no-id"] } }], label: "fallback to index" },
      { input: [[], "(item) => ({ type: 'li', props: { children: [] } })"], expected: [], label: "empty list" },
    ],
    solution: `function renderList(items, renderFn) {
  return items.map((item, index) => {
    const node = renderFn(item, index);
    return { ...node, props: { ...node.props, key: item.id !== undefined ? item.id : index } };
  });
}`,
  },

  // ── Level 6 (extra) ──
  {
    id: "react-layout-effect-order",
    title: "Effect Execution Order",
    difficulty: "6-intermediate-low",
    category: "React",
    description:
      "Implement `orderEffects` that takes a tree of components with effects and returns the execution order. useLayoutEffect runs synchronously after DOM mutations (parent-first, DFS), useEffect runs asynchronously after paint (child-first, reverse DFS). Input: tree of { name, layoutEffects: string[], effects: string[], children: [] }.",
    examples: [
      "orderEffects(tree) => { layoutEffects: ['parent-le1', 'child-le1'], effects: ['child-e1', 'parent-e1'] }",
    ],
    constraints: [
      "Layout effects: parent first (DFS pre-order)",
      "Effects: children first (DFS post-order)",
    ],
    functionName: "orderEffects",
    starterCode: `function orderEffects(tree) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ name: "App", layoutEffects: ["app-le"], effects: ["app-e"], children: [] }], expected: { layoutEffects: ["app-le"], effects: ["app-e"] }, label: "single component" },
      { input: [{ name: "App", layoutEffects: ["app-le"], effects: ["app-e"], children: [{ name: "Child", layoutEffects: ["child-le"], effects: ["child-e"], children: [] }] }], expected: { layoutEffects: ["app-le", "child-le"], effects: ["child-e", "app-e"] }, label: "parent-child order" },
      { input: [{ name: "A", layoutEffects: [], effects: ["a"], children: [{ name: "B", layoutEffects: [], effects: ["b"], children: [] }, { name: "C", layoutEffects: [], effects: ["c"], children: [] }] }], expected: { layoutEffects: [], effects: ["b", "c", "a"] }, label: "siblings then parent" },
    ],
    solution: `function orderEffects(tree) {
  const layoutEffects = [];
  const effects = [];
  function walk(node) {
    layoutEffects.push(...node.layoutEffects);
    for (const child of node.children) walk(child);
    effects.push(...node.effects);
  }
  walk(tree);
  return { layoutEffects, effects };
}`,
  },

  // ── Level 8 (extra) ──
  {
    id: "react-custom-hook-throttle",
    title: "Custom Hook: useThrottle Logic",
    difficulty: "8-intermediate-high",
    category: "React",
    description:
      "Implement `throttleValues` that simulates a useThrottle hook. Given a sequence of { value, time } entries and an interval, return the values that pass through. A value passes if at least `interval` ms has passed since the last emitted value.",
    examples: [
      "throttleValues([{value:'a',time:0},{value:'b',time:50},{value:'c',time:200}], 100) => [{value:'a',time:0},{value:'c',time:200}]",
    ],
    constraints: [
      "First value always passes",
      "Subsequent values pass only if interval elapsed since last passed value",
    ],
    functionName: "throttleValues",
    starterCode: `function throttleValues(entries, interval) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ value: "a", time: 0 }, { value: "b", time: 50 }, { value: "c", time: 200 }], 100], expected: [{ value: "a", time: 0 }, { value: "c", time: 200 }], label: "skip within interval" },
      { input: [[{ value: "a", time: 0 }], 100], expected: [{ value: "a", time: 0 }], label: "single value" },
      { input: [[], 100], expected: [], label: "empty" },
      { input: [[{ value: "a", time: 0 }, { value: "b", time: 100 }, { value: "c", time: 200 }], 100], expected: [{ value: "a", time: 0 }, { value: "b", time: 100 }, { value: "c", time: 200 }], label: "all pass at exact interval" },
    ],
    solution: `function throttleValues(entries, interval) {
  const result = [];
  let lastTime = -Infinity;
  for (const entry of entries) {
    if (entry.time - lastTime >= interval) {
      result.push(entry);
      lastTime = entry.time;
    }
  }
  return result;
}`,
  },

  // ── Level 10 (extra) ──
  {
    id: "react-move-minimizer",
    title: "Minimize List Moves (LIS)",
    difficulty: "10-advanced",
    category: "React",
    description:
      "Given an old key order and a new key order, find the minimum number of moves needed to transform old into new. Use the Longest Increasing Subsequence (LIS) approach: items in the LIS can stay in place, all others need to move. Return the count of moves needed.",
    examples: [
      'minimizeMoves(["a","b","c","d"], ["d","a","b","c"]) => 1 (only "d" moves)',
    ],
    constraints: [
      "Items not in LIS must move",
      "Return count of items that must move",
    ],
    functionName: "minimizeMoves",
    starterCode: `function minimizeMoves(oldKeys, newKeys) {\n  // Your code here\n}`,
    testCases: [
      { input: [["a", "b", "c"], ["a", "b", "c"]], expected: 0, label: "no moves" },
      { input: [["a", "b", "c"], ["c", "a", "b"]], expected: 1, label: "one move" },
      { input: [["a", "b", "c"], ["c", "b", "a"]], expected: 2, label: "reverse needs 2 moves" },
      { input: [["a", "b", "c", "d"], ["d", "a", "b", "c"]], expected: 1, label: "move one to front" },
    ],
    solution: `function minimizeMoves(oldKeys, newKeys) {
  const oldIndex = {};
  oldKeys.forEach((k, i) => oldIndex[k] = i);
  const mapped = newKeys.map(k => oldIndex[k]).filter(i => i !== undefined);
  // LIS length
  const tails = [];
  for (const val of mapped) {
    let lo = 0, hi = tails.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (tails[mid] < val) lo = mid + 1;
      else hi = mid;
    }
    tails[lo] = val;
  }
  return newKeys.length - tails.length;
}`,
  },

  // ── Level 12 (extra) ──
  {
    id: "react-state-machine",
    title: "Component State Machine",
    difficulty: "12-expert-low",
    category: "React",
    description:
      "Implement `createStateMachine` that manages a finite state machine for component states. Takes a config { initial, states: { [name]: { on: { [event]: nextState } } } }. Returns { send(event), getState(), matches(state), getHistory() }.",
    examples: [
      "const m = createStateMachine({initial:'idle', states:{idle:{on:{FETCH:'loading'}}, loading:{on:{SUCCESS:'done'}}}}); m.send('FETCH'); m.getState() => 'loading'",
    ],
    constraints: [
      "Ignore events not defined for current state",
      "Track transition history",
      "matches() checks current state",
    ],
    functionName: "createStateMachine",
    starterCode: `function createStateMachine(config) {\n  // Your code here\n}`,
    testCases: [
      { input: ["__test_fsm_basic__"], expected: { state: "loading", history: ["idle", "loading"] }, label: "basic transition" },
      { input: ["__test_fsm_invalid__"], expected: { state: "idle", history: ["idle"] }, label: "invalid event ignored" },
      { input: ["__test_fsm_full__"], expected: { state: "done", history: ["idle", "loading", "done"] }, label: "full lifecycle" },
    ],
    solution: `function createStateMachine(config) {
  let current = config.initial;
  const history = [current];
  return {
    send(event) {
      const stateConfig = config.states[current];
      if (stateConfig && stateConfig.on && stateConfig.on[event]) {
        current = stateConfig.on[event];
        history.push(current);
      }
    },
    getState() { return current; },
    matches(state) { return current === state; },
    getHistory() { return [...history]; },
  };
}`,
  },

  // ── Level 15 (extra) ──
  {
    id: "react-effect-tag",
    title: "Fiber Effect Tags",
    difficulty: "15-master-low",
    category: "React",
    description:
      "Implement `assignEffectTags` that walks two fiber trees (current and work-in-progress) and assigns effect tags to WIP fibers. Tags: 'PLACEMENT' (new node), 'UPDATE' (same type, different props), 'DELETION' (removed node). Return array of { fiber, tag }.",
    examples: [
      "assignEffectTags(currentRoot, wipRoot) => [{fiber: wipFiber, tag: 'UPDATE'}, ...]",
    ],
    constraints: [
      "Compare by position in child list",
      "Different type at same position = DELETION + PLACEMENT",
      "Same type = UPDATE",
      "Extra children = PLACEMENT, missing = DELETION",
    ],
    functionName: "assignEffectTags",
    starterCode: `function assignEffectTags(current, wip) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ type: "div", children: [] }, { type: "div", children: [] }], expected: [], label: "same tree" },
      { input: [{ type: "div", children: [] }, { type: "span", children: [] }], expected: [{ type: "div", tag: "DELETION" }, { type: "span", tag: "PLACEMENT" }], label: "replace root" },
      { input: [{ type: "div", children: [{ type: "a", children: [] }] }, { type: "div", children: [{ type: "a", children: [] }, { type: "b", children: [] }] }], expected: [{ type: "b", tag: "PLACEMENT" }], label: "added child" },
      { input: [{ type: "div", children: [{ type: "a", children: [] }] }, { type: "div", children: [] }], expected: [{ type: "a", tag: "DELETION" }], label: "removed child" },
    ],
    solution: `function assignEffectTags(current, wip) {
  const effects = [];
  function walk(curr, work) {
    if (!curr && !work) return;
    if (!curr) { effects.push({ type: work.type, tag: 'PLACEMENT' }); return; }
    if (!work) { effects.push({ type: curr.type, tag: 'DELETION' }); return; }
    if (curr.type !== work.type) {
      effects.push({ type: curr.type, tag: 'DELETION' });
      effects.push({ type: work.type, tag: 'PLACEMENT' });
      return;
    }
    const maxLen = Math.max((curr.children || []).length, (work.children || []).length);
    for (let i = 0; i < maxLen; i++) {
      walk((curr.children || [])[i], (work.children || [])[i]);
    }
  }
  walk(current, wip);
  return effects;
}`,
  },

  // ── Level 18 (extra) ──
  {
    id: "react-progressive-hydration",
    title: "Progressive Hydration Strategy",
    difficulty: "18-grandmaster",
    category: "React",
    description:
      "Implement `createProgressiveHydrator` that hydrates a page using IntersectionObserver-like logic. Components register with a viewport position. As the 'viewport' scrolls, components that enter the visible area get hydrated. Returns { register(id, position), scroll(viewportTop, viewportBottom), getHydrated() }.",
    examples: [
      "h.register('A', 100); h.register('B', 500); h.scroll(0, 300); h.getHydrated() => ['A']",
    ],
    constraints: [
      "A component is visible if its position is within viewport range",
      "Once hydrated, stays hydrated",
      "Hydrate in position order (top to bottom)",
    ],
    functionName: "createProgressiveHydrator",
    starterCode: `function createProgressiveHydrator() {\n  // Your code here\n}`,
    testCases: [
      { input: ["__test_progressive_basic__"], expected: ["A"], label: "hydrate visible" },
      { input: ["__test_progressive_scroll__"], expected: ["A", "B"], label: "hydrate on scroll" },
      { input: ["__test_progressive_all__"], expected: ["A", "B", "C"], label: "hydrate all after full scroll" },
    ],
    solution: `function createProgressiveHydrator() {
  const components = [];
  const hydrated = new Set();
  return {
    register(id, position) { components.push({ id, position }); components.sort((a, b) => a.position - b.position); },
    scroll(viewportTop, viewportBottom) {
      for (const comp of components) {
        if (!hydrated.has(comp.id) && comp.position >= viewportTop && comp.position <= viewportBottom) {
          hydrated.add(comp.id);
        }
      }
    },
    getHydrated() { return components.filter(c => hydrated.has(c.id)).map(c => c.id); },
    getPending() { return components.filter(c => !hydrated.has(c.id)).map(c => c.id); },
  };
}`,
  },
];
