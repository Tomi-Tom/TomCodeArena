import type { Challenge } from "./challenges";

export const webChallenges: Challenge[] = [
  // ══════════════════════════════════════════════════════
  // LEVEL 1-2: DOM Simulation & Event Model
  // ══════════════════════════════════════════════════════

  // ── Level 1 ──
  {
    id: "web-create-element",
    title: "Simulate createElement",
    difficulty: "1-beginner",
    category: "Web Development",
    description:
      "Simulate `document.createElement`. Given a tag name (string), return an object with properties: `tagName` (uppercased), `children` (empty array), `attributes` (empty object), and `textContent` (empty string).",
    examples: [
      'createElement("div") => { tagName: "DIV", children: [], attributes: {}, textContent: "" }',
      'createElement("span") => { tagName: "SPAN", children: [], attributes: {}, textContent: "" }',
    ],
    constraints: ["tagName must be uppercased", "Return a plain object"],
    functionName: "createElement",
    starterCode: `function createElement(tagName) {\n  // Your code here\n}`,
    testCases: [
      { input: ["div"], expected: { tagName: "DIV", children: [], attributes: {}, textContent: "" }, label: "create div" },
      { input: ["span"], expected: { tagName: "SPAN", children: [], attributes: {}, textContent: "" }, label: "create span" },
      { input: ["p"], expected: { tagName: "P", children: [], attributes: {}, textContent: "" }, label: "create paragraph" },
      { input: ["INPUT"], expected: { tagName: "INPUT", children: [], attributes: {}, textContent: "" }, label: "already uppercase" },
    ],
    solution: `function createElement(tagName) {
  return { tagName: tagName.toUpperCase(), children: [], attributes: {}, textContent: "" };
}`,
  },
  {
    id: "web-append-child",
    title: "Simulate appendChild",
    difficulty: "1-beginner",
    category: "Web Development",
    description:
      "Given a parent node object (with a `children` array) and a child node object, push the child into the parent's `children` array and set `child.parentNode` to the parent's `tagName`. Return the parent.",
    examples: [
      'appendChild({ tagName: "DIV", children: [] }, { tagName: "SPAN", children: [] }) => { tagName: "DIV", children: [{ tagName: "SPAN", children: [], parentNode: "DIV" }] }',
    ],
    constraints: ["Mutate the parent object", "Set parentNode on the child"],
    functionName: "appendChild",
    starterCode: `function appendChild(parent, child) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{ tagName: "DIV", children: [] }, { tagName: "SPAN", children: [] }],
        expected: { tagName: "DIV", children: [{ tagName: "SPAN", children: [], parentNode: "DIV" }] },
        label: "append span to div",
      },
      {
        input: [{ tagName: "UL", children: [] }, { tagName: "LI", children: [] }],
        expected: { tagName: "UL", children: [{ tagName: "LI", children: [], parentNode: "UL" }] },
        label: "append li to ul",
      },
      {
        input: [{ tagName: "DIV", children: [{ tagName: "P", children: [], parentNode: "DIV" }] }, { tagName: "SPAN", children: [] }],
        expected: { tagName: "DIV", children: [{ tagName: "P", children: [], parentNode: "DIV" }, { tagName: "SPAN", children: [], parentNode: "DIV" }] },
        label: "append to existing children",
      },
    ],
    solution: `function appendChild(parent, child) {
  child.parentNode = parent.tagName;
  parent.children.push(child);
  return parent;
}`,
  },
  {
    id: "web-set-attribute",
    title: "Simulate setAttribute",
    difficulty: "1-beginner",
    category: "Web Development",
    description:
      "Given an element object (with an `attributes` object), an attribute name, and a value, set the attribute on the element and return the element.",
    examples: [
      'setAttribute({ tagName: "DIV", attributes: {} }, "id", "main") => { tagName: "DIV", attributes: { id: "main" } }',
    ],
    constraints: ["Mutate and return the element"],
    functionName: "setAttribute",
    starterCode: `function setAttribute(element, name, value) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ tagName: "DIV", attributes: {} }, "id", "main"], expected: { tagName: "DIV", attributes: { id: "main" } }, label: "set id" },
      { input: [{ tagName: "IMG", attributes: {} }, "src", "pic.png"], expected: { tagName: "IMG", attributes: { src: "pic.png" } }, label: "set src" },
      { input: [{ tagName: "A", attributes: { href: "#" } }, "class", "link"], expected: { tagName: "A", attributes: { href: "#", class: "link" } }, label: "add to existing" },
      { input: [{ tagName: "DIV", attributes: { class: "old" } }, "class", "new"], expected: { tagName: "DIV", attributes: { class: "new" } }, label: "overwrite attribute" },
    ],
    solution: `function setAttribute(element, name, value) {
  element.attributes[name] = value;
  return element;
}`,
  },
  {
    id: "web-text-content",
    title: "Get Text Content",
    difficulty: "1-beginner",
    category: "Web Development",
    description:
      "Given a DOM-like tree (node with `textContent` and `children` array), return all text content concatenated. If a node has `textContent`, use it. Recursively collect text from all children.",
    examples: [
      'getTextContent({ textContent: "Hello", children: [] }) => "Hello"',
      'getTextContent({ textContent: "", children: [{ textContent: "A", children: [] }, { textContent: "B", children: [] }] }) => "AB"',
    ],
    constraints: ["Recurse into children", "Concatenate all text"],
    functionName: "getTextContent",
    starterCode: `function getTextContent(node) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ textContent: "Hello", children: [] }], expected: "Hello", label: "leaf node" },
      { input: [{ textContent: "", children: [{ textContent: "A", children: [] }, { textContent: "B", children: [] }] }], expected: "AB", label: "two children" },
      { input: [{ textContent: "X", children: [{ textContent: "Y", children: [] }] }], expected: "XY", label: "parent and child text" },
      { input: [{ textContent: "", children: [] }], expected: "", label: "empty node" },
    ],
    solution: `function getTextContent(node) {
  let text = node.textContent || "";
  for (const child of node.children) {
    text += getTextContent(child);
  }
  return text;
}`,
  },

  // ── Level 2 ──
  {
    id: "web-query-selector",
    title: "Simple querySelector by Tag",
    difficulty: "2-novice",
    category: "Web Development",
    description:
      "Given a DOM-like tree (nodes with `tagName` and `children` array) and a tag name string, find and return the first node (depth-first) whose `tagName` matches (case-insensitive). Return null if not found.",
    examples: [
      'querySelector({ tagName: "DIV", children: [{ tagName: "SPAN", children: [] }] }, "span") => { tagName: "SPAN", children: [] }',
    ],
    constraints: ["Depth-first search", "Case-insensitive match", "Return null if not found"],
    functionName: "querySelector",
    starterCode: `function querySelector(root, selector) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ tagName: "DIV", children: [{ tagName: "SPAN", children: [] }] }, "span"], expected: { tagName: "SPAN", children: [] }, label: "find span" },
      { input: [{ tagName: "DIV", children: [] }, "p"], expected: null, label: "not found" },
      { input: [{ tagName: "UL", children: [{ tagName: "LI", children: [] }, { tagName: "LI", children: [] }] }, "li"], expected: { tagName: "LI", children: [] }, label: "returns first match" },
      { input: [{ tagName: "DIV", children: [] }, "DIV"], expected: { tagName: "DIV", children: [] }, label: "match root" },
    ],
    solution: `function querySelector(root, selector) {
  if (root.tagName.toLowerCase() === selector.toLowerCase()) return root;
  for (const child of root.children) {
    const result = querySelector(child, selector);
    if (result) return result;
  }
  return null;
}`,
  },
  {
    id: "web-query-selector-all",
    title: "querySelectorAll by Tag",
    difficulty: "2-novice",
    category: "Web Development",
    description:
      "Given a DOM-like tree and a tag name, return an array of all nodes (depth-first order) whose `tagName` matches (case-insensitive).",
    examples: [
      'querySelectorAll({ tagName: "DIV", children: [{ tagName: "P", children: [] }, { tagName: "P", children: [] }] }, "p") => [{ tagName: "P", children: [] }, { tagName: "P", children: [] }]',
    ],
    constraints: ["Depth-first order", "Case-insensitive"],
    functionName: "querySelectorAll",
    starterCode: `function querySelectorAll(root, selector) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ tagName: "DIV", children: [{ tagName: "P", children: [] }, { tagName: "P", children: [] }] }, "p"], expected: [{ tagName: "P", children: [] }, { tagName: "P", children: [] }], label: "find all p" },
      { input: [{ tagName: "DIV", children: [] }, "span"], expected: [], label: "none found" },
      { input: [{ tagName: "DIV", children: [{ tagName: "DIV", children: [] }] }, "div"], expected: [{ tagName: "DIV", children: [{ tagName: "DIV", children: [] }] }, { tagName: "DIV", children: [] }], label: "includes root" },
    ],
    solution: `function querySelectorAll(root, selector) {
  const results = [];
  function dfs(node) {
    if (node.tagName.toLowerCase() === selector.toLowerCase()) results.push(node);
    for (const child of node.children) dfs(child);
  }
  dfs(root);
  return results;
}`,
  },
  {
    id: "web-event-emitter",
    title: "Simple Event Emitter",
    difficulty: "2-novice",
    category: "Web Development",
    description:
      "Implement a function that creates an event emitter object with `on(event, callback)`, `emit(event, data)`, and `off(event, callback)` methods. `on` registers a listener, `emit` calls all listeners for that event with the data, `off` removes a specific listener. Return the emitter object. For testing: `emit` should return an array of results from calling each listener.",
    examples: [
      'const em = createEmitter(); em.on("click", (d) => d * 2); em.emit("click", 5) => [10]',
    ],
    constraints: ["Support multiple listeners per event", "off removes only the specific callback"],
    functionName: "createEmitter",
    starterCode: `function createEmitter() {\n  // Your code here\n}`,
    testCases: [
      { input: [["on", "click", "(d) => d * 2"], ["emit", "click", 5]], expected: [10], label: "basic emit" },
      { input: [["on", "click", "(d) => d + 1"], ["on", "click", "(d) => d + 2"], ["emit", "click", 0]], expected: [1, 2], label: "multiple listeners" },
      { input: [["emit", "click", 5]], expected: [], label: "emit with no listeners" },
    ],
    solution: `function createEmitter() {
  const listeners = {};
  return {
    on(event, cb) { (listeners[event] = listeners[event] || []).push(cb); },
    off(event, cb) { if (listeners[event]) listeners[event] = listeners[event].filter(f => f !== cb); },
    emit(event, data) { return (listeners[event] || []).map(cb => cb(data)); }
  };
}`,
  },
  {
    id: "web-event-delegation",
    title: "Event Delegation Matcher",
    difficulty: "2-novice",
    category: "Web Development",
    description:
      "Simulate event delegation. Given an array of ancestor `tagName` strings (from target up to root, e.g. ['SPAN', 'DIV', 'BODY']) and a delegated selector tag name, return the index of the first ancestor matching the selector, or -1 if none matches. This simulates finding which ancestor handles a delegated event.",
    examples: [
      'findDelegateTarget(["SPAN", "DIV", "BODY"], "DIV") => 1',
      'findDelegateTarget(["SPAN", "P", "BODY"], "DIV") => -1',
    ],
    constraints: ["Case-insensitive comparison", "Return -1 if not found"],
    functionName: "findDelegateTarget",
    starterCode: `function findDelegateTarget(ancestors, selector) {\n  // Your code here\n}`,
    testCases: [
      { input: [["SPAN", "DIV", "BODY"], "DIV"], expected: 1, label: "find DIV" },
      { input: [["SPAN", "P", "BODY"], "DIV"], expected: -1, label: "not found" },
      { input: [["LI", "UL", "DIV", "BODY"], "ul"], expected: 1, label: "case insensitive" },
      { input: [["BUTTON"], "BUTTON"], expected: 0, label: "target itself matches" },
    ],
    solution: `function findDelegateTarget(ancestors, selector) {
  const sel = selector.toUpperCase();
  return ancestors.findIndex(a => a.toUpperCase() === sel);
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 3-4: CSS Selector Parsing & Specificity
  // ══════════════════════════════════════════════════════

  // ── Level 3 ──
  {
    id: "web-parse-selector",
    title: "Parse Simple CSS Selector",
    difficulty: "3-basic",
    category: "Web Development",
    description:
      "Parse a simple CSS selector string and return an object with `tag` (string or null), `id` (string or null), and `classes` (array of strings). The selector may contain a tag, an #id, and .class names in any order (e.g. 'div#main.container.active').",
    examples: [
      'parseSelector("div#main.active") => { tag: "div", id: "main", classes: ["active"] }',
      'parseSelector(".btn.primary") => { tag: null, id: null, classes: ["btn", "primary"] }',
    ],
    constraints: ["Handle tag, id, and multiple classes", "Return null for missing parts"],
    functionName: "parseSelector",
    starterCode: `function parseSelector(selector) {\n  // Your code here\n}`,
    testCases: [
      { input: ["div#main.active"], expected: { tag: "div", id: "main", classes: ["active"] }, label: "tag + id + class" },
      { input: [".btn.primary"], expected: { tag: null, id: null, classes: ["btn", "primary"] }, label: "classes only" },
      { input: ["#app"], expected: { tag: null, id: "app", classes: [] }, label: "id only" },
      { input: ["span"], expected: { tag: "span", id: null, classes: [] }, label: "tag only" },
      { input: ["div.a.b.c"], expected: { tag: "div", id: null, classes: ["a", "b", "c"] }, label: "tag + multiple classes" },
    ],
    solution: `function parseSelector(selector) {
  let tag = null, id = null, classes = [];
  const idMatch = selector.match(/#([\\w-]+)/);
  if (idMatch) id = idMatch[1];
  const classMatches = selector.match(/\\.([\\w-]+)/g);
  if (classMatches) classes = classMatches.map(c => c.slice(1));
  const tagMatch = selector.match(/^([a-zA-Z][\\w-]*)/);
  if (tagMatch) tag = tagMatch[1];
  return { tag, id, classes };
}`,
  },
  {
    id: "web-specificity",
    title: "CSS Specificity Calculator",
    difficulty: "3-basic",
    category: "Web Development",
    description:
      "Calculate the specificity of a simple CSS selector. Return an array [a, b, c] where: a = number of ID selectors (#), b = number of class selectors (.), c = number of type/tag selectors (alphabetic words not preceded by # or .). Ignore pseudo-classes and pseudo-elements for simplicity.",
    examples: [
      'specificity("#main .nav li") => [1, 1, 1]',
      'specificity("div.container") => [0, 1, 1]',
    ],
    constraints: ["Return [ids, classes, tags]", "Simple selectors only (no combinators counting)"],
    functionName: "specificity",
    starterCode: `function specificity(selector) {\n  // Your code here\n}`,
    testCases: [
      { input: ["#main .nav li"], expected: [1, 1, 1], label: "id + class + tag" },
      { input: ["div.container"], expected: [0, 1, 1], label: "tag + class" },
      { input: ["#a #b"], expected: [2, 0, 0], label: "two ids" },
      { input: [".a .b .c"], expected: [0, 3, 0], label: "three classes" },
      { input: ["div p span"], expected: [0, 0, 3], label: "three tags" },
      { input: ["*"], expected: [0, 0, 0], label: "universal selector" },
    ],
    solution: `function specificity(selector) {
  const ids = (selector.match(/#[\\w-]+/g) || []).length;
  const classes = (selector.match(/\\.[\\w-]+/g) || []).length;
  const stripped = selector.replace(/#[\\w-]+/g, "").replace(/\\.[\\w-]+/g, "").replace(/[*>+~ ]+/g, " ").trim();
  const tags = stripped ? stripped.split(/\\s+/).filter(s => /^[a-zA-Z]/.test(s)).length : 0;
  return [ids, classes, tags];
}`,
  },
  {
    id: "web-match-selector",
    title: "Match Element to Selector",
    difficulty: "3-basic",
    category: "Web Development",
    description:
      "Given an element object with `tagName`, `id`, and `classList` (array of strings), and a simple selector string (tag, #id, or .class — one part only), return true if the element matches.",
    examples: [
      'matchesSelector({ tagName: "DIV", id: "main", classList: ["active"] }, "#main") => true',
      'matchesSelector({ tagName: "DIV", id: "", classList: [] }, ".active") => false',
    ],
    constraints: ["Handle tag, #id, and .class selectors", "Case-insensitive for tags"],
    functionName: "matchesSelector",
    starterCode: `function matchesSelector(element, selector) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ tagName: "DIV", id: "main", classList: ["active"] }, "#main"], expected: true, label: "id match" },
      { input: [{ tagName: "DIV", id: "", classList: ["active"] }, ".active"], expected: true, label: "class match" },
      { input: [{ tagName: "DIV", id: "", classList: [] }, "div"], expected: true, label: "tag match" },
      { input: [{ tagName: "SPAN", id: "", classList: [] }, "div"], expected: false, label: "tag mismatch" },
      { input: [{ tagName: "DIV", id: "x", classList: [] }, "#y"], expected: false, label: "id mismatch" },
    ],
    solution: `function matchesSelector(element, selector) {
  if (selector.startsWith("#")) return element.id === selector.slice(1);
  if (selector.startsWith(".")) return element.classList.includes(selector.slice(1));
  return element.tagName.toLowerCase() === selector.toLowerCase();
}`,
  },
  {
    id: "web-compare-specificity",
    title: "Compare Selector Specificity",
    difficulty: "3-basic",
    category: "Web Development",
    description:
      "Given two specificity arrays [a, b, c], return 1 if the first is more specific, -1 if the second is more specific, or 0 if they are equal. Compare from left to right (a first, then b, then c).",
    examples: [
      "compareSpecificity([1, 0, 0], [0, 5, 5]) => 1",
      "compareSpecificity([0, 1, 0], [0, 1, 1]) => -1",
    ],
    constraints: ["Compare components left to right"],
    functionName: "compareSpecificity",
    starterCode: `function compareSpecificity(a, b) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 0, 0], [0, 5, 5]], expected: 1, label: "id wins" },
      { input: [[0, 1, 0], [0, 1, 1]], expected: -1, label: "more tags wins" },
      { input: [[0, 2, 1], [0, 2, 1]], expected: 0, label: "equal" },
      { input: [[0, 0, 3], [0, 1, 0]], expected: -1, label: "class beats tags" },
    ],
    solution: `function compareSpecificity(a, b) {
  for (let i = 0; i < 3; i++) {
    if (a[i] > b[i]) return 1;
    if (a[i] < b[i]) return -1;
  }
  return 0;
}`,
  },

  // ── Level 4 ──
  {
    id: "web-box-model",
    title: "Box Model Total Size",
    difficulty: "4-easy",
    category: "Web Development",
    description:
      "Given an object with `width`, `height`, `padding` (single number applied to all sides), `border` (single number applied to all sides), and `margin` (single number applied to all sides), return the total outer width and height as an object { totalWidth, totalHeight }. This simulates the content-box model.",
    examples: [
      'boxModel({ width: 100, height: 50, padding: 10, border: 2, margin: 5 }) => { totalWidth: 134, totalHeight: 84 }',
    ],
    constraints: ["Content-box model: total = content + 2*(padding + border + margin)"],
    functionName: "boxModel",
    starterCode: `function boxModel({ width, height, padding, border, margin }) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ width: 100, height: 50, padding: 10, border: 2, margin: 5 }], expected: { totalWidth: 134, totalHeight: 84 }, label: "standard box" },
      { input: [{ width: 200, height: 100, padding: 0, border: 0, margin: 0 }], expected: { totalWidth: 200, totalHeight: 100 }, label: "no extras" },
      { input: [{ width: 50, height: 50, padding: 5, border: 1, margin: 0 }], expected: { totalWidth: 62, totalHeight: 62 }, label: "no margin" },
    ],
    solution: `function boxModel({ width, height, padding, border, margin }) {
  const extra = 2 * (padding + border + margin);
  return { totalWidth: width + extra, totalHeight: height + extra };
}`,
  },
  {
    id: "web-classlist-toggle",
    title: "ClassList Toggle",
    difficulty: "4-easy",
    category: "Web Development",
    description:
      "Given an array of class names and a class to toggle, return the new array. If the class exists, remove it; if it does not exist, add it to the end.",
    examples: [
      'toggleClass(["active", "btn"], "active") => ["btn"]',
      'toggleClass(["btn"], "active") => ["btn", "active"]',
    ],
    constraints: ["Return a new array", "Only toggle exact matches"],
    functionName: "toggleClass",
    starterCode: `function toggleClass(classList, className) {\n  // Your code here\n}`,
    testCases: [
      { input: [["active", "btn"], "active"], expected: ["btn"], label: "remove existing" },
      { input: [["btn"], "active"], expected: ["btn", "active"], label: "add missing" },
      { input: [[], "new"], expected: ["new"], label: "add to empty" },
      { input: [["a", "b", "c"], "b"], expected: ["a", "c"], label: "remove middle" },
    ],
    solution: `function toggleClass(classList, className) {
  return classList.includes(className) ? classList.filter(c => c !== className) : [...classList, className];
}`,
  },
  {
    id: "web-inline-style-parse",
    title: "Parse Inline Style String",
    difficulty: "4-easy",
    category: "Web Development",
    description:
      "Parse a CSS inline style string (e.g. 'color: red; font-size: 14px;') into an object mapping property names to values. Trim whitespace from keys and values. Ignore empty segments.",
    examples: [
      'parseStyle("color: red; font-size: 14px") => { color: "red", "font-size": "14px" }',
    ],
    constraints: ["Split on semicolons, then colons", "Trim whitespace"],
    functionName: "parseStyle",
    starterCode: `function parseStyle(styleStr) {\n  // Your code here\n}`,
    testCases: [
      { input: ["color: red; font-size: 14px"], expected: { color: "red", "font-size": "14px" }, label: "two properties" },
      { input: [""], expected: {}, label: "empty string" },
      { input: ["margin: 0"], expected: { margin: "0" }, label: "single property" },
      { input: ["  padding : 10px ; border : 1px solid black ; "], expected: { padding: "10px", border: "1px solid black" }, label: "extra whitespace" },
    ],
    solution: `function parseStyle(styleStr) {
  const result = {};
  if (!styleStr.trim()) return result;
  styleStr.split(";").forEach(part => {
    const idx = part.indexOf(":");
    if (idx === -1) return;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key) result[key] = val;
  });
  return result;
}`,
  },
  {
    id: "web-style-to-string",
    title: "Style Object to String",
    difficulty: "4-easy",
    category: "Web Development",
    description:
      "Convert a style object (e.g. { color: 'red', fontSize: '14px' }) to an inline CSS string with kebab-case properties. Convert camelCase keys to kebab-case.",
    examples: [
      'styleToString({ color: "red", fontSize: "14px" }) => "color: red; font-size: 14px"',
    ],
    constraints: ["Convert camelCase to kebab-case", "Separate with '; '"],
    functionName: "styleToString",
    starterCode: `function styleToString(styles) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ color: "red", fontSize: "14px" }], expected: "color: red; font-size: 14px", label: "camelCase conversion" },
      { input: [{}], expected: "", label: "empty object" },
      { input: [{ margin: "0" }], expected: "margin: 0", label: "no conversion needed" },
      { input: [{ backgroundColor: "blue", borderRadius: "5px" }], expected: "background-color: blue; border-radius: 5px", label: "multi-word props" },
    ],
    solution: `function styleToString(styles) {
  return Object.entries(styles).map(([key, val]) => {
    const kebab = key.replace(/[A-Z]/g, m => "-" + m.toLowerCase());
    return kebab + ": " + val;
  }).join("; ");
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 5-6: HTTP, URLs, Query Strings
  // ══════════════════════════════════════════════════════

  // ── Level 5 ──
  {
    id: "web-parse-url",
    title: "Parse URL Components",
    difficulty: "5-elementary",
    category: "Web Development",
    description:
      "Parse a URL string and return an object with `protocol`, `host`, `path`, and `query` (the query string without '?'). Assume well-formed URLs like 'https://example.com/path?key=val'.",
    examples: [
      'parseURL("https://example.com/path?key=val") => { protocol: "https", host: "example.com", path: "/path", query: "key=val" }',
    ],
    constraints: ["Handle missing query string (return empty string)", "Handle missing path (return '/')"],
    functionName: "parseURL",
    starterCode: `function parseURL(url) {\n  // Your code here\n}`,
    testCases: [
      { input: ["https://example.com/path?key=val"], expected: { protocol: "https", host: "example.com", path: "/path", query: "key=val" }, label: "full URL" },
      { input: ["http://test.com"], expected: { protocol: "http", host: "test.com", path: "/", query: "" }, label: "no path or query" },
      { input: ["https://api.dev/a/b/c"], expected: { protocol: "https", host: "api.dev", path: "/a/b/c", query: "" }, label: "deep path no query" },
      { input: ["http://x.com?a=1&b=2"], expected: { protocol: "http", host: "x.com", path: "/", query: "a=1&b=2" }, label: "query no path" },
    ],
    solution: `function parseURL(url) {
  const [protocolRest, rest] = url.split("://");
  const protocol = protocolRest;
  const [hostPath, ...queryParts] = rest.split("?");
  const query = queryParts.join("?");
  const slashIdx = hostPath.indexOf("/");
  const host = slashIdx === -1 ? hostPath : hostPath.slice(0, slashIdx);
  const path = slashIdx === -1 ? "/" : hostPath.slice(slashIdx);
  return { protocol, host, path: path || "/", query };
}`,
  },
  {
    id: "web-query-string-parse",
    title: "Parse Query String",
    difficulty: "5-elementary",
    category: "Web Development",
    description:
      "Parse a query string (without the leading '?') into an object of key-value pairs. Decode URI components. Handle empty string returning empty object.",
    examples: [
      'parseQueryString("name=John&age=30") => { name: "John", age: "30" }',
      'parseQueryString("q=hello%20world") => { q: "hello world" }',
    ],
    constraints: ["Decode URI components", "Values are always strings"],
    functionName: "parseQueryString",
    starterCode: `function parseQueryString(qs) {\n  // Your code here\n}`,
    testCases: [
      { input: ["name=John&age=30"], expected: { name: "John", age: "30" }, label: "basic pairs" },
      { input: ["q=hello%20world"], expected: { q: "hello world" }, label: "encoded space" },
      { input: [""], expected: {}, label: "empty string" },
      { input: ["a=1"], expected: { a: "1" }, label: "single pair" },
      { input: ["key=a%26b"], expected: { key: "a&b" }, label: "encoded ampersand" },
    ],
    solution: `function parseQueryString(qs) {
  if (!qs) return {};
  const result = {};
  qs.split("&").forEach(pair => {
    const [key, ...vals] = pair.split("=");
    result[decodeURIComponent(key)] = decodeURIComponent(vals.join("="));
  });
  return result;
}`,
  },
  {
    id: "web-query-string-build",
    title: "Build Query String",
    difficulty: "5-elementary",
    category: "Web Development",
    description:
      "Given an object of key-value pairs, build a query string (without leading '?'). Encode URI components. Sort keys alphabetically for consistent output.",
    examples: [
      'buildQueryString({ name: "John", age: "30" }) => "age=30&name=John"',
    ],
    constraints: ["Encode URI components", "Sort keys alphabetically"],
    functionName: "buildQueryString",
    starterCode: `function buildQueryString(params) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ name: "John", age: "30" }], expected: "age=30&name=John", label: "sorted keys" },
      { input: [{}], expected: "", label: "empty object" },
      { input: [{ q: "hello world" }], expected: "q=hello%20world", label: "encode space" },
      { input: [{ a: "1", b: "2", c: "3" }], expected: "a=1&b=2&c=3", label: "three params" },
    ],
    solution: `function buildQueryString(params) {
  return Object.keys(params).sort().map(k => encodeURIComponent(k) + "=" + encodeURIComponent(params[k])).join("&");
}`,
  },
  {
    id: "web-http-method-check",
    title: "HTTP Method Validator",
    difficulty: "5-elementary",
    category: "Web Development",
    description:
      "Given a string, return true if it is a valid HTTP method (GET, POST, PUT, DELETE, PATCH, HEAD, OPTIONS). Case-insensitive.",
    examples: [
      'isValidMethod("GET") => true',
      'isValidMethod("FETCH") => false',
    ],
    constraints: ["Case-insensitive", "Only standard HTTP methods"],
    functionName: "isValidMethod",
    starterCode: `function isValidMethod(method) {\n  // Your code here\n}`,
    testCases: [
      { input: ["GET"], expected: true, label: "GET" },
      { input: ["post"], expected: true, label: "lowercase post" },
      { input: ["FETCH"], expected: false, label: "invalid method" },
      { input: ["Delete"], expected: true, label: "mixed case" },
      { input: ["PATCH"], expected: true, label: "PATCH" },
      { input: ["OPTIONS"], expected: true, label: "OPTIONS" },
      { input: ["HEAD"], expected: true, label: "HEAD" },
      { input: [""], expected: false, label: "empty string" },
    ],
    solution: `function isValidMethod(method) {
  return ["GET", "POST", "PUT", "DELETE", "PATCH", "HEAD", "OPTIONS"].includes(method.toUpperCase());
}`,
  },

  // ── Level 6 ──
  {
    id: "web-status-code-category",
    title: "HTTP Status Code Category",
    difficulty: "6-intermediate-low",
    category: "Web Development",
    description:
      'Given an HTTP status code (number), return its category: "informational" (1xx), "success" (2xx), "redirection" (3xx), "client-error" (4xx), "server-error" (5xx), or "unknown".',
    examples: [
      'statusCategory(200) => "success"',
      'statusCategory(404) => "client-error"',
    ],
    constraints: ["Return 'unknown' for codes outside 100-599"],
    functionName: "statusCategory",
    starterCode: `function statusCategory(code) {\n  // Your code here\n}`,
    testCases: [
      { input: [200], expected: "success", label: "200 OK" },
      { input: [404], expected: "client-error", label: "404" },
      { input: [500], expected: "server-error", label: "500" },
      { input: [301], expected: "redirection", label: "301 redirect" },
      { input: [100], expected: "informational", label: "100 continue" },
      { input: [600], expected: "unknown", label: "out of range" },
      { input: [99], expected: "unknown", label: "below range" },
    ],
    solution: `function statusCategory(code) {
  if (code >= 100 && code < 200) return "informational";
  if (code >= 200 && code < 300) return "success";
  if (code >= 300 && code < 400) return "redirection";
  if (code >= 400 && code < 500) return "client-error";
  if (code >= 500 && code < 600) return "server-error";
  return "unknown";
}`,
  },
  {
    id: "web-url-join",
    title: "URL Path Join",
    difficulty: "6-intermediate-low",
    category: "Web Development",
    description:
      "Join URL path segments together, handling duplicate slashes. Given an array of path segments, return a single path with exactly one slash between segments. Preserve leading slash, remove trailing slash (unless the result is just '/').",
    examples: [
      'urlJoin(["/api", "/users/", "/123"]) => "/api/users/123"',
      'urlJoin(["api", "users"]) => "/api/users"',
    ],
    constraints: ["Always start with /", "No trailing slash (except for root '/')"],
    functionName: "urlJoin",
    starterCode: `function urlJoin(segments) {\n  // Your code here\n}`,
    testCases: [
      { input: [["/api", "/users/", "/123"]], expected: "/api/users/123", label: "trim slashes" },
      { input: [["api", "users"]], expected: "/api/users", label: "no leading slash" },
      { input: [["/"]], expected: "/", label: "root only" },
      { input: [["/a/", "/b/", "/c/"]], expected: "/a/b/c", label: "multiple trailing slashes" },
      { input: [["", ""]], expected: "/", label: "empty segments" },
    ],
    solution: `function urlJoin(segments) {
  const joined = "/" + segments.map(s => s.replace(/^\\/+|\\/*$/g, "")).filter(Boolean).join("/");
  return joined === "" ? "/" : joined;
}`,
  },
  {
    id: "web-content-type-parse",
    title: "Parse Content-Type Header",
    difficulty: "6-intermediate-low",
    category: "Web Development",
    description:
      "Parse a Content-Type header string and return an object with `type` (the MIME type) and `params` (an object of parameters). E.g. 'text/html; charset=utf-8' => { type: 'text/html', params: { charset: 'utf-8' } }.",
    examples: [
      'parseContentType("text/html; charset=utf-8") => { type: "text/html", params: { charset: "utf-8" } }',
    ],
    constraints: ["Trim whitespace", "Handle missing params"],
    functionName: "parseContentType",
    starterCode: `function parseContentType(header) {\n  // Your code here\n}`,
    testCases: [
      { input: ["text/html; charset=utf-8"], expected: { type: "text/html", params: { charset: "utf-8" } }, label: "with charset" },
      { input: ["application/json"], expected: { type: "application/json", params: {} }, label: "no params" },
      { input: ["multipart/form-data; boundary=abc123"], expected: { type: "multipart/form-data", params: { boundary: "abc123" } }, label: "boundary param" },
    ],
    solution: `function parseContentType(header) {
  const parts = header.split(";").map(s => s.trim());
  const type = parts[0];
  const params = {};
  for (let i = 1; i < parts.length; i++) {
    const [key, ...vals] = parts[i].split("=");
    params[key.trim()] = vals.join("=").trim();
  }
  return { type, params };
}`,
  },
  {
    id: "web-slug-generator",
    title: "URL Slug Generator",
    difficulty: "6-intermediate-low",
    category: "Web Development",
    description:
      "Convert a title string into a URL-friendly slug. Lowercase, replace spaces and special characters with hyphens, collapse multiple hyphens, trim hyphens from start/end.",
    examples: [
      'toSlug("Hello World!") => "hello-world"',
      'toSlug("  This is   a TEST  ") => "this-is-a-test"',
    ],
    constraints: ["Lowercase", "Only alphanumeric and hyphens", "No leading/trailing hyphens"],
    functionName: "toSlug",
    starterCode: `function toSlug(title) {\n  // Your code here\n}`,
    testCases: [
      { input: ["Hello World!"], expected: "hello-world", label: "basic slug" },
      { input: ["  This is   a TEST  "], expected: "this-is-a-test", label: "extra spaces" },
      { input: ["foo---bar"], expected: "foo-bar", label: "collapse hyphens" },
      { input: ["A & B @ C"], expected: "a-b-c", label: "special chars" },
      { input: ["already-a-slug"], expected: "already-a-slug", label: "already slug" },
    ],
    solution: `function toSlug(title) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 7-8: Cookies, JWT, Auth Headers
  // ══════════════════════════════════════════════════════

  // ── Level 7 ──
  {
    id: "web-parse-cookie",
    title: "Parse Cookie String",
    difficulty: "7-intermediate",
    category: "Web Development",
    description:
      "Parse a cookie header string (e.g. 'name=value; session=abc123') into an object of key-value pairs. Trim whitespace from keys and values.",
    examples: [
      'parseCookie("name=John; session=abc") => { name: "John", session: "abc" }',
    ],
    constraints: ["Split on ';' then '='", "Trim whitespace", "Handle values with '=' in them"],
    functionName: "parseCookie",
    starterCode: `function parseCookie(cookieStr) {\n  // Your code here\n}`,
    testCases: [
      { input: ["name=John; session=abc"], expected: { name: "John", session: "abc" }, label: "two cookies" },
      { input: [""], expected: {}, label: "empty string" },
      { input: ["token=abc=def"], expected: { token: "abc=def" }, label: "value with equals" },
      { input: ["a=1; b=2; c=3"], expected: { a: "1", b: "2", c: "3" }, label: "three cookies" },
    ],
    solution: `function parseCookie(cookieStr) {
  if (!cookieStr.trim()) return {};
  const result = {};
  cookieStr.split(";").forEach(pair => {
    const idx = pair.indexOf("=");
    if (idx === -1) return;
    result[pair.slice(0, idx).trim()] = pair.slice(idx + 1).trim();
  });
  return result;
}`,
  },
  {
    id: "web-build-set-cookie",
    title: "Build Set-Cookie Header",
    difficulty: "7-intermediate",
    category: "Web Development",
    description:
      "Given a name, value, and options object (with optional properties: `maxAge` (number of seconds), `path` (string), `httpOnly` (boolean), `secure` (boolean)), build a Set-Cookie header string.",
    examples: [
      'buildSetCookie("session", "abc", { maxAge: 3600, path: "/", httpOnly: true }) => "session=abc; Max-Age=3600; Path=/; HttpOnly"',
    ],
    constraints: ["Include only provided options", "Boolean flags have no value"],
    functionName: "buildSetCookie",
    starterCode: `function buildSetCookie(name, value, options) {\n  // Your code here\n}`,
    testCases: [
      { input: ["session", "abc", { maxAge: 3600, path: "/", httpOnly: true }], expected: "session=abc; Max-Age=3600; Path=/; HttpOnly", label: "full options" },
      { input: ["id", "123", {}], expected: "id=123", label: "no options" },
      { input: ["token", "xyz", { secure: true }], expected: "token=xyz; Secure", label: "secure only" },
      { input: ["pref", "dark", { path: "/app", maxAge: 86400 }], expected: "pref=dark; Max-Age=86400; Path=/app", label: "path and maxAge" },
    ],
    solution: `function buildSetCookie(name, value, options) {
  let cookie = name + "=" + value;
  if (options.maxAge !== undefined) cookie += "; Max-Age=" + options.maxAge;
  if (options.path) cookie += "; Path=" + options.path;
  if (options.httpOnly) cookie += "; HttpOnly";
  if (options.secure) cookie += "; Secure";
  return cookie;
}`,
  },
  {
    id: "web-jwt-decode",
    title: "Decode JWT Payload",
    difficulty: "7-intermediate",
    category: "Web Development",
    description:
      "Decode the payload (middle part) of a JWT token. A JWT has three base64url-encoded parts separated by dots. Decode the second part and parse it as JSON. Use atob for base64 decoding (replace '-' with '+' and '_' with '/' for base64url). Return the parsed object.",
    examples: [
      'decodeJWT("eyJhbGciOiJIUzI1NiJ9.eyJ1c2VyIjoiam9obiIsInJvbGUiOiJhZG1pbiJ9.sig") => { user: "john", role: "admin" }',
    ],
    constraints: ["Decode base64url", "Parse JSON", "Only return payload (second part)"],
    functionName: "decodeJWT",
    starterCode: `function decodeJWT(token) {\n  // Your code here\n}`,
    testCases: [
      { input: ["eyJhbGciOiJIUzI1NiJ9.eyJ1c2VyIjoiam9obiIsInJvbGUiOiJhZG1pbiJ9.signature"], expected: { user: "john", role: "admin" }, label: "basic JWT" },
      { input: ["header.eyJpZCI6MSwibmFtZSI6InRlc3QifQ.sig"], expected: { id: 1, name: "test" }, label: "numeric id" },
    ],
    solution: `function decodeJWT(token) {
  const payload = token.split(".")[1];
  const base64 = payload.replace(/-/g, "+").replace(/_/g, "/");
  return JSON.parse(atob(base64));
}`,
  },
  {
    id: "web-basic-auth-parse",
    title: "Parse Basic Auth Header",
    difficulty: "7-intermediate",
    category: "Web Development",
    description:
      "Parse an HTTP Basic Authorization header. The header value is 'Basic <base64>' where the base64 decodes to 'username:password'. Return an object with `username` and `password`. Return null if the header is invalid.",
    examples: [
      'parseBasicAuth("Basic am9objpzZWNyZXQ=") => { username: "john", password: "secret" }',
    ],
    constraints: ["Must start with 'Basic '", "Decode base64", "Return null if invalid"],
    functionName: "parseBasicAuth",
    starterCode: `function parseBasicAuth(header) {\n  // Your code here\n}`,
    testCases: [
      { input: ["Basic am9objpzZWNyZXQ="], expected: { username: "john", password: "secret" }, label: "valid auth" },
      { input: ["Bearer token123"], expected: null, label: "not basic auth" },
      { input: ["Basic dXNlcjpwYXNz"], expected: { username: "user", password: "pass" }, label: "another valid" },
      { input: [""], expected: null, label: "empty header" },
    ],
    solution: `function parseBasicAuth(header) {
  if (!header || !header.startsWith("Basic ")) return null;
  try {
    const decoded = atob(header.slice(6));
    const idx = decoded.indexOf(":");
    if (idx === -1) return null;
    return { username: decoded.slice(0, idx), password: decoded.slice(idx + 1) };
  } catch { return null; }
}`,
  },

  // ── Level 8 ──
  {
    id: "web-session-store",
    title: "In-Memory Session Store",
    difficulty: "8-intermediate-high",
    category: "Web Development",
    description:
      "Implement a session store factory. `createSessionStore()` returns an object with: `create(data)` - creates a session with a random id (use the provided `generateId` helper which returns a string), stores the data, returns the id; `get(id)` - returns the session data or null; `destroy(id)` - removes the session, returns true if existed. For testing, `generateId` is a counter-based function passed as argument.",
    examples: [
      'const store = createSessionStore(() => "s1"); store.create({user:"john"}) => "s1"; store.get("s1") => {user:"john"}',
    ],
    constraints: ["Return null for non-existent sessions", "destroy returns boolean"],
    functionName: "createSessionStore",
    starterCode: `function createSessionStore(generateId) {\n  // Your code here\n}`,
    testCases: [
      { input: ["() => 's1'", ["create", { user: "john" }]], expected: "s1", label: "create session" },
      { input: ["() => 's1'", ["create", { user: "john" }], ["get", "s1"]], expected: { user: "john" }, label: "get session" },
      { input: ["() => 's1'", ["get", "nonexistent"]], expected: null, label: "get non-existent" },
      { input: ["() => 's1'", ["create", { a: 1 }], ["destroy", "s1"]], expected: true, label: "destroy existing" },
      { input: ["() => 's1'", ["destroy", "nope"]], expected: false, label: "destroy non-existent" },
    ],
    solution: `function createSessionStore(generateId) {
  const sessions = {};
  return {
    create(data) { const id = generateId(); sessions[id] = data; return id; },
    get(id) { return sessions[id] || null; },
    destroy(id) { if (sessions[id]) { delete sessions[id]; return true; } return false; }
  };
}`,
  },
  {
    id: "web-bearer-token-extract",
    title: "Extract Bearer Token",
    difficulty: "8-intermediate-high",
    category: "Web Development",
    description:
      "Given a headers object (key-value pairs), extract the Bearer token from the Authorization header. Return the token string, or null if no valid Bearer token is found. The key lookup should be case-insensitive.",
    examples: [
      'extractBearer({ Authorization: "Bearer abc123" }) => "abc123"',
      'extractBearer({ authorization: "Basic xyz" }) => null',
    ],
    constraints: ["Case-insensitive header key lookup", "Must start with 'Bearer '"],
    functionName: "extractBearer",
    starterCode: `function extractBearer(headers) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ Authorization: "Bearer abc123" }], expected: "abc123", label: "standard auth" },
      { input: [{ authorization: "Bearer xyz" }], expected: "xyz", label: "lowercase header" },
      { input: [{ Authorization: "Basic abc" }], expected: null, label: "not bearer" },
      { input: [{}], expected: null, label: "no auth header" },
      { input: [{ AUTHORIZATION: "Bearer   tok  " }], expected: "tok", label: "trim token" },
    ],
    solution: `function extractBearer(headers) {
  const key = Object.keys(headers).find(k => k.toLowerCase() === "authorization");
  if (!key) return null;
  const val = headers[key];
  if (!val.startsWith("Bearer ")) return null;
  return val.slice(7).trim() || null;
}`,
  },
  {
    id: "web-jwt-expiry-check",
    title: "Check JWT Expiry",
    difficulty: "8-intermediate-high",
    category: "Web Development",
    description:
      "Given a JWT payload object with an `exp` field (Unix timestamp in seconds) and a current timestamp (also in seconds), return 'valid' if the token has not expired, 'expired' if it has, or 'no-expiry' if no `exp` field exists.",
    examples: [
      'checkExpiry({ exp: 1000 }, 500) => "valid"',
      'checkExpiry({ exp: 1000 }, 1500) => "expired"',
    ],
    constraints: ["Compare exp to current time", "Handle missing exp field"],
    functionName: "checkExpiry",
    starterCode: `function checkExpiry(payload, now) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ exp: 1000 }, 500], expected: "valid", label: "not expired" },
      { input: [{ exp: 1000 }, 1500], expected: "expired", label: "expired" },
      { input: [{ exp: 1000 }, 1000], expected: "expired", label: "exactly at expiry" },
      { input: [{ user: "john" }, 500], expected: "no-expiry", label: "no exp field" },
    ],
    solution: `function checkExpiry(payload, now) {
  if (payload.exp === undefined) return "no-expiry";
  return now < payload.exp ? "valid" : "expired";
}`,
  },
  {
    id: "web-hash-params",
    title: "Parse URL Hash Parameters",
    difficulty: "8-intermediate-high",
    category: "Web Development",
    description:
      "Parse a URL hash fragment that contains key-value pairs (used in OAuth implicit flow). Given a string like '#access_token=abc&token_type=bearer', parse it into an object. Remove the leading '#'.",
    examples: [
      'parseHash("#access_token=abc&token_type=bearer") => { access_token: "abc", token_type: "bearer" }',
    ],
    constraints: ["Remove leading '#'", "Parse like query string"],
    functionName: "parseHash",
    starterCode: `function parseHash(hash) {\n  // Your code here\n}`,
    testCases: [
      { input: ["#access_token=abc&token_type=bearer"], expected: { access_token: "abc", token_type: "bearer" }, label: "OAuth hash" },
      { input: ["#"], expected: {}, label: "empty hash" },
      { input: [""], expected: {}, label: "no hash" },
      { input: ["#state=xyz&code=123"], expected: { state: "xyz", code: "123" }, label: "state and code" },
    ],
    solution: `function parseHash(hash) {
  const str = hash.replace(/^#/, "");
  if (!str) return {};
  const result = {};
  str.split("&").forEach(pair => {
    const [key, ...vals] = pair.split("=");
    result[key] = vals.join("=");
  });
  return result;
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 9-10: REST API Design, Route Matching, Middleware
  // ══════════════════════════════════════════════════════

  // ── Level 9 ──
  {
    id: "web-route-match",
    title: "Route Pattern Matcher",
    difficulty: "9-advanced-low",
    category: "Web Development",
    description:
      "Given a route pattern with named parameters (e.g. '/users/:id/posts/:postId') and an actual path (e.g. '/users/42/posts/7'), return an object with the extracted parameters or null if the path does not match the pattern.",
    examples: [
      'matchRoute("/users/:id", "/users/42") => { id: "42" }',
      'matchRoute("/users/:id", "/posts/42") => null',
    ],
    constraints: ["Parameters start with ':'", "Exact segment count must match", "Return null on mismatch"],
    functionName: "matchRoute",
    starterCode: `function matchRoute(pattern, path) {\n  // Your code here\n}`,
    testCases: [
      { input: ["/users/:id", "/users/42"], expected: { id: "42" }, label: "single param" },
      { input: ["/users/:id/posts/:postId", "/users/1/posts/5"], expected: { id: "1", postId: "5" }, label: "two params" },
      { input: ["/users/:id", "/posts/42"], expected: null, label: "mismatch" },
      { input: ["/api/v1", "/api/v1"], expected: {}, label: "no params, exact match" },
      { input: ["/a/:b/c", "/a/x/c"], expected: { b: "x" }, label: "param in middle" },
      { input: ["/a/:b", "/a/b/c"], expected: null, label: "extra segment" },
    ],
    solution: `function matchRoute(pattern, path) {
  const patParts = pattern.split("/").filter(Boolean);
  const pathParts = path.split("/").filter(Boolean);
  if (patParts.length !== pathParts.length) return null;
  const params = {};
  for (let i = 0; i < patParts.length; i++) {
    if (patParts[i].startsWith(":")) {
      params[patParts[i].slice(1)] = pathParts[i];
    } else if (patParts[i] !== pathParts[i]) {
      return null;
    }
  }
  return params;
}`,
  },
  {
    id: "web-middleware-chain",
    title: "Middleware Chain Executor",
    difficulty: "9-advanced-low",
    category: "Web Development",
    description:
      "Simulate a middleware chain. Given an array of middleware function strings (each takes `ctx` object and returns modified `ctx`) and an initial context object, execute each middleware in order, passing the result of each to the next. Return the final context. Each middleware string is evaluated as a function.",
    examples: [
      'runMiddleware(["(ctx) => ({...ctx, a: 1})", "(ctx) => ({...ctx, b: 2})"], {}) => { a: 1, b: 2 }',
    ],
    constraints: ["Execute in order", "Each middleware receives output of previous"],
    functionName: "runMiddleware",
    starterCode: `function runMiddleware(middlewares, ctx) {\n  // Your code here\n}`,
    testCases: [
      { input: [["(ctx) => ({...ctx, a: 1})", "(ctx) => ({...ctx, b: 2})"], {}], expected: { a: 1, b: 2 }, label: "two middlewares" },
      { input: [[], { x: 1 }], expected: { x: 1 }, label: "no middleware" },
      { input: [["(ctx) => ({...ctx, count: (ctx.count || 0) + 1})", "(ctx) => ({...ctx, count: ctx.count + 1})"], {}], expected: { count: 2 }, label: "accumulate" },
    ],
    solution: `function runMiddleware(middlewares, ctx) {
  return middlewares.reduce((c, mw) => {
    const fn = eval(mw);
    return fn(c);
  }, ctx);
}`,
  },
  {
    id: "web-rest-resource-urls",
    title: "Generate REST Resource URLs",
    difficulty: "9-advanced-low",
    category: "Web Development",
    description:
      "Given a resource name (e.g. 'users'), generate the standard REST endpoint patterns. Return an object with keys: list, create, read, update, delete, each mapped to their method and path string.",
    examples: [
      'restEndpoints("users") => { list: "GET /users", create: "POST /users", read: "GET /users/:id", update: "PUT /users/:id", delete: "DELETE /users/:id" }',
    ],
    constraints: ["Follow REST conventions", "Use :id for resource identifier"],
    functionName: "restEndpoints",
    starterCode: `function restEndpoints(resource) {\n  // Your code here\n}`,
    testCases: [
      { input: ["users"], expected: { list: "GET /users", create: "POST /users", read: "GET /users/:id", update: "PUT /users/:id", delete: "DELETE /users/:id" }, label: "users resource" },
      { input: ["posts"], expected: { list: "GET /posts", create: "POST /posts", read: "GET /posts/:id", update: "PUT /posts/:id", delete: "DELETE /posts/:id" }, label: "posts resource" },
    ],
    solution: `function restEndpoints(resource) {
  return {
    list: "GET /" + resource,
    create: "POST /" + resource,
    read: "GET /" + resource + "/:id",
    update: "PUT /" + resource + "/:id",
    delete: "DELETE /" + resource + "/:id"
  };
}`,
  },
  {
    id: "web-request-router",
    title: "Simple Request Router",
    difficulty: "9-advanced-low",
    category: "Web Development",
    description:
      "Given an array of route definitions (each: { method, pattern, handler (string name) }) and a request { method, path }, find the first matching route and return { handler, params }. Return null if no route matches. Use the same pattern matching as web-route-match (segments with :param).",
    examples: [
      'route([{method:"GET",pattern:"/users/:id",handler:"getUser"}], {method:"GET",path:"/users/1"}) => {handler:"getUser",params:{id:"1"}}',
    ],
    constraints: ["Method must match exactly", "First match wins"],
    functionName: "route",
    starterCode: `function route(routes, request) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ method: "GET", pattern: "/users/:id", handler: "getUser" }], { method: "GET", path: "/users/1" }], expected: { handler: "getUser", params: { id: "1" } }, label: "match route" },
      { input: [[{ method: "GET", pattern: "/users", handler: "listUsers" }], { method: "POST", path: "/users" }], expected: null, label: "method mismatch" },
      { input: [[{ method: "GET", pattern: "/a", handler: "h1" }, { method: "GET", pattern: "/a", handler: "h2" }], { method: "GET", path: "/a" }], expected: { handler: "h1", params: {} }, label: "first match wins" },
    ],
    solution: `function route(routes, request) {
  for (const r of routes) {
    if (r.method !== request.method) continue;
    const patParts = r.pattern.split("/").filter(Boolean);
    const pathParts = request.path.split("/").filter(Boolean);
    if (patParts.length !== pathParts.length) continue;
    const params = {};
    let match = true;
    for (let i = 0; i < patParts.length; i++) {
      if (patParts[i].startsWith(":")) params[patParts[i].slice(1)] = pathParts[i];
      else if (patParts[i] !== pathParts[i]) { match = false; break; }
    }
    if (match) return { handler: r.handler, params };
  }
  return null;
}`,
  },

  // ── Level 10 ──
  {
    id: "web-response-builder",
    title: "HTTP Response Builder",
    difficulty: "10-advanced",
    category: "Web Development",
    description:
      "Create a response builder factory. `createResponse(statusCode)` returns a builder with chainable methods: `header(name, value)`, `json(data)`, `text(data)`. Calling `json` or `text` finalizes and returns { status, headers, body, contentType }. Headers accumulate via chaining.",
    examples: [
      'createResponse(200).header("X-Custom","1").json({ok:true}) => {status:200,headers:{"X-Custom":"1"},body:{ok:true},contentType:"application/json"}',
    ],
    constraints: ["Chainable header method", "json sets contentType to application/json", "text sets contentType to text/plain"],
    functionName: "createResponse",
    starterCode: `function createResponse(statusCode) {\n  // Your code here\n}`,
    testCases: [
      { input: [200, ["json", { ok: true }]], expected: { status: 200, headers: {}, body: { ok: true }, contentType: "application/json" }, label: "simple JSON response" },
      { input: [404, ["text", "Not Found"]], expected: { status: 404, headers: {}, body: "Not Found", contentType: "text/plain" }, label: "text response" },
      { input: [200, ["header", "X-A", "1"], ["header", "X-B", "2"], ["json", { x: 1 }]], expected: { status: 200, headers: { "X-A": "1", "X-B": "2" }, body: { x: 1 }, contentType: "application/json" }, label: "with headers" },
    ],
    solution: `function createResponse(statusCode) {
  const headers = {};
  return {
    header(name, value) { headers[name] = value; return this; },
    json(data) { return { status: statusCode, headers, body: data, contentType: "application/json" }; },
    text(data) { return { status: statusCode, headers, body: data, contentType: "text/plain" }; }
  };
}`,
  },
  {
    id: "web-rate-limiter",
    title: "Rate Limiter",
    difficulty: "10-advanced",
    category: "Web Development",
    description:
      "Implement a rate limiter. Given a max number of requests and a time window (in ms), create a function `isAllowed(clientId, timestamp)` that returns true if the client has not exceeded the limit in the window. Track request timestamps per client.",
    examples: [
      'const limiter = createRateLimiter(2, 1000); limiter("A", 0) => true; limiter("A", 500) => true; limiter("A", 800) => false',
    ],
    constraints: ["Track per client", "Sliding window based on timestamps"],
    functionName: "createRateLimiter",
    starterCode: `function createRateLimiter(maxRequests, windowMs) {\n  // Your code here\n}`,
    testCases: [
      { input: [2, 1000, ["A", 0], ["A", 500], ["A", 800]], expected: [true, true, false], label: "exceeds limit" },
      { input: [2, 1000, ["A", 0], ["A", 500], ["A", 1500]], expected: [true, true, true], label: "window expired" },
      { input: [1, 100, ["A", 0], ["B", 0]], expected: [true, true], label: "different clients" },
    ],
    solution: `function createRateLimiter(maxRequests, windowMs) {
  const clients = {};
  return function(clientId, timestamp) {
    if (!clients[clientId]) clients[clientId] = [];
    clients[clientId] = clients[clientId].filter(t => timestamp - t < windowMs);
    if (clients[clientId].length >= maxRequests) return false;
    clients[clientId].push(timestamp);
    return true;
  };
}`,
  },
  {
    id: "web-content-negotiation",
    title: "Content Negotiation",
    difficulty: "10-advanced",
    category: "Web Development",
    description:
      "Given an Accept header string (e.g. 'text/html, application/json;q=0.9, */*;q=0.1') and an array of available content types, return the best matching type. Parse quality values (default q=1). Return the available type with the highest quality match, or null if none match.",
    examples: [
      'negotiate("text/html, application/json;q=0.9", ["application/json", "text/html"]) => "text/html"',
    ],
    constraints: ["Parse q values (default 1.0)", "Higher q wins", "Return null if no match"],
    functionName: "negotiate",
    starterCode: `function negotiate(acceptHeader, available) {\n  // Your code here\n}`,
    testCases: [
      { input: ["text/html, application/json;q=0.9", ["application/json", "text/html"]], expected: "text/html", label: "html preferred" },
      { input: ["application/json", ["application/json", "text/html"]], expected: "application/json", label: "single accept" },
      { input: ["text/xml", ["application/json"]], expected: null, label: "no match" },
      { input: ["*/*;q=0.1, application/json;q=0.5", ["text/html", "application/json"]], expected: "application/json", label: "json over wildcard" },
    ],
    solution: `function negotiate(acceptHeader, available) {
  const accepts = acceptHeader.split(",").map(part => {
    const [type, ...params] = part.trim().split(";");
    const qParam = params.find(p => p.trim().startsWith("q="));
    const q = qParam ? parseFloat(qParam.trim().split("=")[1]) : 1;
    return { type: type.trim(), q };
  }).sort((a, b) => b.q - a.q);
  for (const { type } of accepts) {
    if (type === "*/*") { if (available.length > 0) return available[0]; }
    const match = available.find(a => a === type);
    if (match) return match;
  }
  return null;
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 11-12: WebSocket, SSE, Long Polling
  // ══════════════════════════════════════════════════════

  // ── Level 11 ──
  {
    id: "web-ws-frame-encode",
    title: "WebSocket Frame Encoder",
    difficulty: "11-advanced-high",
    category: "Web Development",
    description:
      "Simulate encoding a WebSocket-like message frame. Given a type ('text', 'binary', 'ping', 'pong', 'close') and a payload string, return an object with `opcode` (1=text, 2=binary, 8=close, 9=ping, 10=pong), `payload`, and `length` (payload length).",
    examples: [
      'encodeFrame("text", "hello") => { opcode: 1, payload: "hello", length: 5 }',
    ],
    constraints: ["Map type to correct opcode", "Length is string length of payload"],
    functionName: "encodeFrame",
    starterCode: `function encodeFrame(type, payload) {\n  // Your code here\n}`,
    testCases: [
      { input: ["text", "hello"], expected: { opcode: 1, payload: "hello", length: 5 }, label: "text frame" },
      { input: ["binary", "data"], expected: { opcode: 2, payload: "data", length: 4 }, label: "binary frame" },
      { input: ["ping", ""], expected: { opcode: 9, payload: "", length: 0 }, label: "ping frame" },
      { input: ["pong", ""], expected: { opcode: 10, payload: "", length: 0 }, label: "pong frame" },
      { input: ["close", "bye"], expected: { opcode: 8, payload: "bye", length: 3 }, label: "close frame" },
    ],
    solution: `function encodeFrame(type, payload) {
  const opcodes = { text: 1, binary: 2, close: 8, ping: 9, pong: 10 };
  return { opcode: opcodes[type], payload, length: payload.length };
}`,
  },
  {
    id: "web-ws-protocol-handshake",
    title: "WebSocket Handshake Validator",
    difficulty: "11-advanced-high",
    category: "Web Development",
    description:
      "Validate a WebSocket upgrade request. Given a headers object, check that: (1) `Upgrade` header is 'websocket' (case-insensitive), (2) `Connection` header contains 'Upgrade' (case-insensitive), (3) `Sec-WebSocket-Key` exists and is non-empty, (4) `Sec-WebSocket-Version` is '13'. Return { valid: true/false, reason: string }.",
    examples: [
      'validateHandshake({ Upgrade: "websocket", Connection: "Upgrade", "Sec-WebSocket-Key": "abc", "Sec-WebSocket-Version": "13" }) => { valid: true, reason: "ok" }',
    ],
    constraints: ["Case-insensitive checks for Upgrade and Connection", "All four checks required"],
    functionName: "validateHandshake",
    starterCode: `function validateHandshake(headers) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ Upgrade: "websocket", Connection: "Upgrade", "Sec-WebSocket-Key": "abc", "Sec-WebSocket-Version": "13" }], expected: { valid: true, reason: "ok" }, label: "valid handshake" },
      { input: [{ Upgrade: "http", Connection: "Upgrade", "Sec-WebSocket-Key": "abc", "Sec-WebSocket-Version": "13" }], expected: { valid: false, reason: "invalid upgrade header" }, label: "wrong upgrade" },
      { input: [{ Upgrade: "websocket", Connection: "keep-alive", "Sec-WebSocket-Key": "abc", "Sec-WebSocket-Version": "13" }], expected: { valid: false, reason: "invalid connection header" }, label: "wrong connection" },
      { input: [{ Upgrade: "websocket", Connection: "Upgrade", "Sec-WebSocket-Key": "", "Sec-WebSocket-Version": "13" }], expected: { valid: false, reason: "missing websocket key" }, label: "empty key" },
      { input: [{ Upgrade: "websocket", Connection: "Upgrade", "Sec-WebSocket-Key": "abc", "Sec-WebSocket-Version": "8" }], expected: { valid: false, reason: "unsupported version" }, label: "wrong version" },
    ],
    solution: `function validateHandshake(headers) {
  if (!headers.Upgrade || headers.Upgrade.toLowerCase() !== "websocket") return { valid: false, reason: "invalid upgrade header" };
  if (!headers.Connection || !headers.Connection.toLowerCase().includes("upgrade")) return { valid: false, reason: "invalid connection header" };
  if (!headers["Sec-WebSocket-Key"]) return { valid: false, reason: "missing websocket key" };
  if (headers["Sec-WebSocket-Version"] !== "13") return { valid: false, reason: "unsupported version" };
  return { valid: true, reason: "ok" };
}`,
  },
  {
    id: "web-sse-format",
    title: "Format SSE Message",
    difficulty: "11-advanced-high",
    category: "Web Development",
    description:
      "Format a Server-Sent Events message. Given an object with optional fields `event`, `data`, `id`, and `retry` (number), return the formatted SSE string. Each field is on its own line as 'field: value'. Data can be multiline (split by newlines, each prefixed with 'data: '). End with a blank line.",
    examples: [
      'formatSSE({ event: "update", data: "hello", id: "1" }) => "event: update\\ndata: hello\\nid: 1\\n\\n"',
    ],
    constraints: ["Multiline data gets multiple 'data:' lines", "End with \\n\\n"],
    functionName: "formatSSE",
    starterCode: `function formatSSE({ event, data, id, retry }) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ event: "update", data: "hello", id: "1" }], expected: "event: update\ndata: hello\nid: 1\n\n", label: "basic SSE" },
      { input: [{ data: "line1\nline2" }], expected: "data: line1\ndata: line2\n\n", label: "multiline data" },
      { input: [{ data: "test", retry: 5000 }], expected: "data: test\nretry: 5000\n\n", label: "with retry" },
      { input: [{ data: "simple" }], expected: "data: simple\n\n", label: "data only" },
    ],
    solution: `function formatSSE({ event, data, id, retry }) {
  let msg = "";
  if (event) msg += "event: " + event + "\\n";
  if (data !== undefined) {
    data.split("\\n").forEach(line => { msg += "data: " + line + "\\n"; });
  }
  if (id !== undefined) msg += "id: " + id + "\\n";
  if (retry !== undefined) msg += "retry: " + retry + "\\n";
  msg += "\\n";
  return msg;
}`,
  },
  // ── Level 12 ──
  {
    id: "web-sse-parse",
    title: "Parse SSE Stream",
    difficulty: "12-expert-low",
    category: "Web Development",
    description:
      "Parse a raw SSE stream string into an array of message objects. Messages are separated by blank lines. Each message has fields (event, data, id). Multiple 'data:' lines are joined with newlines.",
    examples: [
      'parseSSE("data: hello\\n\\ndata: world\\n\\n") => [{ data: "hello" }, { data: "world" }]',
    ],
    constraints: ["Join multiple data lines with \\n", "Ignore comment lines (starting with ':')"],
    functionName: "parseSSE",
    starterCode: `function parseSSE(stream) {\n  // Your code here\n}`,
    testCases: [
      { input: ["data: hello\n\ndata: world\n\n"], expected: [{ data: "hello" }, { data: "world" }], label: "two messages" },
      { input: ["event: update\ndata: test\n\n"], expected: [{ event: "update", data: "test" }], label: "event + data" },
      { input: ["data: line1\ndata: line2\n\n"], expected: [{ data: "line1\nline2" }], label: "multiline data" },
      { input: [": comment\ndata: visible\n\n"], expected: [{ data: "visible" }], label: "ignore comments" },
    ],
    solution: `function parseSSE(stream) {
  const messages = [];
  const blocks = stream.split("\\n\\n").filter(b => b.trim());
  for (const block of blocks) {
    const msg = {};
    const dataLines = [];
    block.split("\\n").forEach(line => {
      if (line.startsWith(":")) return;
      const idx = line.indexOf(": ");
      if (idx === -1) return;
      const field = line.slice(0, idx);
      const value = line.slice(idx + 2);
      if (field === "data") dataLines.push(value);
      else msg[field] = value;
    });
    if (dataLines.length) msg.data = dataLines.join("\\n");
    if (Object.keys(msg).length) messages.push(msg);
  }
  return messages;
}`,
  },
  {
    id: "web-long-poll-sim",
    title: "Long Polling State Machine",
    difficulty: "12-expert-low",
    category: "Web Development",
    description:
      "Simulate a long-polling state machine. Given a sequence of events (each: { type: 'request' | 'data' | 'timeout', payload? }), track state transitions and return the final state. States: 'idle' -> on 'request' -> 'waiting' -> on 'data' -> 'idle' (returns data), on 'timeout' -> 'idle' (returns null). Return an array of responses (one per completed cycle).",
    examples: [
      'longPoll([{type:"request"},{type:"data",payload:"hi"}]) => ["hi"]',
    ],
    constraints: ["Only 'request' transitions from 'idle'", "Return array of responses"],
    functionName: "longPoll",
    starterCode: `function longPoll(events) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ type: "request" }, { type: "data", payload: "hi" }]], expected: ["hi"], label: "data arrives" },
      { input: [[{ type: "request" }, { type: "timeout" }]], expected: [null], label: "timeout" },
      { input: [[{ type: "request" }, { type: "data", payload: "a" }, { type: "request" }, { type: "data", payload: "b" }]], expected: ["a", "b"], label: "two cycles" },
      { input: [[{ type: "data", payload: "ignored" }]], expected: [], label: "data without request" },
    ],
    solution: `function longPoll(events) {
  let state = "idle";
  const responses = [];
  for (const event of events) {
    if (state === "idle" && event.type === "request") {
      state = "waiting";
    } else if (state === "waiting" && event.type === "data") {
      responses.push(event.payload);
      state = "idle";
    } else if (state === "waiting" && event.type === "timeout") {
      responses.push(null);
      state = "idle";
    }
  }
  return responses;
}`,
  },
  {
    id: "web-ws-message-broker",
    title: "WebSocket Message Broker",
    difficulty: "12-expert-low",
    category: "Web Development",
    description:
      "Implement a pub/sub message broker for WebSocket-like channels. `createBroker()` returns an object with: `subscribe(channel, clientId)`, `unsubscribe(channel, clientId)`, `publish(channel, message)` which returns an array of clientIds that received the message, and `getSubscribers(channel)` which returns sorted array of clientIds.",
    examples: [
      'const b = createBroker(); b.subscribe("chat", "c1"); b.publish("chat", "hi") => ["c1"]',
    ],
    constraints: ["No duplicate subscriptions", "publish returns recipients", "getSubscribers returns sorted array"],
    functionName: "createBroker",
    starterCode: `function createBroker() {\n  // Your code here\n}`,
    testCases: [
      { input: [["subscribe", "chat", "c1"], ["publish", "chat", "hi"]], expected: ["c1"], label: "one subscriber" },
      { input: [["subscribe", "chat", "c1"], ["subscribe", "chat", "c2"], ["publish", "chat", "msg"]], expected: ["c1", "c2"], label: "two subscribers" },
      { input: [["subscribe", "chat", "c1"], ["unsubscribe", "chat", "c1"], ["publish", "chat", "msg"]], expected: [], label: "unsubscribed" },
      { input: [["subscribe", "chat", "c1"], ["subscribe", "chat", "c1"], ["getSubscribers", "chat"]], expected: ["c1"], label: "no duplicates" },
    ],
    solution: `function createBroker() {
  const channels = {};
  return {
    subscribe(channel, clientId) {
      if (!channels[channel]) channels[channel] = new Set();
      channels[channel].add(clientId);
    },
    unsubscribe(channel, clientId) {
      if (channels[channel]) channels[channel].delete(clientId);
    },
    publish(channel, message) {
      return channels[channel] ? [...channels[channel]].sort() : [];
    },
    getSubscribers(channel) {
      return channels[channel] ? [...channels[channel]].sort() : [];
    }
  };
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 13-14: Template Engine, Virtual DOM Diff
  // ══════════════════════════════════════════════════════

  // ── Level 13 ──
  {
    id: "web-template-basic",
    title: "Basic Template Engine",
    difficulty: "13-expert",
    category: "Web Development",
    description:
      "Implement a simple Mustache-like template engine. Given a template string with {{key}} placeholders and a data object, replace all placeholders with corresponding values. Return the result string.",
    examples: [
      'template("Hello {{name}}!", { name: "World" }) => "Hello World!"',
    ],
    constraints: ["Replace all {{key}} with data[key]", "Leave unknown keys as empty string"],
    functionName: "template",
    starterCode: `function template(tmpl, data) {\n  // Your code here\n}`,
    testCases: [
      { input: ["Hello {{name}}!", { name: "World" }], expected: "Hello World!", label: "basic substitution" },
      { input: ["{{a}} and {{b}}", { a: "X", b: "Y" }], expected: "X and Y", label: "multiple keys" },
      { input: ["No vars", {}], expected: "No vars", label: "no placeholders" },
      { input: ["{{missing}}", {}], expected: "", label: "unknown key" },
      { input: ["{{x}}{{x}}", { x: "hi" }], expected: "hihi", label: "repeated key" },
    ],
    solution: `function template(tmpl, data) {
  return tmpl.replace(/\\{\\{(\\w+)\\}\\}/g, (_, key) => data[key] !== undefined ? data[key] : "");
}`,
  },
  {
    id: "web-template-nested",
    title: "Template with Dot Notation",
    difficulty: "13-expert",
    category: "Web Development",
    description:
      "Extend the template engine to support dot notation for nested objects. {{user.name}} should access data.user.name. Return empty string for undefined paths.",
    examples: [
      'templateNested("Hi {{user.name}}", { user: { name: "Alice" } }) => "Hi Alice"',
    ],
    constraints: ["Support nested dot paths", "Return empty string for undefined paths"],
    functionName: "templateNested",
    starterCode: `function templateNested(tmpl, data) {\n  // Your code here\n}`,
    testCases: [
      { input: ["Hi {{user.name}}", { user: { name: "Alice" } }], expected: "Hi Alice", label: "nested access" },
      { input: ["{{a.b.c}}", { a: { b: { c: "deep" } } }], expected: "deep", label: "deep nesting" },
      { input: ["{{a.b}}", { a: {} }], expected: "", label: "undefined path" },
      { input: ["{{x}} {{y.z}}", { x: "A", y: { z: "B" } }], expected: "A B", label: "mixed" },
    ],
    solution: `function templateNested(tmpl, data) {
  return tmpl.replace(/\\{\\{([\\w.]+)\\}\\}/g, (_, path) => {
    const val = path.split(".").reduce((obj, key) => obj && obj[key], data);
    return val !== undefined ? val : "";
  });
}`,
  },
  {
    id: "web-template-conditionals",
    title: "Template with Conditionals",
    difficulty: "13-expert",
    category: "Web Development",
    description:
      "Implement a template engine supporting conditionals: {{#if key}}content{{/if}}. If data[key] is truthy, include the content; otherwise omit it. Also support {{key}} for variable substitution. No nesting of if blocks required.",
    examples: [
      'templateIf("{{#if show}}Hello{{/if}}", { show: true }) => "Hello"',
      'templateIf("{{#if show}}Hello{{/if}}", { show: false }) => ""',
    ],
    constraints: ["Check truthiness of key", "Support both if blocks and variable substitution"],
    functionName: "templateIf",
    starterCode: `function templateIf(tmpl, data) {\n  // Your code here\n}`,
    testCases: [
      { input: ["{{#if show}}Hello{{/if}}", { show: true }], expected: "Hello", label: "truthy" },
      { input: ["{{#if show}}Hello{{/if}}", { show: false }], expected: "", label: "falsy" },
      { input: ["Hi {{name}}{{#if admin}} (admin){{/if}}", { name: "Bob", admin: true }], expected: "Hi Bob (admin)", label: "mixed" },
      { input: ["Hi {{name}}{{#if admin}} (admin){{/if}}", { name: "Bob", admin: false }], expected: "Hi Bob", label: "conditional hidden" },
    ],
    solution: `function templateIf(tmpl, data) {
  let result = tmpl.replace(/\\{\\{#if (\\w+)\\}\\}([\\s\\S]*?)\\{\\{\\/if\\}\\}/g, (_, key, content) => {
    return data[key] ? content : "";
  });
  return result.replace(/\\{\\{(\\w+)\\}\\}/g, (_, key) => data[key] !== undefined ? data[key] : "");
}`,
  },
  // ── Level 14 ──
  {
    id: "web-vdom-create",
    title: "Create Virtual DOM Node",
    difficulty: "14-expert-high",
    category: "Web Development",
    description:
      "Implement a function to create virtual DOM nodes. `h(tag, props, ...children)` returns a vnode object { tag, props, children }. Children can be strings (text nodes) or other vnodes. Flatten nested arrays of children.",
    examples: [
      'h("div", { id: "app" }, "Hello") => { tag: "div", props: { id: "app" }, children: ["Hello"] }',
    ],
    constraints: ["Flatten children arrays", "props can be null (treat as {})"],
    functionName: "h",
    starterCode: `function h(tag, props, ...children) {\n  // Your code here\n}`,
    testCases: [
      { input: ["div", { id: "app" }, "Hello"], expected: { tag: "div", props: { id: "app" }, children: ["Hello"] }, label: "text child" },
      { input: ["div", null], expected: { tag: "div", props: {}, children: [] }, label: "null props no children" },
      { input: ["ul", {}, { tag: "li", props: {}, children: ["A"] }, { tag: "li", props: {}, children: ["B"] }], expected: { tag: "ul", props: {}, children: [{ tag: "li", props: {}, children: ["A"] }, { tag: "li", props: {}, children: ["B"] }] }, label: "vnode children" },
    ],
    solution: `function h(tag, props, ...children) {
  return { tag, props: props || {}, children: children.flat() };
}`,
  },
  {
    id: "web-vdom-diff",
    title: "Virtual DOM Diff",
    difficulty: "14-expert-high",
    category: "Web Development",
    description:
      "Compute a simple diff between two virtual DOM trees. Given old and new vnodes, return an array of patch operations. Operations: { type: 'REPLACE', node } if tags differ, { type: 'PROPS', props } if props changed (include only changed/added props), { type: 'TEXT', text } if text nodes differ, { type: 'NONE' } if identical. Only handle single-level diff (no recursive children diffing).",
    examples: [
      'diff({ tag: "div", props: {} }, { tag: "span", props: {} }) => { type: "REPLACE", node: { tag: "span", props: {} } }',
    ],
    constraints: ["Compare tags, then props", "Return NONE if identical"],
    functionName: "diff",
    starterCode: `function diff(oldNode, newNode) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ tag: "div", props: {} }, { tag: "span", props: {} }], expected: { type: "REPLACE", node: { tag: "span", props: {} } }, label: "different tags" },
      { input: ["hello", "world"], expected: { type: "TEXT", text: "world" }, label: "different text" },
      { input: ["same", "same"], expected: { type: "NONE" }, label: "same text" },
      { input: [{ tag: "div", props: { a: 1 } }, { tag: "div", props: { a: 2 } }], expected: { type: "PROPS", props: { a: 2 } }, label: "changed prop" },
      { input: [{ tag: "div", props: { a: 1 } }, { tag: "div", props: { a: 1 } }], expected: { type: "NONE" }, label: "identical nodes" },
    ],
    solution: `function diff(oldNode, newNode) {
  if (typeof oldNode === "string" && typeof newNode === "string") {
    return oldNode === newNode ? { type: "NONE" } : { type: "TEXT", text: newNode };
  }
  if (typeof oldNode === "string" || typeof newNode === "string") {
    return { type: "REPLACE", node: newNode };
  }
  if (oldNode.tag !== newNode.tag) return { type: "REPLACE", node: newNode };
  const changedProps = {};
  let hasChanges = false;
  for (const key of new Set([...Object.keys(oldNode.props), ...Object.keys(newNode.props)])) {
    if (oldNode.props[key] !== newNode.props[key]) {
      changedProps[key] = newNode.props[key];
      hasChanges = true;
    }
  }
  return hasChanges ? { type: "PROPS", props: changedProps } : { type: "NONE" };
}`,
  },
  {
    id: "web-template-each",
    title: "Template with Each Loop",
    difficulty: "14-expert-high",
    category: "Web Development",
    description:
      "Implement a template engine with {{#each items}}...{{/each}} loops. Inside the loop, {{this}} refers to the current item. Also support {{key}} substitution outside loops.",
    examples: [
      'templateEach("{{#each items}}{{this}} {{/each}}", { items: ["a","b"] }) => "a b "',
    ],
    constraints: ["{{this}} is current item", "Support regular substitution outside loops"],
    functionName: "templateEach",
    starterCode: `function templateEach(tmpl, data) {\n  // Your code here\n}`,
    testCases: [
      { input: ["{{#each items}}{{this}} {{/each}}", { items: ["a", "b"] }], expected: "a b ", label: "basic each" },
      { input: ["Title: {{title}} {{#each tags}}[{{this}}]{{/each}}", { title: "Post", tags: ["js", "web"] }], expected: "Title: Post [js][web]", label: "mixed" },
      { input: ["{{#each items}}{{this}}{{/each}}", { items: [] }], expected: "", label: "empty array" },
    ],
    solution: `function templateEach(tmpl, data) {
  let result = tmpl.replace(/\\{\\{#each (\\w+)\\}\\}([\\s\\S]*?)\\{\\{\\/each\\}\\}/g, (_, key, body) => {
    const arr = data[key] || [];
    return arr.map(item => body.replace(/\\{\\{this\\}\\}/g, item)).join("");
  });
  return result.replace(/\\{\\{(\\w+)\\}\\}/g, (_, key) => data[key] !== undefined ? data[key] : "");
}`,
  },
  {
    id: "web-reconcile-children",
    title: "Reconcile Children Lists",
    difficulty: "14-expert-high",
    category: "Web Development",
    description:
      "Given two arrays of keyed child objects (each with a `key` property), compute the minimal operations to transform the old list into the new list. Return an array of operations: { type: 'INSERT', key, index }, { type: 'REMOVE', key }, { type: 'MOVE', key, fromIndex, toIndex }. Keys are unique within each list.",
    examples: [
      'reconcile([{key:"a"},{key:"b"}], [{key:"b"},{key:"a"}]) => [{type:"MOVE",key:"b",fromIndex:1,toIndex:0}]',
    ],
    constraints: ["Keys are unique", "Minimize operations"],
    functionName: "reconcile",
    starterCode: `function reconcile(oldList, newList) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ key: "a" }, { key: "b" }], [{ key: "a" }, { key: "b" }]], expected: [], label: "no changes" },
      { input: [[{ key: "a" }], [{ key: "a" }, { key: "b" }]], expected: [{ type: "INSERT", key: "b", index: 1 }], label: "insert" },
      { input: [[{ key: "a" }, { key: "b" }], [{ key: "a" }]], expected: [{ type: "REMOVE", key: "b" }], label: "remove" },
      { input: [[{ key: "a" }, { key: "b" }], [{ key: "b" }, { key: "a" }]], expected: [{ type: "MOVE", key: "b", fromIndex: 1, toIndex: 0 }], label: "swap" },
    ],
    solution: `function reconcile(oldList, newList) {
  const ops = [];
  const oldKeys = new Set(oldList.map(n => n.key));
  const newKeys = new Set(newList.map(n => n.key));
  for (const item of oldList) {
    if (!newKeys.has(item.key)) ops.push({ type: "REMOVE", key: item.key });
  }
  for (let i = 0; i < newList.length; i++) {
    if (!oldKeys.has(newList[i].key)) ops.push({ type: "INSERT", key: newList[i].key, index: i });
  }
  const remaining = oldList.filter(n => newKeys.has(n.key));
  for (let i = 0; i < newList.length; i++) {
    const oldIdx = remaining.findIndex(n => n.key === newList[i].key);
    if (oldIdx !== -1 && oldIdx !== i) {
      ops.push({ type: "MOVE", key: newList[i].key, fromIndex: oldList.findIndex(n => n.key === newList[i].key), toIndex: i });
      const [item] = remaining.splice(oldIdx, 1);
      remaining.splice(i, 0, item);
    }
  }
  return ops;
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 15-16: State Management, Reactive Systems
  // ══════════════════════════════════════════════════════

  // ── Level 15 ──
  {
    id: "web-redux-reducer",
    title: "Redux-like Reducer",
    difficulty: "15-master-low",
    category: "Web Development",
    description:
      "Implement a Redux-like store. `createStore(reducer, initialState)` returns an object with `getState()`, `dispatch(action)`. The reducer is a function string `(state, action) => newState`. Dispatch should call the reducer and update state. Return the store object.",
    examples: [
      'const store = createStore("(s, a) => a.type === \"INC\" ? s + 1 : s", 0); store.dispatch({type:"INC"}); store.getState() => 1',
    ],
    constraints: ["Reducer is a pure function", "dispatch updates state"],
    functionName: "createStore",
    starterCode: `function createStore(reducer, initialState) {\n  // Your code here\n}`,
    testCases: [
      { input: ["(s, a) => a.type === 'INC' ? s + 1 : s", 0, ["dispatch", { type: "INC" }], ["getState"]], expected: 1, label: "increment" },
      { input: ["(s, a) => a.type === 'SET' ? a.value : s", 0, ["dispatch", { type: "SET", value: 42 }], ["getState"]], expected: 42, label: "set value" },
      { input: ["(s, a) => s", 5, ["getState"]], expected: 5, label: "initial state" },
      { input: ["(s, a) => a.type === 'INC' ? s + 1 : s", 0, ["dispatch", { type: "INC" }], ["dispatch", { type: "INC" }], ["getState"]], expected: 2, label: "double increment" },
    ],
    solution: `function createStore(reducer, initialState) {
  let state = initialState;
  const fn = eval(reducer);
  return {
    getState() { return state; },
    dispatch(action) { state = fn(state, action); }
  };
}`,
  },
  {
    id: "web-pubsub",
    title: "Pub/Sub System",
    difficulty: "15-master-low",
    category: "Web Development",
    description:
      "Create a pub/sub system. `createPubSub()` returns { subscribe(topic, callback), publish(topic, data), unsubscribe(topic, callback) }. `subscribe` returns an unsubscribe function. `publish` calls all subscribers and returns the number of subscribers notified. Callbacks are function strings for testing.",
    examples: [
      'const ps = createPubSub(); ps.subscribe("evt", "(d) => d"); ps.publish("evt", 42) => 1',
    ],
    constraints: ["Return count from publish", "subscribe returns unsubscribe function"],
    functionName: "createPubSub",
    starterCode: `function createPubSub() {\n  // Your code here\n}`,
    testCases: [
      { input: [["subscribe", "evt", "(d) => d"], ["publish", "evt", 42]], expected: 1, label: "one subscriber" },
      { input: [["publish", "evt", 42]], expected: 0, label: "no subscribers" },
      { input: [["subscribe", "a", "(d) => d"], ["subscribe", "a", "(d) => d"], ["publish", "a", 1]], expected: 2, label: "two subscribers" },
    ],
    solution: `function createPubSub() {
  const subs = {};
  return {
    subscribe(topic, callback) {
      if (!subs[topic]) subs[topic] = [];
      subs[topic].push(callback);
      return () => { subs[topic] = subs[topic].filter(cb => cb !== callback); };
    },
    publish(topic, data) {
      const listeners = subs[topic] || [];
      listeners.forEach(cb => { const fn = typeof cb === 'string' ? eval(cb) : cb; fn(data); });
      return listeners.length;
    },
    unsubscribe(topic, callback) {
      if (subs[topic]) subs[topic] = subs[topic].filter(cb => cb !== callback);
    }
  };
}`,
  },
  {
    id: "web-action-creators",
    title: "Action Creator Factory",
    difficulty: "15-master-low",
    category: "Web Development",
    description:
      "Given an object mapping action type names to arrays of payload field names, generate action creator functions. Each action creator returns an object with `type` and the specified payload fields. Return an object mapping type names to their creator functions. For testing, call the creator with an object of field values.",
    examples: [
      'const creators = makeActionCreators({ ADD_TODO: ["text"], TOGGLE: ["id"] }); creators.ADD_TODO({ text: "hi" }) => { type: "ADD_TODO", text: "hi" }',
    ],
    constraints: ["Each creator returns { type, ...payload }", "Only include specified fields"],
    functionName: "makeActionCreators",
    starterCode: `function makeActionCreators(config) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ ADD: ["text"] }, "ADD", { text: "hello" }], expected: { type: "ADD", text: "hello" }, label: "single field" },
      { input: [{ SET: ["key", "value"] }, "SET", { key: "a", value: 1 }], expected: { type: "SET", key: "a", value: 1 }, label: "two fields" },
      { input: [{ RESET: [] }, "RESET", {}], expected: { type: "RESET" }, label: "no fields" },
    ],
    solution: `function makeActionCreators(config) {
  const creators = {};
  for (const [type, fields] of Object.entries(config)) {
    creators[type] = (payload) => {
      const action = { type };
      fields.forEach(f => { action[f] = payload[f]; });
      return action;
    };
  }
  return creators;
}`,
  },

  // ── Level 16 ──
  {
    id: "web-signal",
    title: "Reactive Signal",
    difficulty: "16-master",
    category: "Web Development",
    description:
      "Implement a reactive signal system. `createSignal(initialValue)` returns [getter, setter]. The getter returns the current value. The setter updates the value. Additionally, implement `createEffect(fn)` that auto-tracks signal reads and re-runs when dependencies change. For testing: return the signal value after operations.",
    examples: [
      'const [get, set] = createSignal(0); set(5); get() => 5',
    ],
    constraints: ["getter returns current value", "setter updates value"],
    functionName: "createSignal",
    starterCode: `function createSignal(initialValue) {\n  // Your code here\n}`,
    testCases: [
      { input: [0, ["get"]], expected: 0, label: "initial value" },
      { input: [0, ["set", 5], ["get"]], expected: 5, label: "set and get" },
      { input: ["hello", ["set", "world"], ["get"]], expected: "world", label: "string signal" },
      { input: [10, ["set", 20], ["set", 30], ["get"]], expected: 30, label: "multiple sets" },
    ],
    solution: `function createSignal(initialValue) {
  let value = initialValue;
  return [() => value, (newVal) => { value = newVal; }];
}`,
  },
  {
    id: "web-computed",
    title: "Computed Value",
    difficulty: "16-master",
    category: "Web Development",
    description:
      "Implement a computed value that derives from other values. `createComputed(dependencies, computeFn)` takes an array of getter functions and a compute function. It returns a getter that calls the compute function with current dependency values. The compute function string receives all dependency values as arguments.",
    examples: [
      'const a = () => 2; const b = () => 3; const sum = createComputed([a, b], "(a, b) => a + b"); sum() => 5',
    ],
    constraints: ["Recompute each time getter is called", "Pass dependency values to compute function"],
    functionName: "createComputed",
    starterCode: `function createComputed(deps, computeFn) {\n  // Your code here\n}`,
    testCases: [
      { input: [["() => 2", "() => 3"], "(a, b) => a + b"], expected: 5, label: "sum" },
      { input: [["() => 'hello'"], "(s) => s.toUpperCase()"], expected: "HELLO", label: "uppercase" },
      { input: [["() => 10"], "(x) => x * 2"], expected: 20, label: "double" },
    ],
    solution: `function createComputed(deps, computeFn) {
  const fn = eval(computeFn);
  const depFns = deps.map(d => typeof d === 'string' ? eval(d) : d);
  return () => fn(...depFns.map(d => d()));
}`,
  },
  {
    id: "web-state-machine",
    title: "Finite State Machine",
    difficulty: "16-master",
    category: "Web Development",
    description:
      "Implement a finite state machine. Given a config object with `initial` (starting state) and `states` (object mapping state names to objects with `on` property mapping event names to next state), create a machine that processes events. Return an object with `getState()` and `send(event)` (returns new state, or current state if transition not defined).",
    examples: [
      'const m = createFSM({ initial: "idle", states: { idle: { on: { START: "running" } }, running: { on: { STOP: "idle" } } } }); m.send("START") => "running"',
    ],
    constraints: ["Invalid transitions stay in current state", "send returns the new state"],
    functionName: "createFSM",
    starterCode: `function createFSM(config) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ initial: "idle", states: { idle: { on: { START: "running" } }, running: { on: { STOP: "idle" } } } }, ["send", "START"]], expected: "running", label: "valid transition" },
      { input: [{ initial: "idle", states: { idle: { on: { START: "running" } }, running: { on: { STOP: "idle" } } } }, ["send", "STOP"]], expected: "idle", label: "invalid transition stays" },
      { input: [{ initial: "a", states: { a: { on: { GO: "b" } }, b: { on: { GO: "c" } }, c: { on: {} } } }, ["send", "GO"], ["send", "GO"], ["getState"]], expected: "c", label: "chain transitions" },
    ],
    solution: `function createFSM(config) {
  let current = config.initial;
  return {
    getState() { return current; },
    send(event) {
      const stateConfig = config.states[current];
      if (stateConfig && stateConfig.on && stateConfig.on[event]) {
        current = stateConfig.on[event];
      }
      return current;
    }
  };
}`,
  },
  {
    id: "web-observable",
    title: "Simple Observable",
    difficulty: "16-master",
    category: "Web Development",
    description:
      "Implement a simple observable. `createObservable(subscribeFn)` takes a function that receives an observer object with `next(value)` and `complete()` methods. Return an object with `subscribe(onNext, onComplete)` that calls the subscribeFn. For testing, collect emitted values and return them.",
    examples: [
      'createObservable(obs => { obs.next(1); obs.next(2); obs.complete(); }) subscribes and collects [1, 2]',
    ],
    constraints: ["No emissions after complete", "subscribe triggers the subscribeFn"],
    functionName: "createObservable",
    starterCode: `function createObservable(subscribeFn) {\n  // Your code here\n}`,
    testCases: [
      { input: ["(obs) => { obs.next(1); obs.next(2); obs.complete(); }"], expected: { values: [1, 2], completed: true }, label: "basic observable" },
      { input: ["(obs) => { obs.next('a'); obs.next('b'); }"], expected: { values: ["a", "b"], completed: false }, label: "no complete" },
      { input: ["(obs) => { obs.complete(); obs.next(1); }"], expected: { values: [], completed: true }, label: "complete then next" },
    ],
    solution: `function createObservable(subscribeFn) {
  return {
    subscribe(onNext, onComplete) {
      let completed = false;
      const observer = {
        next(val) { if (!completed) onNext(val); },
        complete() { if (!completed) { completed = true; if (onComplete) onComplete(); } }
      };
      const fn = typeof subscribeFn === 'string' ? eval(subscribeFn) : subscribeFn;
      fn(observer);
    }
  };
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 17-18: Service Workers, Cache Strategies
  // ══════════════════════════════════════════════════════

  // ── Level 17 ──
  {
    id: "web-sw-lifecycle",
    title: "Service Worker Lifecycle",
    difficulty: "17-master-high",
    category: "Web Development",
    description:
      "Simulate service worker lifecycle states. Given a sequence of events ('install', 'activate', 'fetch', 'update', 'error'), track the state transitions: 'parsed' -> 'installing' (on install) -> 'installed' -> 'activating' (on activate) -> 'activated'. 'fetch' only works in 'activated' state. 'error' goes to 'redundant'. Return the final state and a log of processed events.",
    examples: [
      'swLifecycle(["install", "activate"]) => { state: "activated", log: ["install:ok", "activate:ok"] }',
    ],
    constraints: ["Follow lifecycle order", "fetch only in activated state"],
    functionName: "swLifecycle",
    starterCode: `function swLifecycle(events) {\n  // Your code here\n}`,
    testCases: [
      { input: [["install", "activate"]], expected: { state: "activated", log: ["install:ok", "activate:ok"] }, label: "normal lifecycle" },
      { input: [["install", "activate", "fetch"]], expected: { state: "activated", log: ["install:ok", "activate:ok", "fetch:ok"] }, label: "fetch after activate" },
      { input: [["fetch"]], expected: { state: "parsed", log: ["fetch:blocked"] }, label: "fetch before activate" },
      { input: [["install", "error"]], expected: { state: "redundant", log: ["install:ok", "error:redundant"] }, label: "error" },
      { input: [["install", "activate", "error"]], expected: { state: "redundant", log: ["install:ok", "activate:ok", "error:redundant"] }, label: "error after active" },
    ],
    solution: `function swLifecycle(events) {
  let state = "parsed";
  const log = [];
  for (const event of events) {
    if (state === "redundant") { log.push(event + ":blocked"); continue; }
    if (event === "error") { state = "redundant"; log.push("error:redundant"); continue; }
    if (event === "install" && state === "parsed") { state = "installed"; log.push("install:ok"); }
    else if (event === "activate" && state === "installed") { state = "activated"; log.push("activate:ok"); }
    else if (event === "fetch" && state === "activated") { log.push("fetch:ok"); }
    else { log.push(event + ":blocked"); }
  }
  return { state, log };
}`,
  },
  {
    id: "web-cache-first",
    title: "Cache-First Strategy",
    difficulty: "17-master-high",
    category: "Web Development",
    description:
      "Implement a cache-first strategy. Given a cache object (key-value map), a request URL, and a network response value, return the cached value if it exists, otherwise return the network response and add it to the cache. Return { source, value, cache } where source is 'cache' or 'network'.",
    examples: [
      'cacheFirst({ "/a": "cached" }, "/a", "network") => { source: "cache", value: "cached", cache: { "/a": "cached" } }',
    ],
    constraints: ["Check cache first", "Update cache on network fetch"],
    functionName: "cacheFirst",
    starterCode: `function cacheFirst(cache, url, networkResponse) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ "/a": "cached" }, "/a", "network"], expected: { source: "cache", value: "cached", cache: { "/a": "cached" } }, label: "cache hit" },
      { input: [{}, "/b", "fresh"], expected: { source: "network", value: "fresh", cache: { "/b": "fresh" } }, label: "cache miss" },
      { input: [{ "/x": "old" }, "/y", "new"], expected: { source: "network", value: "new", cache: { "/x": "old", "/y": "new" } }, label: "different url" },
    ],
    solution: `function cacheFirst(cache, url, networkResponse) {
  if (cache[url] !== undefined) return { source: "cache", value: cache[url], cache: { ...cache } };
  const newCache = { ...cache, [url]: networkResponse };
  return { source: "network", value: networkResponse, cache: newCache };
}`,
  },
  {
    id: "web-network-first",
    title: "Network-First Strategy",
    difficulty: "17-master-high",
    category: "Web Development",
    description:
      "Implement a network-first cache strategy. Given a cache object, a URL, a network response (or null if network failed), return the network response if available (and update cache), otherwise fall back to cache. Return { source, value, cache }. If both fail, value is null.",
    examples: [
      'networkFirst({ "/a": "old" }, "/a", "new") => { source: "network", value: "new", cache: { "/a": "new" } }',
    ],
    constraints: ["Try network first", "Fall back to cache", "Update cache on network success"],
    functionName: "networkFirst",
    starterCode: `function networkFirst(cache, url, networkResponse) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ "/a": "old" }, "/a", "new"], expected: { source: "network", value: "new", cache: { "/a": "new" } }, label: "network success" },
      { input: [{ "/a": "cached" }, "/a", null], expected: { source: "cache", value: "cached", cache: { "/a": "cached" } }, label: "network fail, cache hit" },
      { input: [{}, "/a", null], expected: { source: "none", value: null, cache: {} }, label: "both fail" },
    ],
    solution: `function networkFirst(cache, url, networkResponse) {
  if (networkResponse !== null) {
    return { source: "network", value: networkResponse, cache: { ...cache, [url]: networkResponse } };
  }
  if (cache[url] !== undefined) return { source: "cache", value: cache[url], cache: { ...cache } };
  return { source: "none", value: null, cache: { ...cache } };
}`,
  },

  // ── Level 18 ──
  {
    id: "web-stale-while-revalidate",
    title: "Stale-While-Revalidate",
    difficulty: "18-grandmaster",
    category: "Web Development",
    description:
      "Implement stale-while-revalidate strategy. Given a cache with timestamps ({ url: { value, timestamp } }), current time, max age (ms), a URL, and a network response, return the cached value immediately (if exists), but also indicate if revalidation is needed (cache age > maxAge). Return { value, stale, revalidate, updatedCache }.",
    examples: [
      'swr({"/a": {value:"old",timestamp:0}}, 5000, 3000, "/a", "new") => {value:"old", stale:true, revalidate:true, updatedCache:{"/a":{value:"new",timestamp:5000}}}',
    ],
    constraints: ["Return cached value even if stale", "Revalidate updates cache with new timestamp"],
    functionName: "swr",
    starterCode: `function swr(cache, now, maxAge, url, networkResponse) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ "/a": { value: "old", timestamp: 0 } }, 5000, 3000, "/a", "new"], expected: { value: "old", stale: true, revalidate: true, updatedCache: { "/a": { value: "new", timestamp: 5000 } } }, label: "stale entry" },
      { input: [{ "/a": { value: "fresh", timestamp: 4000 } }, 5000, 3000, "/a", "new"], expected: { value: "fresh", stale: false, revalidate: false, updatedCache: { "/a": { value: "fresh", timestamp: 4000 } } }, label: "fresh entry" },
      { input: [{}, 1000, 3000, "/b", "data"], expected: { value: "data", stale: false, revalidate: false, updatedCache: { "/b": { value: "data", timestamp: 1000 } } }, label: "cache miss" },
    ],
    solution: `function swr(cache, now, maxAge, url, networkResponse) {
  const entry = cache[url];
  if (!entry) {
    return { value: networkResponse, stale: false, revalidate: false, updatedCache: { ...cache, [url]: { value: networkResponse, timestamp: now } } };
  }
  const stale = (now - entry.timestamp) > maxAge;
  if (stale) {
    return { value: entry.value, stale: true, revalidate: true, updatedCache: { ...cache, [url]: { value: networkResponse, timestamp: now } } };
  }
  return { value: entry.value, stale: false, revalidate: false, updatedCache: { ...cache } };
}`,
  },
  {
    id: "web-offline-queue",
    title: "Offline Request Queue",
    difficulty: "18-grandmaster",
    category: "Web Development",
    description:
      "Implement an offline request queue. `createOfflineQueue()` returns { enqueue(request), flush(isOnline), getQueue() }. When offline, requests are queued. When `flush(true)` is called, return all queued requests and clear the queue. When `flush(false)` is called, keep the queue. Each request is an object { method, url, body }.",
    examples: [
      'const q = createOfflineQueue(); q.enqueue({method:"POST",url:"/api",body:"data"}); q.flush(true) => [{method:"POST",url:"/api",body:"data"}]',
    ],
    constraints: ["flush(true) returns and clears queue", "flush(false) returns empty array"],
    functionName: "createOfflineQueue",
    starterCode: `function createOfflineQueue() {\n  // Your code here\n}`,
    testCases: [
      { input: [["enqueue", { method: "POST", url: "/api", body: "data" }], ["flush", true]], expected: [{ method: "POST", url: "/api", body: "data" }], label: "flush online" },
      { input: [["enqueue", { method: "POST", url: "/a", body: "1" }], ["flush", false]], expected: [], label: "flush offline" },
      { input: [["enqueue", { method: "POST", url: "/a", body: "1" }], ["flush", false], ["getQueue"]], expected: [{ method: "POST", url: "/a", body: "1" }], label: "queue preserved" },
      { input: [["flush", true]], expected: [], label: "flush empty queue" },
    ],
    solution: `function createOfflineQueue() {
  let queue = [];
  return {
    enqueue(request) { queue.push(request); },
    flush(isOnline) {
      if (!isOnline) return [];
      const items = [...queue];
      queue = [];
      return items;
    },
    getQueue() { return [...queue]; }
  };
}`,
  },
  {
    id: "web-cache-busting",
    title: "Cache Busting URL",
    difficulty: "18-grandmaster",
    category: "Web Development",
    description:
      "Implement cache busting for static assets. Given a URL and a hash string, append the hash as a query parameter `v`. If the URL already has query parameters, append with `&`. If it already has a `v` parameter, replace it.",
    examples: [
      'cacheBust("/style.css", "abc123") => "/style.css?v=abc123"',
      'cacheBust("/app.js?v=old", "new") => "/app.js?v=new"',
    ],
    constraints: ["Handle existing query params", "Replace existing v param"],
    functionName: "cacheBust",
    starterCode: `function cacheBust(url, hash) {\n  // Your code here\n}`,
    testCases: [
      { input: ["/style.css", "abc123"], expected: "/style.css?v=abc123", label: "no existing params" },
      { input: ["/app.js?theme=dark", "xyz"], expected: "/app.js?theme=dark&v=xyz", label: "existing params" },
      { input: ["/app.js?v=old", "new"], expected: "/app.js?v=new", label: "replace existing v" },
      { input: ["/app.js?a=1&v=old&b=2", "fresh"], expected: "/app.js?a=1&v=fresh&b=2", label: "replace v in middle" },
    ],
    solution: `function cacheBust(url, hash) {
  const [path, query] = url.split("?");
  if (!query) return path + "?v=" + hash;
  const params = query.split("&");
  const vIdx = params.findIndex(p => p.startsWith("v="));
  if (vIdx !== -1) {
    params[vIdx] = "v=" + hash;
  } else {
    params.push("v=" + hash);
  }
  return path + "?" + params.join("&");
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 19-20: Security - CSP, CORS, SRI
  // ══════════════════════════════════════════════════════

  // ── Level 19 ──
  {
    id: "web-csp-parse",
    title: "Parse CSP Header",
    difficulty: "19-legendary",
    category: "Web Development",
    description:
      "Parse a Content-Security-Policy header string into an object. Directives are separated by ';'. Each directive has a name and space-separated values. Return an object mapping directive names to arrays of values.",
    examples: [
      `parseCSP("default-src 'self'; script-src 'self' cdn.example.com") => { "default-src": ["'self'"], "script-src": ["'self'", "cdn.example.com"] }`,
    ],
    constraints: ["Trim whitespace", "Directive names are the first token", "Values are remaining tokens"],
    functionName: "parseCSP",
    starterCode: `function parseCSP(header) {\n  // Your code here\n}`,
    testCases: [
      { input: ["default-src 'self'; script-src 'self' cdn.example.com"], expected: { "default-src": ["'self'"], "script-src": ["'self'", "cdn.example.com"] }, label: "two directives" },
      { input: ["default-src 'none'"], expected: { "default-src": ["'none'"] }, label: "single directive" },
      { input: ["script-src 'self'; style-src 'unsafe-inline'; img-src *"], expected: { "script-src": ["'self'"], "style-src": ["'unsafe-inline'"], "img-src": ["*"] }, label: "three directives" },
    ],
    solution: `function parseCSP(header) {
  const result = {};
  header.split(";").forEach(directive => {
    const parts = directive.trim().split(/\\s+/);
    if (parts.length > 0 && parts[0]) {
      result[parts[0]] = parts.slice(1);
    }
  });
  return result;
}`,
  },
  {
    id: "web-cors-validate",
    title: "CORS Request Validator",
    difficulty: "19-legendary",
    category: "Web Development",
    description:
      "Validate a CORS request. Given a request origin, an allowed origins list (array of strings, or ['*']), allowed methods, and allowed headers, check if the request is allowed. Return { allowed: boolean, headers: object } where headers is the response CORS headers to set (Access-Control-Allow-Origin, Access-Control-Allow-Methods, Access-Control-Allow-Headers).",
    examples: [
      'validateCORS("https://app.com", ["https://app.com"], ["GET"], ["Content-Type"]) => { allowed: true, headers: { "Access-Control-Allow-Origin": "https://app.com", ... } }',
    ],
    constraints: ["'*' allows all origins", "Check origin, method, and headers"],
    functionName: "validateCORS",
    starterCode: `function validateCORS(origin, allowedOrigins, allowedMethods, allowedHeaders) {\n  // Your code here\n}`,
    testCases: [
      { input: ["https://app.com", ["https://app.com"], ["GET", "POST"], ["Content-Type"]], expected: { allowed: true, headers: { "Access-Control-Allow-Origin": "https://app.com", "Access-Control-Allow-Methods": "GET, POST", "Access-Control-Allow-Headers": "Content-Type" } }, label: "allowed origin" },
      { input: ["https://evil.com", ["https://app.com"], ["GET"], ["Content-Type"]], expected: { allowed: false, headers: {} }, label: "blocked origin" },
      { input: ["https://any.com", ["*"], ["GET"], []], expected: { allowed: true, headers: { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "GET", "Access-Control-Allow-Headers": "" } }, label: "wildcard" },
    ],
    solution: `function validateCORS(origin, allowedOrigins, allowedMethods, allowedHeaders) {
  const isAllowed = allowedOrigins.includes("*") || allowedOrigins.includes(origin);
  if (!isAllowed) return { allowed: false, headers: {} };
  return {
    allowed: true,
    headers: {
      "Access-Control-Allow-Origin": allowedOrigins.includes("*") ? "*" : origin,
      "Access-Control-Allow-Methods": allowedMethods.join(", "),
      "Access-Control-Allow-Headers": allowedHeaders.join(", ")
    }
  };
}`,
  },
  {
    id: "web-csp-check",
    title: "CSP Violation Checker",
    difficulty: "19-legendary",
    category: "Web Development",
    description:
      "Given a parsed CSP policy (object of directive -> values arrays) and a resource { type: 'script'|'style'|'img'|'font'|'connect', source: string }, check if the resource is allowed. Map resource types to directives: script->script-src, style->style-src, img->img-src, font->font-src, connect->connect-src. Fall back to default-src if specific directive is missing. Return { allowed: boolean, directive: string }.",
    examples: [
      `cspCheck({ "default-src": ["'self'"], "script-src": ["'self'", "cdn.com"] }, { type: "script", source: "cdn.com" }) => { allowed: true, directive: "script-src" }`,
    ],
    constraints: ["Fall back to default-src", "'self' matches 'self' source", "* matches everything"],
    functionName: "cspCheck",
    starterCode: `function cspCheck(policy, resource) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ "default-src": ["'self'"], "script-src": ["'self'", "cdn.com"] }, { type: "script", source: "cdn.com" }], expected: { allowed: true, directive: "script-src" }, label: "allowed by script-src" },
      { input: [{ "default-src": ["'self'"] }, { type: "img", source: "'self'" }], expected: { allowed: true, directive: "default-src" }, label: "fallback to default" },
      { input: [{ "default-src": ["'none'"] }, { type: "script", source: "evil.com" }], expected: { allowed: false, directive: "default-src" }, label: "blocked" },
      { input: [{ "img-src": ["*"] }, { type: "img", source: "any.com" }], expected: { allowed: true, directive: "img-src" }, label: "wildcard allows all" },
    ],
    solution: `function cspCheck(policy, resource) {
  const dirMap = { script: "script-src", style: "style-src", img: "img-src", font: "font-src", connect: "connect-src" };
  const directive = dirMap[resource.type];
  const values = policy[directive] || policy["default-src"] || [];
  const usedDirective = policy[directive] ? directive : "default-src";
  const allowed = values.includes("*") || values.includes(resource.source);
  return { allowed, directive: usedDirective };
}`,
  },

  // ── Level 20 ──
  {
    id: "web-sri-check",
    title: "Subresource Integrity Check",
    difficulty: "20-impossible",
    category: "Web Development",
    description:
      "Simulate SRI (Subresource Integrity) validation. Given an integrity attribute string (format: 'algorithm-base64hash', e.g. 'sha256-abc123') and a computed hashes object (mapping algorithm to base64 hash of the resource), validate that at least one integrity value matches. The integrity attribute can have multiple space-separated values. Return { valid: boolean, matchedAlgorithm: string|null }.",
    examples: [
      'checkSRI("sha256-abc123", { sha256: "abc123" }) => { valid: true, matchedAlgorithm: "sha256" }',
    ],
    constraints: ["Support multiple integrity values", "Return first matching algorithm"],
    functionName: "checkSRI",
    starterCode: `function checkSRI(integrity, computedHashes) {\n  // Your code here\n}`,
    testCases: [
      { input: ["sha256-abc123", { sha256: "abc123" }], expected: { valid: true, matchedAlgorithm: "sha256" }, label: "sha256 match" },
      { input: ["sha256-wrong", { sha256: "abc123" }], expected: { valid: false, matchedAlgorithm: null }, label: "hash mismatch" },
      { input: ["sha256-wrong sha384-correct", { sha256: "abc", sha384: "correct" }], expected: { valid: true, matchedAlgorithm: "sha384" }, label: "second matches" },
      { input: ["sha512-hash1", { sha256: "hash1" }], expected: { valid: false, matchedAlgorithm: null }, label: "algorithm mismatch" },
    ],
    solution: `function checkSRI(integrity, computedHashes) {
  const entries = integrity.split(/\\s+/);
  for (const entry of entries) {
    const [algo, hash] = entry.split("-");
    if (computedHashes[algo] === hash) return { valid: true, matchedAlgorithm: algo };
  }
  return { valid: false, matchedAlgorithm: null };
}`,
  },
  {
    id: "web-csp-builder",
    title: "CSP Header Builder",
    difficulty: "20-impossible",
    category: "Web Development",
    description:
      "Build a Content-Security-Policy header from a config object. The config maps directive names to arrays of source values. Generate a properly formatted CSP string with directives separated by '; ', each directive's values separated by spaces. Sort directives alphabetically for consistent output.",
    examples: [
      `buildCSP({ "default-src": ["'self'"], "script-src": ["'self'", "cdn.com"] }) => "default-src 'self'; script-src 'self' cdn.com"`,
    ],
    constraints: ["Sort directives alphabetically", "Separate directives with '; '"],
    functionName: "buildCSP",
    starterCode: `function buildCSP(config) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ "default-src": ["'self'"], "script-src": ["'self'", "cdn.com"] }], expected: "default-src 'self'; script-src 'self' cdn.com", label: "two directives" },
      { input: [{ "default-src": ["'none'"] }], expected: "default-src 'none'", label: "single directive" },
      { input: [{ "style-src": ["'self'"], "img-src": ["*"], "default-src": ["'self'"] }], expected: "default-src 'self'; img-src *; style-src 'self'", label: "sorted" },
    ],
    solution: `function buildCSP(config) {
  return Object.keys(config).sort().map(dir => dir + " " + config[dir].join(" ")).join("; ");
}`,
  },
  {
    id: "web-cors-preflight",
    title: "CORS Preflight Response Builder",
    difficulty: "20-impossible",
    category: "Web Development",
    description:
      "Build a CORS preflight response. Given a preflight request with `origin`, `requestMethod` (Access-Control-Request-Method), and `requestHeaders` (Access-Control-Request-Headers, comma-separated string), and a CORS config with `allowedOrigins`, `allowedMethods`, `allowedHeaders`, `maxAge`, return the response headers object. Include Access-Control-Max-Age if provided.",
    examples: [
      'preflight({ origin: "https://app.com", requestMethod: "POST", requestHeaders: "Content-Type" }, { allowedOrigins: ["https://app.com"], allowedMethods: ["GET","POST"], allowedHeaders: ["Content-Type"], maxAge: 86400 })',
    ],
    constraints: ["Validate origin, method, and headers", "Return empty headers if not allowed"],
    functionName: "preflight",
    starterCode: `function preflight(request, config) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          { origin: "https://app.com", requestMethod: "POST", requestHeaders: "Content-Type" },
          { allowedOrigins: ["https://app.com"], allowedMethods: ["GET", "POST"], allowedHeaders: ["Content-Type"], maxAge: 86400 },
        ],
        expected: {
          "Access-Control-Allow-Origin": "https://app.com",
          "Access-Control-Allow-Methods": "GET, POST",
          "Access-Control-Allow-Headers": "Content-Type",
          "Access-Control-Max-Age": "86400",
        },
        label: "full preflight",
      },
      {
        input: [
          { origin: "https://evil.com", requestMethod: "POST", requestHeaders: "" },
          { allowedOrigins: ["https://app.com"], allowedMethods: ["GET", "POST"], allowedHeaders: [], maxAge: 3600 },
        ],
        expected: {},
        label: "origin not allowed",
      },
      {
        input: [
          { origin: "https://app.com", requestMethod: "DELETE", requestHeaders: "" },
          { allowedOrigins: ["https://app.com"], allowedMethods: ["GET", "POST"], allowedHeaders: [], maxAge: 3600 },
        ],
        expected: {},
        label: "method not allowed",
      },
    ],
    solution: `function preflight(request, config) {
  if (!config.allowedOrigins.includes("*") && !config.allowedOrigins.includes(request.origin)) return {};
  if (!config.allowedMethods.includes(request.requestMethod)) return {};
  const reqHeaders = request.requestHeaders ? request.requestHeaders.split(",").map(h => h.trim()).filter(Boolean) : [];
  for (const h of reqHeaders) {
    if (!config.allowedHeaders.map(x => x.toLowerCase()).includes(h.toLowerCase())) return {};
  }
  const headers = {
    "Access-Control-Allow-Origin": config.allowedOrigins.includes("*") ? "*" : request.origin,
    "Access-Control-Allow-Methods": config.allowedMethods.join(", "),
    "Access-Control-Allow-Headers": config.allowedHeaders.join(", "),
  };
  if (config.maxAge) headers["Access-Control-Max-Age"] = String(config.maxAge);
  return headers;
}`,
  },
  {
    id: "web-security-headers",
    title: "Security Headers Audit",
    difficulty: "20-impossible",
    category: "Web Development",
    description:
      "Audit a set of HTTP response headers for security best practices. Given a headers object, check for the presence and correctness of: X-Content-Type-Options (should be 'nosniff'), X-Frame-Options (should be 'DENY' or 'SAMEORIGIN'), Strict-Transport-Security (should exist with max-age), Content-Security-Policy (should exist), X-XSS-Protection (should be '0' - disabled as it's deprecated). Return an array of { header, status: 'pass'|'fail'|'missing', value? } sorted by header name.",
    examples: [
      'auditHeaders({ "X-Content-Type-Options": "nosniff" }) includes { header: "X-Content-Type-Options", status: "pass", value: "nosniff" }',
    ],
    constraints: ["Check all 5 headers", "Sort results by header name", "Include current value for pass/fail"],
    functionName: "auditHeaders",
    starterCode: `function auditHeaders(headers) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{
          "X-Content-Type-Options": "nosniff",
          "X-Frame-Options": "DENY",
          "Strict-Transport-Security": "max-age=31536000",
          "Content-Security-Policy": "default-src 'self'",
          "X-XSS-Protection": "0",
        }],
        expected: [
          { header: "Content-Security-Policy", status: "pass", value: "default-src 'self'" },
          { header: "Strict-Transport-Security", status: "pass", value: "max-age=31536000" },
          { header: "X-Content-Type-Options", status: "pass", value: "nosniff" },
          { header: "X-Frame-Options", status: "pass", value: "DENY" },
          { header: "X-XSS-Protection", status: "pass", value: "0" },
        ],
        label: "all pass",
      },
      {
        input: [{}],
        expected: [
          { header: "Content-Security-Policy", status: "missing" },
          { header: "Strict-Transport-Security", status: "missing" },
          { header: "X-Content-Type-Options", status: "missing" },
          { header: "X-Frame-Options", status: "missing" },
          { header: "X-XSS-Protection", status: "missing" },
        ],
        label: "all missing",
      },
      {
        input: [{ "X-Content-Type-Options": "wrong", "X-Frame-Options": "ALLOW", "X-XSS-Protection": "1" }],
        expected: [
          { header: "Content-Security-Policy", status: "missing" },
          { header: "Strict-Transport-Security", status: "missing" },
          { header: "X-Content-Type-Options", status: "fail", value: "wrong" },
          { header: "X-Frame-Options", status: "fail", value: "ALLOW" },
          { header: "X-XSS-Protection", status: "fail", value: "1" },
        ],
        label: "some fail",
      },
    ],
    solution: `function auditHeaders(headers) {
  const checks = [
    { header: "Content-Security-Policy", check: (v) => !!v },
    { header: "Strict-Transport-Security", check: (v) => v && v.includes("max-age=") },
    { header: "X-Content-Type-Options", check: (v) => v === "nosniff" },
    { header: "X-Frame-Options", check: (v) => v === "DENY" || v === "SAMEORIGIN" },
    { header: "X-XSS-Protection", check: (v) => v === "0" },
  ];
  return checks.map(({ header, check }) => {
    const value = headers[header];
    if (value === undefined) return { header, status: "missing" };
    return { header, status: check(value) ? "pass" : "fail", value };
  }).sort((a, b) => a.header.localeCompare(b.header));
}`,
  },

  // ══════════════════════════════════════════════════════
  // ADDITIONAL CHALLENGES (filling to 81+)
  // ══════════════════════════════════════════════════════

  // ── Level 2 (additional) ──
  {
    id: "web-remove-child",
    title: "Simulate removeChild",
    difficulty: "2-novice",
    category: "Web Development",
    description:
      "Given a parent node with a `children` array and a child tagName to remove, remove the first child with that tagName. Return the parent. If no matching child is found, return the parent unchanged.",
    examples: [
      'removeChild({ tagName: "UL", children: [{ tagName: "LI" }, { tagName: "LI" }] }, "LI") removes the first LI',
    ],
    constraints: ["Remove only the first match", "Return the parent"],
    functionName: "removeChild",
    starterCode: `function removeChild(parent, childTag) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ tagName: "UL", children: [{ tagName: "LI" }, { tagName: "LI" }] }, "LI"], expected: { tagName: "UL", children: [{ tagName: "LI" }] }, label: "remove first LI" },
      { input: [{ tagName: "DIV", children: [] }, "SPAN"], expected: { tagName: "DIV", children: [] }, label: "no match" },
      { input: [{ tagName: "DIV", children: [{ tagName: "P" }, { tagName: "SPAN" }] }, "SPAN"], expected: { tagName: "DIV", children: [{ tagName: "P" }] }, label: "remove span" },
    ],
    solution: `function removeChild(parent, childTag) {
  const idx = parent.children.findIndex(c => c.tagName === childTag);
  if (idx !== -1) parent.children.splice(idx, 1);
  return parent;
}`,
  },

  // ── Level 4 (additional) ──
  {
    id: "web-data-attributes",
    title: "Parse Data Attributes",
    difficulty: "4-easy",
    category: "Web Development",
    description:
      "Given an attributes object, extract all data attributes (keys starting with 'data-') and return a new object with the 'data-' prefix removed and keys converted to camelCase. E.g. 'data-user-id' becomes 'userId'.",
    examples: [
      'parseDataAttrs({ "data-user-id": "42", "class": "btn", "data-role": "admin" }) => { userId: "42", role: "admin" }',
    ],
    constraints: ["Only extract data- attributes", "Convert kebab to camelCase"],
    functionName: "parseDataAttrs",
    starterCode: `function parseDataAttrs(attributes) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ "data-user-id": "42", "class": "btn", "data-role": "admin" }], expected: { userId: "42", role: "admin" }, label: "mixed attributes" },
      { input: [{ "class": "x" }], expected: {}, label: "no data attrs" },
      { input: [{ "data-x": "1" }], expected: { x: "1" }, label: "single char key" },
      { input: [{ "data-my-long-key": "val" }], expected: { myLongKey: "val" }, label: "multi-hyphen" },
    ],
    solution: `function parseDataAttrs(attributes) {
  const result = {};
  for (const [key, val] of Object.entries(attributes)) {
    if (key.startsWith("data-")) {
      const camel = key.slice(5).replace(/-([a-z])/g, (_, c) => c.toUpperCase());
      result[camel] = val;
    }
  }
  return result;
}`,
  },

  // ── Level 6 (additional) ──
  {
    id: "web-accept-language",
    title: "Parse Accept-Language Header",
    difficulty: "6-intermediate-low",
    category: "Web Development",
    description:
      "Parse an Accept-Language header and return an array of language tags sorted by quality (descending). Each entry has a default quality of 1 unless specified with ;q=. Return array of { lang, q } sorted by q descending, then by original order for ties.",
    examples: [
      'parseAcceptLang("en-US,en;q=0.9,fr;q=0.8") => [{ lang: "en-US", q: 1 }, { lang: "en", q: 0.9 }, { lang: "fr", q: 0.8 }]',
    ],
    constraints: ["Default q is 1", "Sort by q descending"],
    functionName: "parseAcceptLang",
    starterCode: `function parseAcceptLang(header) {\n  // Your code here\n}`,
    testCases: [
      { input: ["en-US,en;q=0.9,fr;q=0.8"], expected: [{ lang: "en-US", q: 1 }, { lang: "en", q: 0.9 }, { lang: "fr", q: 0.8 }], label: "three languages" },
      { input: ["fr"], expected: [{ lang: "fr", q: 1 }], label: "single language" },
      { input: ["de;q=0.5,en;q=0.9"], expected: [{ lang: "en", q: 0.9 }, { lang: "de", q: 0.5 }], label: "reorder by q" },
    ],
    solution: `function parseAcceptLang(header) {
  return header.split(",").map((part, i) => {
    const [lang, ...params] = part.trim().split(";");
    const qParam = params.find(p => p.trim().startsWith("q="));
    const q = qParam ? parseFloat(qParam.trim().split("=")[1]) : 1;
    return { lang: lang.trim(), q, _i: i };
  }).sort((a, b) => b.q - a.q || a._i - b._i).map(({ lang, q }) => ({ lang, q }));
}`,
  },

  // ── Level 8 (additional) ──
  {
    id: "web-form-serialize",
    title: "Serialize Form Data",
    difficulty: "8-intermediate-high",
    category: "Web Development",
    description:
      "Given an array of form field objects { name, value, type }, serialize them into a URL-encoded query string. Skip fields with type 'submit' or 'button'. For checkboxes, only include if value is 'on' or truthy. Encode values with encodeURIComponent.",
    examples: [
      'serializeForm([{name:"user",value:"John",type:"text"},{name:"go",value:"Submit",type:"submit"}]) => "user=John"',
    ],
    constraints: ["Skip submit and button types", "Encode values", "Join with &"],
    functionName: "serializeForm",
    starterCode: `function serializeForm(fields) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ name: "user", value: "John", type: "text" }, { name: "go", value: "Submit", type: "submit" }]], expected: "user=John", label: "skip submit" },
      { input: [[{ name: "q", value: "hello world", type: "text" }]], expected: "q=hello%20world", label: "encode spaces" },
      { input: [[{ name: "agree", value: "on", type: "checkbox" }, { name: "name", value: "A", type: "text" }]], expected: "agree=on&name=A", label: "checkbox on" },
      { input: [[{ name: "agree", value: "", type: "checkbox" }]], expected: "", label: "checkbox off" },
    ],
    solution: `function serializeForm(fields) {
  return fields
    .filter(f => f.type !== "submit" && f.type !== "button")
    .filter(f => f.type !== "checkbox" || f.value)
    .map(f => encodeURIComponent(f.name) + "=" + encodeURIComponent(f.value))
    .join("&");
}`,
  },

  // ── Level 10 (additional) ──
  {
    id: "web-link-header-parse",
    title: "Parse Link Header",
    difficulty: "10-advanced",
    category: "Web Development",
    description:
      'Parse an HTTP Link header for pagination. The header contains comma-separated entries like \'<url>; rel="next"\'. Return an object mapping rel values to URLs.',
    examples: [
      'parseLinkHeader(\'<https://api.com?page=2>; rel="next", <https://api.com?page=5>; rel="last"\') => { next: "https://api.com?page=2", last: "https://api.com?page=5" }',
    ],
    constraints: ["Extract URL from < >", 'Extract rel from rel="..."', "Handle multiple entries"],
    functionName: "parseLinkHeader",
    starterCode: `function parseLinkHeader(header) {\n  // Your code here\n}`,
    testCases: [
      { input: ['<https://api.com?page=2>; rel="next", <https://api.com?page=5>; rel="last"'], expected: { next: "https://api.com?page=2", last: "https://api.com?page=5" }, label: "next and last" },
      { input: ['<https://api.com?page=1>; rel="first"'], expected: { first: "https://api.com?page=1" }, label: "single link" },
      { input: [""], expected: {}, label: "empty header" },
    ],
    solution: `function parseLinkHeader(header) {
  if (!header.trim()) return {};
  const result = {};
  header.split(",").forEach(part => {
    const urlMatch = part.match(/<([^>]+)>/);
    const relMatch = part.match(/rel="([^"]+)"/);
    if (urlMatch && relMatch) result[relMatch[1]] = urlMatch[1];
  });
  return result;
}`,
  },

  // ── Level 12 (additional) ──
  {
    id: "web-etag-match",
    title: "ETag Conditional Request",
    difficulty: "12-expert-low",
    category: "Web Development",
    description:
      "Implement ETag matching for conditional requests. Given a request's If-None-Match header (comma-separated ETags) and the server's current ETag, determine if the resource has been modified. Return { status: 304, modified: false } if any ETag matches, or { status: 200, modified: true } if none match. Handle the wildcard '*' which matches any ETag.",
    examples: [
      'etagMatch(\'"abc", "def"\', \'"abc"\') => { status: 304, modified: false }',
    ],
    constraints: ["Handle comma-separated ETags", "Handle wildcard *", "Compare exact strings"],
    functionName: "etagMatch",
    starterCode: `function etagMatch(ifNoneMatch, currentETag) {\n  // Your code here\n}`,
    testCases: [
      { input: ['"abc", "def"', '"abc"'], expected: { status: 304, modified: false }, label: "match found" },
      { input: ['"xyz"', '"abc"'], expected: { status: 200, modified: true }, label: "no match" },
      { input: ["*", '"anything"'], expected: { status: 304, modified: false }, label: "wildcard match" },
      { input: ['"abc"', '"abc"'], expected: { status: 304, modified: false }, label: "single etag match" },
    ],
    solution: `function etagMatch(ifNoneMatch, currentETag) {
  const etags = ifNoneMatch.split(",").map(e => e.trim());
  if (etags.includes("*") || etags.includes(currentETag)) {
    return { status: 304, modified: false };
  }
  return { status: 200, modified: true };
}`,
  },

  // ── Level 14 (additional) ──
  {
    id: "web-html-escape",
    title: "HTML Entity Escape/Unescape",
    difficulty: "14-expert-high",
    category: "Web Development",
    description:
      "Implement both escapeHTML and unescapeHTML. Given a mode ('escape' or 'unescape') and a string, convert HTML special characters. Escape: & -> &amp;, < -> &lt;, > -> &gt;, \" -> &quot;, ' -> &#39;. Unescape: reverse.",
    examples: [
      'htmlEntities("escape", "<div>") => "&lt;div&gt;"',
      'htmlEntities("unescape", "&lt;div&gt;") => "<div>"',
    ],
    constraints: ["Handle all 5 entities", "Mode determines direction"],
    functionName: "htmlEntities",
    starterCode: `function htmlEntities(mode, str) {\n  // Your code here\n}`,
    testCases: [
      { input: ["escape", '<div class="a">'], expected: "&lt;div class=&quot;a&quot;&gt;", label: "escape HTML" },
      { input: ["unescape", "&lt;div&gt;"], expected: "<div>", label: "unescape HTML" },
      { input: ["escape", "a & b"], expected: "a &amp; b", label: "escape ampersand" },
      { input: ["unescape", "it&#39;s"], expected: "it's", label: "unescape apostrophe" },
      { input: ["escape", "plain"], expected: "plain", label: "nothing to escape" },
    ],
    solution: `function htmlEntities(mode, str) {
  const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  if (mode === "escape") return str.replace(/[&<>"']/g, c => map[c]);
  const rmap = Object.fromEntries(Object.entries(map).map(([k, v]) => [v, k]));
  return str.replace(/&(amp|lt|gt|quot|#39);/g, m => rmap[m]);
}`,
  },

  // ── Level 16 (additional) ──
  {
    id: "web-middleware-compose",
    title: "Middleware Composition (Koa-style)",
    difficulty: "16-master",
    category: "Web Development",
    description:
      "Compose middleware functions in Koa-style (onion model). Given an array of middleware descriptions (each has `name` and `action`: 'before' or 'after' or 'both'), simulate the execution order. 'before' runs on the way in, 'after' on the way out, 'both' runs on both. Return the execution order as an array of strings like 'name:before' and 'name:after'.",
    examples: [
      'compose([{name:"auth",action:"before"},{name:"log",action:"both"}]) => ["auth:before","log:before","log:after"]',
    ],
    constraints: ["Before actions run in order", "After actions run in reverse order"],
    functionName: "compose",
    starterCode: `function compose(middlewares) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ name: "auth", action: "before" }, { name: "log", action: "both" }]], expected: ["auth:before", "log:before", "log:after"], label: "mixed actions" },
      { input: [[{ name: "a", action: "both" }, { name: "b", action: "both" }]], expected: ["a:before", "b:before", "b:after", "a:after"], label: "onion model" },
      { input: [[{ name: "x", action: "after" }]], expected: ["x:after"], label: "after only" },
      { input: [[]], expected: [], label: "empty" },
    ],
    solution: `function compose(middlewares) {
  const order = [];
  for (const mw of middlewares) {
    if (mw.action === "before" || mw.action === "both") order.push(mw.name + ":before");
  }
  for (let i = middlewares.length - 1; i >= 0; i--) {
    if (middlewares[i].action === "after" || middlewares[i].action === "both") order.push(middlewares[i].name + ":after");
  }
  return order;
}`,
  },

  // ── Level 18 (additional) ──
  {
    id: "web-manifest-validate",
    title: "Web App Manifest Validator",
    difficulty: "18-grandmaster",
    category: "Web Development",
    description:
      "Validate a Web App Manifest object. Check for required fields: `name` (non-empty string), `start_url` (non-empty string), `display` (one of 'fullscreen', 'standalone', 'minimal-ui', 'browser'), and `icons` (non-empty array where each icon has `src` and `sizes`). Return { valid: boolean, errors: string[] }.",
    examples: [
      'validateManifest({ name: "App", start_url: "/", display: "standalone", icons: [{ src: "i.png", sizes: "192x192" }] }) => { valid: true, errors: [] }',
    ],
    constraints: ["Check all required fields", "Return descriptive error messages"],
    functionName: "validateManifest",
    starterCode: `function validateManifest(manifest) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ name: "App", start_url: "/", display: "standalone", icons: [{ src: "i.png", sizes: "192x192" }] }], expected: { valid: true, errors: [] }, label: "valid manifest" },
      { input: [{}], expected: { valid: false, errors: ["missing name", "missing start_url", "invalid display", "missing or empty icons"] }, label: "empty manifest" },
      { input: [{ name: "App", start_url: "/", display: "invalid", icons: [] }], expected: { valid: false, errors: ["invalid display", "missing or empty icons"] }, label: "invalid display + empty icons" },
    ],
    solution: `function validateManifest(manifest) {
  const errors = [];
  if (!manifest.name) errors.push("missing name");
  if (!manifest.start_url) errors.push("missing start_url");
  const validDisplays = ["fullscreen", "standalone", "minimal-ui", "browser"];
  if (!validDisplays.includes(manifest.display)) errors.push("invalid display");
  if (!manifest.icons || !Array.isArray(manifest.icons) || manifest.icons.length === 0) errors.push("missing or empty icons");
  return { valid: errors.length === 0, errors };
}`,
  },
];
