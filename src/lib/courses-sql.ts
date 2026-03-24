import type { Challenge } from "./challenges";

export const sqlChallenges: Challenge[] = [
  // ═══════════════════════════════════════════════════════════
  // LEVEL 1-BEGINNER: SELECT (filter basics)
  // ═══════════════════════════════════════════════════════════
  {
    id: "sql-select-all",
    title: "SELECT * (Return All Rows)",
    difficulty: "1-beginner",
    category: "SQL & Databases",
    description:
      "Given a table (array of objects), return all rows. This simulates `SELECT * FROM table`.",
    examples: [
      'selectAll([{id:1,name:"Alice"},{id:2,name:"Bob"}]) => [{id:1,name:"Alice"},{id:2,name:"Bob"}]',
    ],
    constraints: ["Return a new array (do not mutate the input)", "Preserve row order"],
    functionName: "selectAll",
    starterCode: `function selectAll(table) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ id: 1, name: "Alice" }, { id: 2, name: "Bob" }]], expected: [{ id: 1, name: "Alice" }, { id: 2, name: "Bob" }], label: "Two rows" },
      { input: [[]], expected: [], label: "Empty table" },
      { input: [[{ id: 1, name: "Zara", age: 30 }]], expected: [{ id: 1, name: "Zara", age: 30 }], label: "Single row" },
    ],
  },
  {
    id: "sql-select-columns",
    title: "SELECT Columns",
    difficulty: "1-beginner",
    category: "SQL & Databases",
    description:
      "Given a table and an array of column names, return rows containing only those columns. Simulates `SELECT col1, col2 FROM table`.",
    examples: [
      'selectColumns([{id:1,name:"Alice",age:30}], ["name","age"]) => [{name:"Alice",age:30}]',
    ],
    constraints: ["Preserve row order", "Only include specified columns"],
    functionName: "selectColumns",
    starterCode: `function selectColumns(table, columns) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ id: 1, name: "Alice", age: 30 }, { id: 2, name: "Bob", age: 25 }], ["name", "age"]], expected: [{ name: "Alice", age: 30 }, { name: "Bob", age: 25 }], label: "Select name,age" },
      { input: [[{ id: 1, name: "Alice", age: 30 }], ["id"]], expected: [{ id: 1 }], label: "Select id only" },
      { input: [[{ x: 1, y: 2, z: 3 }], ["x", "z"]], expected: [{ x: 1, z: 3 }], label: "Select x,z" },
      { input: [[], ["name"]], expected: [], label: "Empty table" },
    ],
  },
  {
    id: "sql-where-equal",
    title: "WHERE (Equality Filter)",
    difficulty: "1-beginner",
    category: "SQL & Databases",
    description:
      "Given a table, a column name, and a value, return only rows where that column equals the value. Simulates `SELECT * FROM table WHERE col = value`.",
    examples: [
      'whereEqual([{id:1,city:"NYC"},{id:2,city:"LA"}], "city", "NYC") => [{id:1,city:"NYC"}]',
    ],
    constraints: ["Use strict equality (===)", "Return empty array if no matches"],
    functionName: "whereEqual",
    starterCode: `function whereEqual(table, column, value) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ id: 1, city: "NYC" }, { id: 2, city: "LA" }, { id: 3, city: "NYC" }], "city", "NYC"], expected: [{ id: 1, city: "NYC" }, { id: 3, city: "NYC" }], label: "Filter by city" },
      { input: [[{ id: 1, active: true }, { id: 2, active: false }], "active", true], expected: [{ id: 1, active: true }], label: "Filter by boolean" },
      { input: [[{ id: 1, score: 100 }], "score", 50], expected: [], label: "No matches" },
    ],
  },
  {
    id: "sql-where-comparison",
    title: "WHERE with Comparison Operators",
    difficulty: "1-beginner",
    category: "SQL & Databases",
    description:
      'Given a table, a column, an operator (">", "<", ">=", "<=", "=", "!="), and a value, return matching rows.',
    examples: [
      'whereCompare([{id:1,age:20},{id:2,age:30}], "age", ">", 25) => [{id:2,age:30}]',
    ],
    constraints: ["Supported operators: >, <, >=, <=, =, !="],
    functionName: "whereCompare",
    starterCode: `function whereCompare(table, column, operator, value) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ id: 1, age: 20 }, { id: 2, age: 30 }, { id: 3, age: 25 }], "age", ">", 25], expected: [{ id: 2, age: 30 }], label: "age > 25" },
      { input: [[{ id: 1, age: 20 }, { id: 2, age: 30 }], "age", ">=", 20], expected: [{ id: 1, age: 20 }, { id: 2, age: 30 }], label: "age >= 20" },
      { input: [[{ id: 1, age: 20 }, { id: 2, age: 30 }], "age", "!=", 20], expected: [{ id: 2, age: 30 }], label: "age != 20" },
      { input: [[{ id: 1, score: 5 }, { id: 2, score: 10 }], "score", "<", 8], expected: [{ id: 1, score: 5 }], label: "score < 8" },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 2-NOVICE: ORDER BY, LIMIT
  // ═══════════════════════════════════════════════════════════
  {
    id: "sql-order-by",
    title: "ORDER BY (Sort Rows)",
    difficulty: "2-novice",
    category: "SQL & Databases",
    description:
      'Given a table, a column name, and a direction ("ASC" or "DESC"), return the rows sorted by that column.',
    examples: [
      'orderBy([{id:2,name:"B"},{id:1,name:"A"}], "id", "ASC") => [{id:1,name:"A"},{id:2,name:"B"}]',
    ],
    constraints: ["ASC = ascending, DESC = descending", "Stable sort preferred"],
    functionName: "orderBy",
    starterCode: `function orderBy(table, column, direction) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ id: 3, name: "C" }, { id: 1, name: "A" }, { id: 2, name: "B" }], "id", "ASC"], expected: [{ id: 1, name: "A" }, { id: 2, name: "B" }, { id: 3, name: "C" }], label: "ASC by id" },
      { input: [[{ id: 3, name: "C" }, { id: 1, name: "A" }, { id: 2, name: "B" }], "id", "DESC"], expected: [{ id: 3, name: "C" }, { id: 2, name: "B" }, { id: 1, name: "A" }], label: "DESC by id" },
      { input: [[{ id: 1, name: "Banana" }, { id: 2, name: "Apple" }], "name", "ASC"], expected: [{ id: 2, name: "Apple" }, { id: 1, name: "Banana" }], label: "ASC by name" },
    ],
  },
  {
    id: "sql-limit",
    title: "LIMIT (Take N Rows)",
    difficulty: "2-novice",
    category: "SQL & Databases",
    description:
      "Given a table and a number n, return only the first n rows. Simulates `SELECT * FROM table LIMIT n`.",
    examples: [
      'limitRows([{id:1},{id:2},{id:3}], 2) => [{id:1},{id:2}]',
    ],
    constraints: ["If n > table length, return all rows", "n >= 0"],
    functionName: "limitRows",
    starterCode: `function limitRows(table, n) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ id: 1 }, { id: 2 }, { id: 3 }], 2], expected: [{ id: 1 }, { id: 2 }], label: "Limit 2" },
      { input: [[{ id: 1 }, { id: 2 }], 5], expected: [{ id: 1 }, { id: 2 }], label: "Limit exceeds size" },
      { input: [[{ id: 1 }, { id: 2 }, { id: 3 }], 0], expected: [], label: "Limit 0" },
    ],
  },
  {
    id: "sql-offset-limit",
    title: "OFFSET + LIMIT (Pagination)",
    difficulty: "2-novice",
    category: "SQL & Databases",
    description:
      "Given a table, an offset, and a limit, return rows starting from the offset position. Simulates `SELECT * FROM table LIMIT n OFFSET m`.",
    examples: [
      'offsetLimit([{id:1},{id:2},{id:3},{id:4}], 1, 2) => [{id:2},{id:3}]',
    ],
    constraints: ["offset >= 0", "limit >= 0"],
    functionName: "offsetLimit",
    starterCode: `function offsetLimit(table, offset, limit) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }, { id: 5 }], 1, 2], expected: [{ id: 2 }, { id: 3 }], label: "Offset 1, Limit 2" },
      { input: [[{ id: 1 }, { id: 2 }, { id: 3 }], 0, 2], expected: [{ id: 1 }, { id: 2 }], label: "Offset 0" },
      { input: [[{ id: 1 }, { id: 2 }], 5, 2], expected: [], label: "Offset past end" },
    ],
  },
  {
    id: "sql-multi-sort",
    title: "ORDER BY Multiple Columns",
    difficulty: "2-novice",
    category: "SQL & Databases",
    description:
      'Given a table and an array of sort specs [{column, direction}], sort by multiple columns (first spec is primary). direction is "ASC" or "DESC".',
    examples: [
      'multiSort([{dept:"A",age:30},{dept:"A",age:20},{dept:"B",age:25}], [{column:"dept",direction:"ASC"},{column:"age",direction:"ASC"}]) => [{dept:"A",age:20},{dept:"A",age:30},{dept:"B",age:25}]',
    ],
    constraints: ["Apply sorts in order of priority (first spec is most significant)"],
    functionName: "multiSort",
    starterCode: `function multiSort(table, sortSpecs) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ dept: "A", age: 30 }, { dept: "A", age: 20 }, { dept: "B", age: 25 }], [{ column: "dept", direction: "ASC" }, { column: "age", direction: "ASC" }]],
        expected: [{ dept: "A", age: 20 }, { dept: "A", age: 30 }, { dept: "B", age: 25 }],
        label: "Sort by dept ASC, age ASC",
      },
      {
        input: [[{ dept: "B", age: 30 }, { dept: "A", age: 20 }, { dept: "A", age: 30 }], [{ column: "dept", direction: "ASC" }, { column: "age", direction: "DESC" }]],
        expected: [{ dept: "A", age: 30 }, { dept: "A", age: 20 }, { dept: "B", age: 30 }],
        label: "Sort by dept ASC, age DESC",
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 3-BASIC: JOIN (inner), GROUP BY
  // ═══════════════════════════════════════════════════════════
  {
    id: "sql-inner-join",
    title: "INNER JOIN",
    difficulty: "3-basic",
    category: "SQL & Databases",
    description:
      "Given two tables and matching column names (one for each table), return an inner join. Each result row merges matching columns from both tables. If columns conflict, prefix with table name (t1_ / t2_).",
    examples: [
      'innerJoin([{id:1,name:"A"}],[{userId:1,score:90}],"id","userId") => [{id:1,name:"A",userId:1,score:90}]',
    ],
    constraints: ["Only include rows that match in both tables", "Merge all columns"],
    functionName: "innerJoin",
    starterCode: `function innerJoin(table1, table2, col1, col2) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ id: 1, name: "Alice" }, { id: 2, name: "Bob" }], [{ userId: 1, score: 90 }, { userId: 2, score: 80 }, { userId: 3, score: 70 }], "id", "userId"],
        expected: [{ id: 1, name: "Alice", userId: 1, score: 90 }, { id: 2, name: "Bob", userId: 2, score: 80 }],
        label: "Basic inner join",
      },
      {
        input: [[{ id: 1, name: "X" }], [{ userId: 5, score: 50 }], "id", "userId"],
        expected: [],
        label: "No matches",
      },
      {
        input: [[{ id: 1, name: "A" }, { id: 1, name: "B" }], [{ userId: 1, val: 10 }], "id", "userId"],
        expected: [{ id: 1, name: "A", userId: 1, val: 10 }, { id: 1, name: "B", userId: 1, val: 10 }],
        label: "Duplicate keys in left table",
      },
    ],
  },
  {
    id: "sql-left-join",
    title: "LEFT JOIN",
    difficulty: "3-basic",
    category: "SQL & Databases",
    description:
      "Implement LEFT JOIN: return all rows from table1, and matching rows from table2. Non-matching table2 columns should be null.",
    examples: [
      'leftJoin([{id:1,name:"A"},{id:2,name:"B"}],[{userId:1,score:90}],"id","userId") includes {id:2,name:"B",userId:null,score:null}',
    ],
    constraints: ["All rows from left table must appear", "Null-fill unmatched right table columns"],
    functionName: "leftJoin",
    starterCode: `function leftJoin(table1, table2, col1, col2) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ id: 1, name: "Alice" }, { id: 2, name: "Bob" }], [{ userId: 1, score: 90 }], "id", "userId"],
        expected: [{ id: 1, name: "Alice", userId: 1, score: 90 }, { id: 2, name: "Bob", userId: null, score: null }],
        label: "Left join with null fill",
      },
      {
        input: [[{ id: 1, name: "X" }], [], "id", "userId"],
        expected: [{ id: 1, name: "X" }],
        label: "Empty right table",
      },
    ],
  },
  {
    id: "sql-group-by-count",
    title: "GROUP BY with COUNT",
    difficulty: "3-basic",
    category: "SQL & Databases",
    description:
      "Given a table and a column name, group rows by that column and return an array of objects with the group key and a count. Simulates `SELECT col, COUNT(*) as count FROM table GROUP BY col`.",
    examples: [
      'groupByCount([{dept:"A"},{dept:"B"},{dept:"A"}], "dept") => [{dept:"A",count:2},{dept:"B",count:1}]',
    ],
    constraints: ["Return groups in order of first appearance"],
    functionName: "groupByCount",
    starterCode: `function groupByCount(table, column) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ dept: "A" }, { dept: "B" }, { dept: "A" }, { dept: "C" }, { dept: "B" }], "dept"],
        expected: [{ dept: "A", count: 2 }, { dept: "B", count: 2 }, { dept: "C", count: 1 }],
        label: "Group departments",
      },
      {
        input: [[{ status: "open" }, { status: "open" }, { status: "closed" }], "status"],
        expected: [{ status: "open", count: 2 }, { status: "closed", count: 1 }],
        label: "Group by status",
      },
    ],
  },
  {
    id: "sql-group-by-sum",
    title: "GROUP BY with SUM",
    difficulty: "3-basic",
    category: "SQL & Databases",
    description:
      "Given a table, a group column, and a value column, group by the group column and sum the value column. Simulates `SELECT groupCol, SUM(valCol) as total FROM table GROUP BY groupCol`.",
    examples: [
      'groupBySum([{dept:"A",salary:100},{dept:"A",salary:200},{dept:"B",salary:150}], "dept", "salary") => [{dept:"A",total:300},{dept:"B",total:150}]',
    ],
    constraints: ["Return groups in order of first appearance"],
    functionName: "groupBySum",
    starterCode: `function groupBySum(table, groupCol, valCol) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ dept: "A", salary: 100 }, { dept: "A", salary: 200 }, { dept: "B", salary: 150 }], "dept", "salary"],
        expected: [{ dept: "A", total: 300 }, { dept: "B", total: 150 }],
        label: "Sum salaries by dept",
      },
      {
        input: [[{ cat: "X", val: 10 }, { cat: "Y", val: 20 }, { cat: "X", val: 30 }], "cat", "val"],
        expected: [{ cat: "X", total: 40 }, { cat: "Y", total: 20 }],
        label: "Sum vals by category",
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 4-EASY: Aggregates, RIGHT JOIN
  // ═══════════════════════════════════════════════════════════
  {
    id: "sql-aggregate-functions",
    title: "Aggregate Functions (COUNT, SUM, AVG, MAX, MIN)",
    difficulty: "4-easy",
    category: "SQL & Databases",
    description:
      'Given a table and a column, return an object with count, sum, avg, max, min for that column. Simulates aggregate queries.',
    examples: [
      'aggregate([{val:10},{val:20},{val:30}], "val") => {count:3,sum:60,avg:20,max:30,min:10}',
    ],
    constraints: ["avg should be a number (not rounded)", "Empty table returns count:0, sum:0, avg:0, max:-Infinity, min:Infinity"],
    functionName: "aggregate",
    starterCode: `function aggregate(table, column) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ val: 10 }, { val: 20 }, { val: 30 }], "val"], expected: { count: 3, sum: 60, avg: 20, max: 30, min: 10 }, label: "Basic aggregates" },
      { input: [[{ val: 5 }], "val"], expected: { count: 1, sum: 5, avg: 5, max: 5, min: 5 }, label: "Single row" },
      { input: [[], "val"], expected: { count: 0, sum: 0, avg: 0, max: -Infinity, min: Infinity }, label: "Empty table" },
    ],
  },
  {
    id: "sql-right-join",
    title: "RIGHT JOIN",
    difficulty: "4-easy",
    category: "SQL & Databases",
    description:
      "Implement RIGHT JOIN: return all rows from table2, and matching rows from table1. Non-matching table1 columns should be null.",
    examples: [
      'rightJoin([{id:1,name:"A"}],[{userId:1,score:90},{userId:2,score:80}],"id","userId") includes {id:null,name:null,userId:2,score:80}',
    ],
    constraints: ["All rows from right table must appear", "Null-fill unmatched left table columns"],
    functionName: "rightJoin",
    starterCode: `function rightJoin(table1, table2, col1, col2) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ id: 1, name: "Alice" }], [{ userId: 1, score: 90 }, { userId: 2, score: 80 }], "id", "userId"],
        expected: [{ id: 1, name: "Alice", userId: 1, score: 90 }, { id: null, name: null, userId: 2, score: 80 }],
        label: "Right join with null fill",
      },
      {
        input: [[], [{ userId: 1, score: 90 }], "id", "userId"],
        expected: [{ userId: 1, score: 90 }],
        label: "Empty left table",
      },
    ],
  },
  {
    id: "sql-group-by-avg",
    title: "GROUP BY with AVG",
    difficulty: "4-easy",
    category: "SQL & Databases",
    description:
      "Group by a column and compute the average of another column per group.",
    examples: [
      'groupByAvg([{dept:"A",salary:100},{dept:"A",salary:200},{dept:"B",salary:150}], "dept", "salary") => [{dept:"A",avg:150},{dept:"B",avg:150}]',
    ],
    constraints: ["Return groups in order of first appearance", "avg as exact number"],
    functionName: "groupByAvg",
    starterCode: `function groupByAvg(table, groupCol, valCol) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ dept: "A", salary: 100 }, { dept: "A", salary: 200 }, { dept: "B", salary: 150 }], "dept", "salary"],
        expected: [{ dept: "A", avg: 150 }, { dept: "B", avg: 150 }],
        label: "Avg salary by dept",
      },
      {
        input: [[{ cat: "X", score: 10 }, { cat: "X", score: 20 }, { cat: "X", score: 30 }], "cat", "score"],
        expected: [{ cat: "X", avg: 20 }],
        label: "Single group avg",
      },
    ],
  },
  {
    id: "sql-group-multi-agg",
    title: "GROUP BY with Multiple Aggregates",
    difficulty: "4-easy",
    category: "SQL & Databases",
    description:
      "Group by a column and compute count, sum, avg, max, min of another column per group.",
    examples: [
      'groupByMultiAgg([{dept:"A",sal:100},{dept:"A",sal:200}], "dept", "sal") => [{dept:"A",count:2,sum:300,avg:150,max:200,min:100}]',
    ],
    constraints: ["Return groups in order of first appearance"],
    functionName: "groupByMultiAgg",
    starterCode: `function groupByMultiAgg(table, groupCol, valCol) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ dept: "A", sal: 100 }, { dept: "A", sal: 200 }, { dept: "B", sal: 300 }], "dept", "sal"],
        expected: [{ dept: "A", count: 2, sum: 300, avg: 150, max: 200, min: 100 }, { dept: "B", count: 1, sum: 300, avg: 300, max: 300, min: 300 }],
        label: "Multi-aggregate by dept",
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 5-ELEMENTARY: HAVING, DISTINCT, IN
  // ═══════════════════════════════════════════════════════════
  {
    id: "sql-having",
    title: "HAVING (Filter Groups)",
    difficulty: "5-elementary",
    category: "SQL & Databases",
    description:
      'Group by a column, count each group, then filter groups using a HAVING condition. Condition is an object {operator, value}. Returns groups where count matches the condition.',
    examples: [
      'having([{dept:"A"},{dept:"A"},{dept:"B"}], "dept", {operator:">",value:1}) => [{dept:"A",count:2}]',
    ],
    constraints: ["Operators: >, <, >=, <=, =, !="],
    functionName: "having",
    starterCode: `function having(table, groupCol, condition) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ dept: "A" }, { dept: "A" }, { dept: "B" }, { dept: "C" }, { dept: "C" }, { dept: "C" }], "dept", { operator: ">=", value: 2 }],
        expected: [{ dept: "A", count: 2 }, { dept: "C", count: 3 }],
        label: "HAVING count >= 2",
      },
      {
        input: [[{ dept: "A" }, { dept: "B" }], "dept", { operator: "=", value: 1 }],
        expected: [{ dept: "A", count: 1 }, { dept: "B", count: 1 }],
        label: "HAVING count = 1",
      },
    ],
  },
  {
    id: "sql-distinct",
    title: "SELECT DISTINCT",
    difficulty: "5-elementary",
    category: "SQL & Databases",
    description:
      "Given a table and a column name, return the distinct values of that column as an array, in order of first appearance.",
    examples: [
      'distinct([{city:"NYC"},{city:"LA"},{city:"NYC"}], "city") => ["NYC","LA"]',
    ],
    constraints: ["Preserve order of first appearance"],
    functionName: "distinct",
    starterCode: `function distinct(table, column) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ city: "NYC" }, { city: "LA" }, { city: "NYC" }, { city: "Chicago" }], "city"], expected: ["NYC", "LA", "Chicago"], label: "Distinct cities" },
      { input: [[{ n: 1 }, { n: 2 }, { n: 1 }, { n: 3 }, { n: 2 }], "n"], expected: [1, 2, 3], label: "Distinct numbers" },
      { input: [[], "x"], expected: [], label: "Empty table" },
    ],
  },
  {
    id: "sql-where-in",
    title: "WHERE IN",
    difficulty: "5-elementary",
    category: "SQL & Databases",
    description:
      "Given a table, a column, and an array of values, return rows where the column value is in the array. Simulates `WHERE col IN (v1, v2, ...)`.",
    examples: [
      'whereIn([{id:1,name:"A"},{id:2,name:"B"},{id:3,name:"C"}], "id", [1,3]) => [{id:1,name:"A"},{id:3,name:"C"}]',
    ],
    constraints: ["Use strict equality for matching"],
    functionName: "whereIn",
    starterCode: `function whereIn(table, column, values) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ id: 1, name: "A" }, { id: 2, name: "B" }, { id: 3, name: "C" }], "id", [1, 3]], expected: [{ id: 1, name: "A" }, { id: 3, name: "C" }], label: "WHERE id IN (1,3)" },
      { input: [[{ status: "open" }, { status: "closed" }, { status: "pending" }], "status", ["open", "pending"]], expected: [{ status: "open" }, { status: "pending" }], label: "WHERE status IN" },
      { input: [[{ id: 1 }], "id", []], expected: [], label: "Empty IN list" },
    ],
  },
  {
    id: "sql-exists-subquery",
    title: "EXISTS Subquery",
    difficulty: "5-elementary",
    category: "SQL & Databases",
    description:
      "Given two tables, return rows from table1 where there EXISTS a row in table2 with a matching value on the specified columns.",
    examples: [
      'exists([{id:1,name:"A"},{id:2,name:"B"}],[{userId:1}],"id","userId") => [{id:1,name:"A"}]',
    ],
    constraints: ["Simulates WHERE EXISTS (SELECT 1 FROM t2 WHERE t1.col1 = t2.col2)"],
    functionName: "existsSubquery",
    starterCode: `function existsSubquery(table1, table2, col1, col2) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ id: 1, name: "A" }, { id: 2, name: "B" }, { id: 3, name: "C" }], [{ userId: 1 }, { userId: 3 }], "id", "userId"],
        expected: [{ id: 1, name: "A" }, { id: 3, name: "C" }],
        label: "EXISTS matching",
      },
      {
        input: [[{ id: 1 }], [], "id", "userId"],
        expected: [],
        label: "Empty subquery table",
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 6-INTERMEDIATE-LOW: Aliases, complex WHERE, subqueries
  // ═══════════════════════════════════════════════════════════
  {
    id: "sql-aliases",
    title: "Column Aliases (AS)",
    difficulty: "6-intermediate-low",
    category: "SQL & Databases",
    description:
      "Given a table and a mapping of {oldName: newName}, rename the columns in each row. Simulates `SELECT col1 AS alias1, col2 AS alias2 ...`.",
    examples: [
      'columnAlias([{firstName:"Alice",age:30}], {firstName:"name"}) => [{name:"Alice",age:30}]',
    ],
    constraints: ["Only rename specified columns, keep others unchanged"],
    functionName: "columnAlias",
    starterCode: `function columnAlias(table, aliases) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ firstName: "Alice", age: 30 }, { firstName: "Bob", age: 25 }], { firstName: "name" }],
        expected: [{ name: "Alice", age: 30 }, { name: "Bob", age: 25 }],
        label: "Rename firstName to name",
      },
      {
        input: [[{ a: 1, b: 2, c: 3 }], { a: "x", c: "z" }],
        expected: [{ x: 1, b: 2, z: 3 }],
        label: "Multiple renames",
      },
    ],
  },
  {
    id: "sql-where-and-or",
    title: "WHERE with AND/OR",
    difficulty: "6-intermediate-low",
    category: "SQL & Databases",
    description:
      'Given a table and a conditions object {logic: "AND"|"OR", conditions: [{column, operator, value}]}, filter rows matching the compound condition.',
    examples: [
      'whereCompound([{age:20,city:"NYC"},{age:30,city:"LA"}], {logic:"AND",conditions:[{column:"age",operator:">",value:25},{column:"city",operator:"=",value:"LA"}]}) => [{age:30,city:"LA"}]',
    ],
    constraints: ["Support AND and OR logic", "Operators: >, <, >=, <=, =, !="],
    functionName: "whereCompound",
    starterCode: `function whereCompound(table, conditionGroup) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ age: 20, city: "NYC" }, { age: 30, city: "LA" }, { age: 35, city: "NYC" }], { logic: "AND", conditions: [{ column: "age", operator: ">", value: 25 }, { column: "city", operator: "=", value: "NYC" }] }],
        expected: [{ age: 35, city: "NYC" }],
        label: "AND condition",
      },
      {
        input: [[{ age: 20, city: "NYC" }, { age: 30, city: "LA" }], { logic: "OR", conditions: [{ column: "age", operator: "<", value: 25 }, { column: "city", operator: "=", value: "LA" }] }],
        expected: [{ age: 20, city: "NYC" }, { age: 30, city: "LA" }],
        label: "OR condition",
      },
    ],
  },
  {
    id: "sql-subquery-in",
    title: "Subquery with IN",
    difficulty: "6-intermediate-low",
    category: "SQL & Databases",
    description:
      "Simulate `SELECT * FROM t1 WHERE col1 IN (SELECT col2 FROM t2 WHERE condition)`. Given table1, table2, col1, col2, and a filter {column, operator, value} for table2, return matching rows from table1.",
    examples: [
      'subqueryIn(users, orders, "id", "userId", {column:"amount",operator:">",value:100}) => high-value users',
    ],
    constraints: ["First filter table2 by condition, extract col2 values, then filter table1 by col1 IN those values"],
    functionName: "subqueryIn",
    starterCode: `function subqueryIn(table1, table2, col1, col2, filter) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          [{ id: 1, name: "Alice" }, { id: 2, name: "Bob" }, { id: 3, name: "Carol" }],
          [{ userId: 1, amount: 200 }, { userId: 2, amount: 50 }, { userId: 1, amount: 300 }],
          "id", "userId", { column: "amount", operator: ">", value: 100 },
        ],
        expected: [{ id: 1, name: "Alice" }],
        label: "Users with orders > 100",
      },
      {
        input: [
          [{ id: 1, name: "X" }],
          [{ userId: 2, amount: 500 }],
          "id", "userId", { column: "amount", operator: ">", value: 0 },
        ],
        expected: [],
        label: "No matching users",
      },
    ],
  },
  {
    id: "sql-like-pattern",
    title: "WHERE LIKE (Pattern Matching)",
    difficulty: "6-intermediate-low",
    category: "SQL & Databases",
    description:
      'Simulate SQL LIKE pattern matching. Given a table, column, and pattern string with % (any chars) and _ (single char), return matching rows.',
    examples: [
      'whereLike([{name:"Alice"},{name:"Albert"},{name:"Bob"}], "name", "Al%") => [{name:"Alice"},{name:"Albert"}]',
    ],
    constraints: ["% matches zero or more characters", "_ matches exactly one character", "Case-sensitive"],
    functionName: "whereLike",
    starterCode: `function whereLike(table, column, pattern) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ name: "Alice" }, { name: "Albert" }, { name: "Bob" }, { name: "Alicia" }], "name", "Al%"],
        expected: [{ name: "Alice" }, { name: "Albert" }, { name: "Alicia" }],
        label: "LIKE 'Al%'",
      },
      {
        input: [[{ name: "Bob" }, { name: "Bab" }, { name: "Bcb" }], "name", "B_b"],
        expected: [{ name: "Bob" }, { name: "Bab" }, { name: "Bcb" }],
        label: "LIKE 'B_b'",
      },
      {
        input: [[{ name: "test" }, { name: "toast" }, { name: "tst" }], "name", "t%st"],
        expected: [{ name: "test" }, { name: "toast" }, { name: "tst" }],
        label: "LIKE 't%st'",
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 7-INTERMEDIATE: UNION, INTERSECT, EXCEPT, CASE WHEN
  // ═══════════════════════════════════════════════════════════
  {
    id: "sql-union",
    title: "UNION (Combine Result Sets)",
    difficulty: "7-intermediate",
    category: "SQL & Databases",
    description:
      "Given two tables with the same columns, return the union (all unique rows from both). Rows are compared by JSON serialization.",
    examples: [
      'sqlUnion([{id:1},{id:2}],[{id:2},{id:3}]) => [{id:1},{id:2},{id:3}]',
    ],
    constraints: ["Remove duplicate rows", "Order: table1 rows first, then new rows from table2"],
    functionName: "sqlUnion",
    starterCode: `function sqlUnion(table1, table2) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ id: 1 }, { id: 2 }], [{ id: 2 }, { id: 3 }]], expected: [{ id: 1 }, { id: 2 }, { id: 3 }], label: "Basic union" },
      { input: [[{ id: 1, name: "A" }], [{ id: 1, name: "A" }, { id: 2, name: "B" }]], expected: [{ id: 1, name: "A" }, { id: 2, name: "B" }], label: "Union with multi-col" },
      { input: [[], [{ id: 1 }]], expected: [{ id: 1 }], label: "Empty left" },
    ],
  },
  {
    id: "sql-intersect",
    title: "INTERSECT",
    difficulty: "7-intermediate",
    category: "SQL & Databases",
    description:
      "Given two tables, return rows that appear in both (intersection). Compare rows by JSON serialization.",
    examples: [
      'sqlIntersect([{id:1},{id:2},{id:3}],[{id:2},{id:3},{id:4}]) => [{id:2},{id:3}]',
    ],
    constraints: ["Only rows present in both tables"],
    functionName: "sqlIntersect",
    starterCode: `function sqlIntersect(table1, table2) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ id: 1 }, { id: 2 }, { id: 3 }], [{ id: 2 }, { id: 3 }, { id: 4 }]], expected: [{ id: 2 }, { id: 3 }], label: "Basic intersect" },
      { input: [[{ id: 1 }], [{ id: 2 }]], expected: [], label: "No intersection" },
    ],
  },
  {
    id: "sql-except",
    title: "EXCEPT (Set Difference)",
    difficulty: "7-intermediate",
    category: "SQL & Databases",
    description:
      "Given two tables, return rows from table1 that are NOT in table2. Compare by JSON serialization.",
    examples: [
      'sqlExcept([{id:1},{id:2},{id:3}],[{id:2}]) => [{id:1},{id:3}]',
    ],
    constraints: ["Only rows in table1 but not in table2"],
    functionName: "sqlExcept",
    starterCode: `function sqlExcept(table1, table2) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ id: 1 }, { id: 2 }, { id: 3 }], [{ id: 2 }]], expected: [{ id: 1 }, { id: 3 }], label: "Basic except" },
      { input: [[{ id: 1 }], [{ id: 1 }]], expected: [], label: "All removed" },
      { input: [[{ id: 1 }, { id: 2 }], []], expected: [{ id: 1 }, { id: 2 }], label: "Empty table2" },
    ],
  },
  {
    id: "sql-case-when",
    title: "CASE WHEN (Conditional Column)",
    difficulty: "7-intermediate",
    category: "SQL & Databases",
    description:
      'Given a table, add a new column based on CASE WHEN logic. The cases parameter is an array of {column, operator, value, then} plus a defaultVal for ELSE.',
    examples: [
      'caseWhen([{score:90},{score:60}], "grade", [{column:"score",operator:">=",value:80,then:"A"},{column:"score",operator:">=",value:60,then:"B"}], "F") adds grade column',
    ],
    constraints: ["Evaluate cases in order, use first match", "If no case matches, use defaultVal"],
    functionName: "caseWhen",
    starterCode: `function caseWhen(table, newCol, cases, defaultVal) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          [{ name: "Alice", score: 95 }, { name: "Bob", score: 72 }, { name: "Carol", score: 45 }],
          "grade",
          [{ column: "score", operator: ">=", value: 90, then: "A" }, { column: "score", operator: ">=", value: 70, then: "B" }, { column: "score", operator: ">=", value: 50, then: "C" }],
          "F",
        ],
        expected: [{ name: "Alice", score: 95, grade: "A" }, { name: "Bob", score: 72, grade: "B" }, { name: "Carol", score: 45, grade: "F" }],
        label: "Grade assignment",
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 8-INTERMEDIATE-HIGH: COALESCE, NULL handling, UNION ALL
  // ═══════════════════════════════════════════════════════════
  {
    id: "sql-coalesce",
    title: "COALESCE (First Non-Null)",
    difficulty: "8-intermediate-high",
    category: "SQL & Databases",
    description:
      "Given a table and an array of column names, add a new result column containing the first non-null/non-undefined value from those columns for each row.",
    examples: [
      'coalesce([{a:null,b:2,c:3}], ["a","b","c"], "result") => [{a:null,b:2,c:3,result:2}]',
    ],
    constraints: ["null and undefined are treated as missing", "If all columns are null/undefined, result is null"],
    functionName: "coalesce",
    starterCode: `function coalesce(table, columns, resultCol) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ a: null, b: 2, c: 3 }, { a: 1, b: null, c: 3 }, { a: null, b: null, c: null }], ["a", "b", "c"], "result"],
        expected: [{ a: null, b: 2, c: 3, result: 2 }, { a: 1, b: null, c: 3, result: 1 }, { a: null, b: null, c: null, result: null }],
        label: "Coalesce columns",
      },
    ],
  },
  {
    id: "sql-null-safe-equal",
    title: "IS NULL / IS NOT NULL",
    difficulty: "8-intermediate-high",
    category: "SQL & Databases",
    description:
      'Given a table, a column, and a check ("IS NULL" or "IS NOT NULL"), return matching rows.',
    examples: [
      'nullCheck([{id:1,name:null},{id:2,name:"Bob"}], "name", "IS NULL") => [{id:1,name:null}]',
    ],
    constraints: ["Both null and undefined count as NULL"],
    functionName: "nullCheck",
    starterCode: `function nullCheck(table, column, check) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ id: 1, name: null }, { id: 2, name: "Bob" }, { id: 3 }], "name", "IS NULL"],
        expected: [{ id: 1, name: null }, { id: 3 }],
        label: "IS NULL",
      },
      {
        input: [[{ id: 1, name: null }, { id: 2, name: "Bob" }], "name", "IS NOT NULL"],
        expected: [{ id: 2, name: "Bob" }],
        label: "IS NOT NULL",
      },
    ],
  },
  {
    id: "sql-union-all",
    title: "UNION ALL (Keep Duplicates)",
    difficulty: "8-intermediate-high",
    category: "SQL & Databases",
    description:
      "Given two tables, return all rows from both tables concatenated, keeping duplicates.",
    examples: [
      'unionAll([{id:1},{id:2}],[{id:2},{id:3}]) => [{id:1},{id:2},{id:2},{id:3}]',
    ],
    constraints: ["Simply concatenate both tables"],
    functionName: "unionAll",
    starterCode: `function unionAll(table1, table2) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ id: 1 }, { id: 2 }], [{ id: 2 }, { id: 3 }]], expected: [{ id: 1 }, { id: 2 }, { id: 2 }, { id: 3 }], label: "Union all" },
      { input: [[], [{ id: 1 }]], expected: [{ id: 1 }], label: "Empty first" },
    ],
  },
  {
    id: "sql-full-outer-join",
    title: "FULL OUTER JOIN",
    difficulty: "8-intermediate-high",
    category: "SQL & Databases",
    description:
      "Implement FULL OUTER JOIN: return all rows from both tables. Matched rows are merged; unmatched rows have null for missing columns.",
    examples: [
      'fullOuterJoin([{id:1,name:"A"}],[{userId:2,score:80}],"id","userId") includes both with nulls',
    ],
    constraints: ["All rows from both tables must appear", "Null-fill unmatched columns"],
    functionName: "fullOuterJoin",
    starterCode: `function fullOuterJoin(table1, table2, col1, col2) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          [{ id: 1, name: "Alice" }, { id: 2, name: "Bob" }],
          [{ userId: 2, score: 80 }, { userId: 3, score: 70 }],
          "id", "userId",
        ],
        expected: [
          { id: 1, name: "Alice", userId: null, score: null },
          { id: 2, name: "Bob", userId: 2, score: 80 },
          { id: null, name: null, userId: 3, score: 70 },
        ],
        label: "Full outer join",
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 9-ADVANCED-LOW: Window functions (ROW_NUMBER, RANK)
  // ═══════════════════════════════════════════════════════════
  {
    id: "sql-row-number",
    title: "ROW_NUMBER() Window Function",
    difficulty: "9-advanced-low",
    category: "SQL & Databases",
    description:
      'Given a table, an order column, and direction, add a "row_number" column with sequential numbering based on the sort order.',
    examples: [
      'rowNumber([{name:"B",score:80},{name:"A",score:90}], "score", "DESC") => [{name:"A",score:90,row_number:1},{name:"B",score:80,row_number:2}]',
    ],
    constraints: ["Sort first, then assign row numbers starting from 1"],
    functionName: "rowNumber",
    starterCode: `function rowNumber(table, orderCol, direction) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ name: "B", score: 80 }, { name: "A", score: 90 }, { name: "C", score: 70 }], "score", "DESC"],
        expected: [{ name: "A", score: 90, row_number: 1 }, { name: "B", score: 80, row_number: 2 }, { name: "C", score: 70, row_number: 3 }],
        label: "ROW_NUMBER by score DESC",
      },
      {
        input: [[{ name: "Z", val: 1 }, { name: "A", val: 2 }], "val", "ASC"],
        expected: [{ name: "Z", val: 1, row_number: 1 }, { name: "A", val: 2, row_number: 2 }],
        label: "ROW_NUMBER by val ASC",
      },
    ],
  },
  {
    id: "sql-rank",
    title: "RANK() Window Function",
    difficulty: "9-advanced-low",
    category: "SQL & Databases",
    description:
      'Given a table and an order column (DESC), add a "rank" column. Equal values get the same rank, and the next rank skips (e.g., 1,1,3).',
    examples: [
      'rank([{name:"A",score:90},{name:"B",score:90},{name:"C",score:80}], "score") => [{name:"A",score:90,rank:1},{name:"B",score:90,rank:1},{name:"C",score:80,rank:3}]',
    ],
    constraints: ["Sort descending by orderCol", "Ties get same rank, next rank skips"],
    functionName: "sqlRank",
    starterCode: `function sqlRank(table, orderCol) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ name: "A", score: 90 }, { name: "B", score: 90 }, { name: "C", score: 80 }, { name: "D", score: 70 }], "score"],
        expected: [{ name: "A", score: 90, rank: 1 }, { name: "B", score: 90, rank: 1 }, { name: "C", score: 80, rank: 3 }, { name: "D", score: 70, rank: 4 }],
        label: "RANK with ties",
      },
    ],
  },
  {
    id: "sql-dense-rank",
    title: "DENSE_RANK() Window Function",
    difficulty: "9-advanced-low",
    category: "SQL & Databases",
    description:
      'Like RANK, but the next rank after a tie does NOT skip. Add a "dense_rank" column.',
    examples: [
      'denseRank([{name:"A",score:90},{name:"B",score:90},{name:"C",score:80}], "score") => ranks are 1,1,2',
    ],
    constraints: ["Sort descending", "No gaps in ranking"],
    functionName: "denseRank",
    starterCode: `function denseRank(table, orderCol) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ name: "A", score: 90 }, { name: "B", score: 90 }, { name: "C", score: 80 }, { name: "D", score: 70 }], "score"],
        expected: [{ name: "A", score: 90, dense_rank: 1 }, { name: "B", score: 90, dense_rank: 1 }, { name: "C", score: 80, dense_rank: 2 }, { name: "D", score: 70, dense_rank: 3 }],
        label: "DENSE_RANK with ties",
      },
    ],
  },
  {
    id: "sql-lag-lead",
    title: "LAG / LEAD Window Functions",
    difficulty: "9-advanced-low",
    category: "SQL & Databases",
    description:
      'Given a table sorted by an order column, a value column, and a function type ("LAG" or "LEAD"), add a column with the previous (LAG) or next (LEAD) row\'s value. Use null for out-of-bounds.',
    examples: [
      'lagLead([{day:1,val:10},{day:2,val:20},{day:3,val:30}], "day", "val", "LAG") => adds prev_val: [null,10,20]',
    ],
    constraints: ["Sort by order column ASC first", "LAG looks backward, LEAD looks forward", "Use null for missing values"],
    functionName: "lagLead",
    starterCode: `function lagLead(table, orderCol, valCol, funcType) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ day: 1, val: 10 }, { day: 2, val: 20 }, { day: 3, val: 30 }], "day", "val", "LAG"],
        expected: [{ day: 1, val: 10, result: null }, { day: 2, val: 20, result: 10 }, { day: 3, val: 30, result: 20 }],
        label: "LAG function",
      },
      {
        input: [[{ day: 1, val: 10 }, { day: 2, val: 20 }, { day: 3, val: 30 }], "day", "val", "LEAD"],
        expected: [{ day: 1, val: 10, result: 20 }, { day: 2, val: 20, result: 30 }, { day: 3, val: 30, result: null }],
        label: "LEAD function",
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 10-ADVANCED: PARTITION BY with window functions
  // ═══════════════════════════════════════════════════════════
  {
    id: "sql-partition-row-number",
    title: "ROW_NUMBER() OVER (PARTITION BY)",
    difficulty: "10-advanced",
    category: "SQL & Databases",
    description:
      'Assign row numbers within each partition. Given a table, a partition column, and an order column, add "row_num" resetting for each partition group.',
    examples: [
      'partitionRowNumber(employees, "dept", "salary") => row numbers reset per department',
    ],
    constraints: ["Sort within each partition by orderCol DESC", "Row numbers reset to 1 for each partition"],
    functionName: "partitionRowNumber",
    starterCode: `function partitionRowNumber(table, partCol, orderCol) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          [{ dept: "A", name: "X", salary: 100 }, { dept: "A", name: "Y", salary: 200 }, { dept: "B", name: "Z", salary: 150 }, { dept: "B", name: "W", salary: 300 }],
          "dept", "salary",
        ],
        expected: [
          { dept: "A", name: "Y", salary: 200, row_num: 1 }, { dept: "A", name: "X", salary: 100, row_num: 2 },
          { dept: "B", name: "W", salary: 300, row_num: 1 }, { dept: "B", name: "Z", salary: 150, row_num: 2 },
        ],
        label: "Partition row number",
      },
    ],
  },
  {
    id: "sql-running-total",
    title: "Running Total (SUM OVER)",
    difficulty: "10-advanced",
    category: "SQL & Databases",
    description:
      "Given a table and an order column and value column, compute a running total sorted by the order column. Add a 'running_total' column.",
    examples: [
      'runningTotal([{day:1,sales:10},{day:2,sales:20},{day:3,sales:15}], "day", "sales") => running_totals: [10,30,45]',
    ],
    constraints: ["Sort by orderCol ASC", "Running total accumulates the value column"],
    functionName: "runningTotal",
    starterCode: `function runningTotal(table, orderCol, valCol) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ day: 1, sales: 10 }, { day: 2, sales: 20 }, { day: 3, sales: 15 }], "day", "sales"],
        expected: [{ day: 1, sales: 10, running_total: 10 }, { day: 2, sales: 20, running_total: 30 }, { day: 3, sales: 15, running_total: 45 }],
        label: "Running total",
      },
    ],
  },
  {
    id: "sql-ntile",
    title: "NTILE() Window Function",
    difficulty: "10-advanced",
    category: "SQL & Databases",
    description:
      'Given a table, an order column (DESC), and a number of buckets n, assign each row to a bucket (1..n). Distribute as evenly as possible, with larger groups first.',
    examples: [
      'ntile([{name:"A",score:90},{name:"B",score:80},{name:"C",score:70},{name:"D",score:60}], "score", 2) => buckets [1,1,2,2]',
    ],
    constraints: ["Sort descending first", "If rows don't divide evenly, first buckets get the extra rows"],
    functionName: "ntile",
    starterCode: `function ntile(table, orderCol, n) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          [{ name: "A", score: 90 }, { name: "B", score: 80 }, { name: "C", score: 70 }, { name: "D", score: 60 }, { name: "E", score: 50 }],
          "score", 3,
        ],
        expected: [
          { name: "A", score: 90, bucket: 1 }, { name: "B", score: 80, bucket: 1 },
          { name: "C", score: 70, bucket: 2 }, { name: "D", score: 60, bucket: 2 },
          { name: "E", score: 50, bucket: 3 },
        ],
        label: "NTILE 3 buckets",
      },
    ],
  },
  {
    id: "sql-moving-average",
    title: "Moving Average (Window Frame)",
    difficulty: "10-advanced",
    category: "SQL & Databases",
    description:
      "Given a table sorted by an order column, a value column, and a window size k, compute the moving average over the last k rows (including current) for each row. Add 'moving_avg' column.",
    examples: [
      'movingAvg([{day:1,val:10},{day:2,val:20},{day:3,val:30}], "day", "val", 2) => [10, 15, 25]',
    ],
    constraints: ["For rows with fewer than k preceding rows, average all available rows", "Sort by orderCol ASC"],
    functionName: "movingAvg",
    starterCode: `function movingAvg(table, orderCol, valCol, k) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ day: 1, val: 10 }, { day: 2, val: 20 }, { day: 3, val: 30 }, { day: 4, val: 40 }], "day", "val", 3],
        expected: [
          { day: 1, val: 10, moving_avg: 10 },
          { day: 2, val: 20, moving_avg: 15 },
          { day: 3, val: 30, moving_avg: 20 },
          { day: 4, val: 40, moving_avg: 30 },
        ],
        label: "Moving avg window 3",
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 11-ADVANCED-HIGH: CTEs, self-joins
  // ═══════════════════════════════════════════════════════════
  {
    id: "sql-cte-simulation",
    title: "CTE (Common Table Expression) Simulation",
    difficulty: "11-advanced-high",
    category: "SQL & Databases",
    description:
      'Simulate a CTE pipeline. Given a table and an array of steps, each step is a function name and args. Steps: "filter" {column, operator, value}, "select" {columns: [...]}, "sort" {column, direction}. Apply them in sequence.',
    examples: [
      'ctePipeline(data, [{type:"filter",column:"age",operator:">",value:25},{type:"select",columns:["name"]}])',
    ],
    constraints: ["Apply steps in order", "Each step transforms the result of the previous"],
    functionName: "ctePipeline",
    starterCode: `function ctePipeline(table, steps) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          [{ id: 1, name: "Alice", age: 30 }, { id: 2, name: "Bob", age: 20 }, { id: 3, name: "Carol", age: 35 }],
          [{ type: "filter", column: "age", operator: ">", value: 25 }, { type: "select", columns: ["name", "age"] }, { type: "sort", column: "age", direction: "ASC" }],
        ],
        expected: [{ name: "Alice", age: 30 }, { name: "Carol", age: 35 }],
        label: "Filter then select then sort",
      },
      {
        input: [
          [{ id: 1, val: 10 }, { id: 2, val: 20 }, { id: 3, val: 5 }],
          [{ type: "sort", column: "val", direction: "DESC" }, { type: "filter", column: "val", operator: ">=", value: 10 }],
        ],
        expected: [{ id: 2, val: 20 }, { id: 1, val: 10 }],
        label: "Sort then filter",
      },
    ],
  },
  {
    id: "sql-self-join",
    title: "Self-Join (Employee → Manager)",
    difficulty: "11-advanced-high",
    category: "SQL & Databases",
    description:
      "Given an employees table with {id, name, managerId}, perform a self-join to produce rows with {employeeName, managerName}. Employees with null managerId should have managerName as null.",
    examples: [
      'selfJoin([{id:1,name:"Boss",managerId:null},{id:2,name:"Worker",managerId:1}]) => [{employeeName:"Boss",managerName:null},{employeeName:"Worker",managerName:"Boss"}]',
    ],
    constraints: ["Left join employees on managerId = id", "Return employeeName and managerName"],
    functionName: "selfJoinEmployees",
    starterCode: `function selfJoinEmployees(employees) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ id: 1, name: "Alice", managerId: null }, { id: 2, name: "Bob", managerId: 1 }, { id: 3, name: "Carol", managerId: 1 }, { id: 4, name: "Dave", managerId: 2 }]],
        expected: [{ employeeName: "Alice", managerName: null }, { employeeName: "Bob", managerName: "Alice" }, { employeeName: "Carol", managerName: "Alice" }, { employeeName: "Dave", managerName: "Bob" }],
        label: "Employee-Manager self-join",
      },
    ],
  },
  {
    id: "sql-recursive-hierarchy",
    title: "Recursive CTE (Org Hierarchy)",
    difficulty: "11-advanced-high",
    category: "SQL & Databases",
    description:
      "Given an org table {id, name, parentId} and a root id, return all descendants (including root) with their depth level (root = 0).",
    examples: [
      'orgHierarchy([{id:1,name:"CEO",parentId:null},{id:2,name:"VP",parentId:1},{id:3,name:"Mgr",parentId:2}], 1) => [{id:1,name:"CEO",depth:0},{id:2,name:"VP",depth:1},{id:3,name:"Mgr",depth:2}]',
    ],
    constraints: ["BFS or DFS traversal", "Return in BFS order (level by level)"],
    functionName: "orgHierarchy",
    starterCode: `function orgHierarchy(table, rootId) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          [{ id: 1, name: "CEO", parentId: null }, { id: 2, name: "VP1", parentId: 1 }, { id: 3, name: "VP2", parentId: 1 }, { id: 4, name: "Mgr", parentId: 2 }, { id: 5, name: "Dev", parentId: 4 }],
          1,
        ],
        expected: [
          { id: 1, name: "CEO", depth: 0 },
          { id: 2, name: "VP1", depth: 1 },
          { id: 3, name: "VP2", depth: 1 },
          { id: 4, name: "Mgr", depth: 2 },
          { id: 5, name: "Dev", depth: 3 },
        ],
        label: "Full org hierarchy",
      },
      {
        input: [
          [{ id: 1, name: "A", parentId: null }, { id: 2, name: "B", parentId: 1 }, { id: 3, name: "C", parentId: 1 }],
          2,
        ],
        expected: [{ id: 2, name: "B", depth: 0 }],
        label: "Subtree from node 2",
      },
    ],
  },
  {
    id: "sql-pivot",
    title: "PIVOT Table",
    difficulty: "11-advanced-high",
    category: "SQL & Databases",
    description:
      "Given a table with {row, col, val}, pivot it so each unique 'col' value becomes a column. Group by 'row'. Use null for missing combinations.",
    examples: [
      'pivot([{row:"Alice",col:"Math",val:90},{row:"Alice",col:"Eng",val:85},{row:"Bob",col:"Math",val:70}]) => [{row:"Alice",Math:90,Eng:85},{row:"Bob",Math:70,Eng:null}]',
    ],
    constraints: ["Preserve row order of first appearance", "Columns ordered by first appearance"],
    functionName: "pivot",
    starterCode: `function pivot(table) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ row: "Alice", col: "Math", val: 90 }, { row: "Alice", col: "Eng", val: 85 }, { row: "Bob", col: "Math", val: 70 }, { row: "Bob", col: "Sci", val: 95 }]],
        expected: [{ row: "Alice", Math: 90, Eng: 85, Sci: null }, { row: "Bob", Math: 70, Eng: null, Sci: 95 }],
        label: "Pivot scores",
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 12-EXPERT-LOW: Unpivot, cross join, advanced grouping
  // ═══════════════════════════════════════════════════════════
  {
    id: "sql-unpivot",
    title: "UNPIVOT Table",
    difficulty: "12-expert-low",
    category: "SQL & Databases",
    description:
      "Given a pivoted table and an array of value columns, unpivot them into rows with {row, col, val} format. The remaining columns are kept as identifiers.",
    examples: [
      'unpivot([{name:"Alice",Math:90,Eng:85}], ["Math","Eng"]) => [{name:"Alice",col:"Math",val:90},{name:"Alice",col:"Eng",val:85}]',
    ],
    constraints: ["Each value column becomes a separate row", "Skip null values"],
    functionName: "unpivot",
    starterCode: `function unpivot(table, valueCols) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ name: "Alice", Math: 90, Eng: 85 }, { name: "Bob", Math: 70, Eng: null }], ["Math", "Eng"]],
        expected: [{ name: "Alice", col: "Math", val: 90 }, { name: "Alice", col: "Eng", val: 85 }, { name: "Bob", col: "Math", val: 70 }],
        label: "Unpivot scores",
      },
    ],
  },
  {
    id: "sql-cross-join",
    title: "CROSS JOIN (Cartesian Product)",
    difficulty: "12-expert-low",
    category: "SQL & Databases",
    description:
      "Given two tables, return the cross join (every combination of rows from both tables).",
    examples: [
      'crossJoin([{color:"red"},{color:"blue"}],[{size:"S"},{size:"M"}]) => 4 rows',
    ],
    constraints: ["Result has t1.length * t2.length rows"],
    functionName: "crossJoin",
    starterCode: `function crossJoin(table1, table2) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ color: "red" }, { color: "blue" }], [{ size: "S" }, { size: "M" }]],
        expected: [{ color: "red", size: "S" }, { color: "red", size: "M" }, { color: "blue", size: "S" }, { color: "blue", size: "M" }],
        label: "Cross join colors × sizes",
      },
      {
        input: [[{ a: 1 }], [{ b: 1 }, { b: 2 }, { b: 3 }]],
        expected: [{ a: 1, b: 1 }, { a: 1, b: 2 }, { a: 1, b: 3 }],
        label: "1 × 3 cross join",
      },
    ],
  },
  {
    id: "sql-grouping-sets",
    title: "GROUPING SETS Simulation",
    difficulty: "12-expert-low",
    category: "SQL & Databases",
    description:
      "Simulate GROUPING SETS. Given a table, a value column, and an array of grouping sets (each is an array of column names), produce aggregated results for each grouping set with count and sum.",
    examples: [
      'groupingSets(data, "sales", [["region"],["product"],[]]) produces totals by region, by product, and grand total',
    ],
    constraints: ["Each grouping set produces its own group of rows", "Empty grouping set [] = grand total", "Non-grouped columns should be null in the result"],
    functionName: "groupingSets",
    starterCode: `function groupingSets(table, valCol, sets) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          [{ region: "East", product: "A", sales: 100 }, { region: "East", product: "B", sales: 200 }, { region: "West", product: "A", sales: 150 }],
          "sales",
          [["region"], []],
        ],
        expected: [
          { region: "East", count: 2, sum: 300 },
          { region: "West", count: 1, sum: 150 },
          { region: null, count: 3, sum: 450 },
        ],
        label: "Group by region + grand total",
      },
    ],
  },
  {
    id: "sql-median",
    title: "MEDIAN Aggregate (PERCENTILE_CONT)",
    difficulty: "12-expert-low",
    category: "SQL & Databases",
    description:
      "Given a table and a numeric column, compute the median. For even-length data, return the average of the two middle values.",
    examples: [
      'median([{val:1},{val:3},{val:5}], "val") => 3',
      'median([{val:1},{val:2},{val:3},{val:4}], "val") => 2.5',
    ],
    constraints: ["Sort values ascending", "Return average of two middle for even count"],
    functionName: "median",
    starterCode: `function median(table, column) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ val: 3 }, { val: 1 }, { val: 5 }], "val"], expected: 3, label: "Odd count" },
      { input: [[{ val: 1 }, { val: 2 }, { val: 3 }, { val: 4 }], "val"], expected: 2.5, label: "Even count" },
      { input: [[{ val: 42 }], "val"], expected: 42, label: "Single value" },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 13-EXPERT: Index simulation, B-tree lookup
  // ═══════════════════════════════════════════════════════════
  {
    id: "sql-btree-index",
    title: "B-Tree Index Simulation",
    difficulty: "13-expert",
    category: "SQL & Databases",
    description:
      "Implement a simplified B-tree index. Given a table and an indexed column, build an index (sorted array of {value, rowIndex} pairs). Then implement lookup(value) that returns matching rows using binary search instead of full scan.",
    examples: [
      'btreeIndex([{id:3,name:"C"},{id:1,name:"A"},{id:2,name:"B"}], "id").lookup(2) => [{id:2,name:"B"}]',
    ],
    constraints: ["Build sorted index on construction", "lookup must use binary search (O(log n))", "Return array of matching rows"],
    functionName: "btreeIndex",
    starterCode: `function btreeIndex(table, column) {\n  // Return an object with a lookup(value) method\n  // Build a sorted index for efficient searching\n}`,
    testCases: [
      {
        input: [[{ id: 3, name: "C" }, { id: 1, name: "A" }, { id: 5, name: "E" }, { id: 2, name: "B" }, { id: 4, name: "D" }], "id", 3],
        expected: [{ id: 3, name: "C" }],
        label: "Lookup id=3",
      },
      {
        input: [[{ id: 1, name: "A" }, { id: 1, name: "A2" }, { id: 2, name: "B" }], "id", 1],
        expected: [{ id: 1, name: "A" }, { id: 1, name: "A2" }],
        label: "Lookup duplicate key",
      },
      {
        input: [[{ id: 1, name: "A" }], "id", 99],
        expected: [],
        label: "Key not found",
      },
    ],
    solution: `function btreeIndex(table, column, searchVal) {
  const index = table.map((row, i) => ({ value: row[column], idx: i })).sort((a, b) => a.value < b.value ? -1 : a.value > b.value ? 1 : 0);
  // Binary search
  let lo = 0, hi = index.length - 1, found = -1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (index[mid].value === searchVal) { found = mid; break; }
    else if (index[mid].value < searchVal) lo = mid + 1;
    else hi = mid - 1;
  }
  if (found === -1) return [];
  let start = found, end = found;
  while (start > 0 && index[start - 1].value === searchVal) start--;
  while (end < index.length - 1 && index[end + 1].value === searchVal) end++;
  return index.slice(start, end + 1).map(e => table[e.idx]);
}`,
  },
  {
    id: "sql-range-index",
    title: "Range Query on Index",
    difficulty: "13-expert",
    category: "SQL & Databases",
    description:
      "Given a table, a column, and a range [min, max] (inclusive), return all rows whose column value falls within the range. Implement using a sorted index with binary search for the bounds.",
    examples: [
      'rangeQuery([{id:1,val:10},{id:2,val:20},{id:3,val:30},{id:4,val:40}], "val", 15, 35) => [{id:2,val:20},{id:3,val:30}]',
    ],
    constraints: ["Build a sorted index", "Use binary search to find range bounds"],
    functionName: "rangeQuery",
    starterCode: `function rangeQuery(table, column, min, max) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ id: 1, val: 10 }, { id: 2, val: 20 }, { id: 3, val: 30 }, { id: 4, val: 40 }, { id: 5, val: 50 }], "val", 20, 40],
        expected: [{ id: 2, val: 20 }, { id: 3, val: 30 }, { id: 4, val: 40 }],
        label: "Range 20-40",
      },
      {
        input: [[{ id: 1, val: 5 }, { id: 2, val: 15 }], "val", 10, 20],
        expected: [{ id: 2, val: 15 }],
        label: "Partial range",
      },
      {
        input: [[{ id: 1, val: 5 }], "val", 10, 20],
        expected: [],
        label: "No matches in range",
      },
    ],
  },
  {
    id: "sql-explain-plan",
    title: "Query Execution Plan",
    difficulty: "13-expert",
    category: "SQL & Databases",
    description:
      'Given a query description object {from, where, join, orderBy, limit}, produce an execution plan as an array of step strings in the optimal order. Steps: "SCAN table", "FILTER condition", "JOIN table2", "SORT column", "LIMIT n".',
    examples: [
      'explainPlan({from:"users",where:{column:"age",operator:">",value:18},orderBy:"name",limit:10}) => ["SCAN users","FILTER age > 18","SORT name","LIMIT 10"]',
    ],
    constraints: ["Order: SCAN → JOIN → FILTER → SORT → LIMIT", "Only include steps that are present in the query"],
    functionName: "explainPlan",
    starterCode: `function explainPlan(query) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{ from: "users", where: { column: "age", operator: ">", value: 18 }, orderBy: "name", limit: 10 }],
        expected: ["SCAN users", "FILTER age > 18", "SORT name", "LIMIT 10"],
        label: "Full plan",
      },
      {
        input: [{ from: "orders", limit: 5 }],
        expected: ["SCAN orders", "LIMIT 5"],
        label: "Simple scan + limit",
      },
      {
        input: [{ from: "products", join: "categories", where: { column: "price", operator: "<", value: 100 } }],
        expected: ["SCAN products", "JOIN categories", "FILTER price < 100"],
        label: "Join + filter",
      },
    ],
  },
  {
    id: "sql-query-cost",
    title: "Query Cost Estimation",
    difficulty: "13-expert",
    category: "SQL & Databases",
    description:
      "Estimate the cost of a query. Given table sizes and operations, compute total estimated row operations. Full scan = tableSize, filtered scan = tableSize (scan) + matchCount (output), join = t1Size * t2Size (nested loop), indexed lookup = log2(tableSize).",
    examples: [
      'queryCost({scan:1000, filter:0.5}) => {scanCost:1000, filterCost:500, totalCost:1500}',
    ],
    constraints: ["Round costs to nearest integer", "Use Math.ceil for log2"],
    functionName: "queryCost",
    starterCode: `function queryCost(params) {\n  // params: { scan: tableSize, filter?: selectivity(0-1), join?: table2Size, index?: boolean }\n}`,
    testCases: [
      {
        input: [{ scan: 1000, filter: 0.1 }],
        expected: { scanCost: 1000, filterCost: 100, totalCost: 1100 },
        label: "Scan + filter",
      },
      {
        input: [{ scan: 1000, join: 500 }],
        expected: { scanCost: 1000, joinCost: 500000, totalCost: 501000 },
        label: "Nested loop join cost",
      },
      {
        input: [{ scan: 1024, index: true }],
        expected: { scanCost: 10, totalCost: 10 },
        label: "Index lookup log2(1024)",
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 14-EXPERT-HIGH: Query optimization, multi-column index
  // ═══════════════════════════════════════════════════════════
  {
    id: "sql-optimize-join-order",
    title: "Optimize JOIN Order",
    difficulty: "14-expert-high",
    category: "SQL & Databases",
    description:
      "Given an array of tables with their sizes [{name, size}] and join pairs, determine the optimal join order to minimize total nested-loop join cost. Use greedy: always join the two smallest tables first.",
    examples: [
      'optimizeJoinOrder([{name:"A",size:100},{name:"B",size:10},{name:"C",size:50}]) => ["B","C","A"]',
    ],
    constraints: ["Greedy: join two smallest first, result size = size1 * selectivity (0.1)", "Return ordered table names"],
    functionName: "optimizeJoinOrder",
    starterCode: `function optimizeJoinOrder(tables) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ name: "A", size: 100 }, { name: "B", size: 10 }, { name: "C", size: 50 }]],
        expected: ["B", "C", "A"],
        label: "Three table join order",
      },
      {
        input: [[{ name: "X", size: 5 }, { name: "Y", size: 5 }]],
        expected: ["X", "Y"],
        label: "Two equal tables",
      },
    ],
  },
  {
    id: "sql-composite-index",
    title: "Composite Index Lookup",
    difficulty: "14-expert-high",
    category: "SQL & Databases",
    description:
      "Given a table and a composite index (array of column names), build a composite key index and implement lookup that matches a prefix of the index columns. E.g., index on [a, b, c] can efficiently query (a), (a,b), or (a,b,c).",
    examples: [
      'compositeIndex(data, ["dept","role"]).lookup({dept:"Eng"}) => all Eng dept rows',
    ],
    constraints: ["Build composite key as joined string", "Prefix matching: only provided columns filter"],
    functionName: "compositeIndex",
    starterCode: `function compositeIndex(table, indexCols, queryObj) {\n  // Return matching rows using composite index logic\n}`,
    testCases: [
      {
        input: [
          [{ dept: "Eng", role: "Dev", name: "A" }, { dept: "Eng", role: "QA", name: "B" }, { dept: "HR", role: "Dev", name: "C" }],
          ["dept", "role"],
          { dept: "Eng" },
        ],
        expected: [{ dept: "Eng", role: "Dev", name: "A" }, { dept: "Eng", role: "QA", name: "B" }],
        label: "Prefix lookup dept=Eng",
      },
      {
        input: [
          [{ dept: "Eng", role: "Dev", name: "A" }, { dept: "Eng", role: "QA", name: "B" }],
          ["dept", "role"],
          { dept: "Eng", role: "QA" },
        ],
        expected: [{ dept: "Eng", role: "QA", name: "B" }],
        label: "Full composite lookup",
      },
    ],
  },
  {
    id: "sql-hash-join",
    title: "Hash Join Implementation",
    difficulty: "14-expert-high",
    category: "SQL & Databases",
    description:
      "Implement a hash join algorithm. Build a hash map from the smaller table on the join column, then probe with the larger table. Return matched pairs merged.",
    examples: [
      'hashJoin(smallTable, largeTable, "id", "userId") => merged rows',
    ],
    constraints: ["Build hash on the smaller table", "O(n + m) time complexity"],
    functionName: "hashJoin",
    starterCode: `function hashJoin(table1, table2, col1, col2) {\n  // Your code here - use hash map for efficiency\n}`,
    testCases: [
      {
        input: [
          [{ id: 1, name: "Alice" }, { id: 2, name: "Bob" }],
          [{ userId: 2, order: "X" }, { userId: 1, order: "Y" }, { userId: 1, order: "Z" }],
          "id", "userId",
        ],
        expected: [
          { id: 1, name: "Alice", userId: 1, order: "Y" },
          { id: 1, name: "Alice", userId: 1, order: "Z" },
          { id: 2, name: "Bob", userId: 2, order: "X" },
        ],
        label: "Hash join with multiple matches",
      },
    ],
  },
  {
    id: "sql-merge-sort-join",
    title: "Sort-Merge Join",
    difficulty: "14-expert-high",
    category: "SQL & Databases",
    description:
      "Implement sort-merge join. Sort both tables by their join columns, then merge with two pointers. Return inner join result.",
    examples: [
      'sortMergeJoin(t1, t2, "id", "userId") => merged matched rows',
    ],
    constraints: ["Sort both tables first", "Use two-pointer merge technique"],
    functionName: "sortMergeJoin",
    starterCode: `function sortMergeJoin(table1, table2, col1, col2) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          [{ id: 3, name: "C" }, { id: 1, name: "A" }, { id: 2, name: "B" }],
          [{ userId: 2, val: 20 }, { userId: 1, val: 10 }],
          "id", "userId",
        ],
        expected: [
          { id: 1, name: "A", userId: 1, val: 10 },
          { id: 2, name: "B", userId: 2, val: 20 },
        ],
        label: "Sort-merge join",
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 15-MASTER-LOW: Transaction simulation (ACID)
  // ═══════════════════════════════════════════════════════════
  {
    id: "sql-transaction-basic",
    title: "Transaction Simulation (COMMIT/ROLLBACK)",
    difficulty: "15-master-low",
    category: "SQL & Databases",
    description:
      'Simulate transactions on a table. Given a table and an array of operations [{type: "INSERT"|"UPDATE"|"DELETE", ...data}, {type: "COMMIT"}, {type: "ROLLBACK"}], apply operations and handle commit/rollback.',
    examples: [
      'transaction([{id:1,val:10}], ops) => final table state after applying ops with commit/rollback',
    ],
    constraints: [
      "INSERT: {type:'INSERT', row:{...}}",
      "UPDATE: {type:'UPDATE', where:{column,value}, set:{column,value}}",
      "DELETE: {type:'DELETE', where:{column,value}}",
      "COMMIT: save changes permanently",
      "ROLLBACK: undo all changes since last commit",
    ],
    functionName: "transaction",
    starterCode: `function transaction(table, operations) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          [{ id: 1, val: 10 }, { id: 2, val: 20 }],
          [
            { type: "UPDATE", where: { column: "id", value: 1 }, set: { column: "val", value: 99 } },
            { type: "COMMIT" },
          ],
        ],
        expected: [{ id: 1, val: 99 }, { id: 2, val: 20 }],
        label: "Update + commit",
      },
      {
        input: [
          [{ id: 1, val: 10 }],
          [
            { type: "INSERT", row: { id: 2, val: 20 } },
            { type: "ROLLBACK" },
          ],
        ],
        expected: [{ id: 1, val: 10 }],
        label: "Insert + rollback",
      },
      {
        input: [
          [{ id: 1, val: 10 }, { id: 2, val: 20 }],
          [
            { type: "DELETE", where: { column: "id", value: 2 } },
            { type: "COMMIT" },
            { type: "INSERT", row: { id: 3, val: 30 } },
            { type: "ROLLBACK" },
          ],
        ],
        expected: [{ id: 1, val: 10 }],
        label: "Delete+commit then insert+rollback",
      },
    ],
  },
  {
    id: "sql-isolation-read-committed",
    title: "Isolation Level: Read Committed",
    difficulty: "15-master-low",
    category: "SQL & Databases",
    description:
      "Simulate two concurrent transactions with Read Committed isolation. Given a table and two transaction logs (arrays of ops), transaction 2 should only see committed data from transaction 1. Return the reads seen by transaction 2.",
    examples: [
      'readCommitted(table, tx1Ops, tx2Reads) => what tx2 sees at each read point',
    ],
    constraints: [
      "tx1 operations are timestamped (order matters)",
      "tx2 reads at specific points - sees only committed data",
      "Before tx1 commits, tx2 sees original data",
    ],
    functionName: "readCommitted",
    starterCode: `function readCommitted(table, tx1Ops, tx2ReadPoints) {\n  // tx1Ops: [{time, type, ...}] - includes COMMIT\n  // tx2ReadPoints: [{time, column, value}] - reads at specific times\n  // Return array of what tx2 sees at each read point\n}`,
    testCases: [
      {
        input: [
          [{ id: 1, val: 10 }],
          [
            { time: 1, type: "UPDATE", where: { column: "id", value: 1 }, set: { column: "val", value: 99 } },
            { time: 3, type: "COMMIT" },
          ],
          [
            { time: 2, column: "id", value: 1 },
            { time: 4, column: "id", value: 1 },
          ],
        ],
        expected: [{ id: 1, val: 10 }, { id: 1, val: 99 }],
        label: "Read before and after commit",
      },
    ],
  },
  {
    id: "sql-write-ahead-log",
    title: "Write-Ahead Log (WAL)",
    difficulty: "15-master-low",
    category: "SQL & Databases",
    description:
      "Implement a write-ahead log. Given operations, write each to a log before applying. Support crash recovery: given a log and a crash point, recover the table to the last committed state.",
    examples: [
      'walRecover(initialTable, log, crashAfterStep) => recovered table state',
    ],
    constraints: ["Log entries: {lsn, type, data, committed: bool}", "Recovery: replay only committed operations from the log"],
    functionName: "walRecover",
    starterCode: `function walRecover(table, operations, crashAfterStep) {\n  // Build WAL, simulate crash, recover\n}`,
    testCases: [
      {
        input: [
          [{ id: 1, val: 10 }],
          [
            { type: "UPDATE", where: { column: "id", value: 1 }, set: { column: "val", value: 20 } },
            { type: "COMMIT" },
            { type: "UPDATE", where: { column: "id", value: 1 }, set: { column: "val", value: 30 } },
          ],
          3,
        ],
        expected: [{ id: 1, val: 20 }],
        label: "Recover to last commit after crash",
      },
      {
        input: [
          [{ id: 1, val: 10 }],
          [
            { type: "UPDATE", where: { column: "id", value: 1 }, set: { column: "val", value: 50 } },
          ],
          1,
        ],
        expected: [{ id: 1, val: 10 }],
        label: "Crash before any commit - restore original",
      },
    ],
  },
  {
    id: "sql-savepoint",
    title: "SAVEPOINT and Partial Rollback",
    difficulty: "15-master-low",
    category: "SQL & Databases",
    description:
      'Extend transaction support with SAVEPOINTs. Operations include SAVEPOINT(name) and ROLLBACK TO(name) which only undoes changes after that savepoint.',
    examples: [
      'savepoint(table, ops) => final state with partial rollbacks',
    ],
    constraints: [
      "SAVEPOINT: {type:'SAVEPOINT', name:string}",
      "ROLLBACK_TO: {type:'ROLLBACK_TO', name:string}",
      "COMMIT: finalizes everything",
    ],
    functionName: "savepoint",
    starterCode: `function savepoint(table, operations) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          [{ id: 1, val: 10 }],
          [
            { type: "UPDATE", where: { column: "id", value: 1 }, set: { column: "val", value: 20 } },
            { type: "SAVEPOINT", name: "sp1" },
            { type: "UPDATE", where: { column: "id", value: 1 }, set: { column: "val", value: 30 } },
            { type: "ROLLBACK_TO", name: "sp1" },
            { type: "COMMIT" },
          ],
        ],
        expected: [{ id: 1, val: 20 }],
        label: "Rollback to savepoint",
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 16-MASTER: Deadlock detection, MVCC
  // ═══════════════════════════════════════════════════════════
  {
    id: "sql-deadlock-detection",
    title: "Deadlock Detection",
    difficulty: "16-master",
    category: "SQL & Databases",
    description:
      "Given a wait-for graph (array of [txA, txB] meaning txA waits for txB), detect if there is a deadlock (cycle in the graph). Return the cycle as an array of transaction ids, or empty array if no deadlock.",
    examples: [
      'detectDeadlock([[1,2],[2,3],[3,1]]) => [1,2,3] (cycle)',
      'detectDeadlock([[1,2],[2,3]]) => [] (no cycle)',
    ],
    constraints: ["Use cycle detection (DFS)", "Return any one cycle if multiple exist", "Return empty array if no deadlock"],
    functionName: "detectDeadlock",
    starterCode: `function detectDeadlock(waitForGraph) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[1, 2], [2, 3], [3, 1]]],
        expected: [1, 2, 3],
        label: "Simple deadlock cycle",
      },
      {
        input: [[[1, 2], [2, 3], [3, 4]]],
        expected: [],
        label: "No deadlock",
      },
      {
        input: [[[1, 2], [2, 1]]],
        expected: [1, 2],
        label: "Two-node deadlock",
      },
    ],
  },
  {
    id: "sql-mvcc-snapshot",
    title: "MVCC Snapshot Isolation",
    difficulty: "16-master",
    category: "SQL & Databases",
    description:
      "Simulate Multi-Version Concurrency Control. Each row has versions [{value, txId, committed}]. Given a snapshot txId, return the latest committed version visible to that snapshot (committed txId <= snapshot txId).",
    examples: [
      'mvccRead(versions, snapshotTxId) => visible value',
    ],
    constraints: ["Only see versions with committed=true and txId <= snapshotTxId", "Return latest such version"],
    functionName: "mvccRead",
    starterCode: `function mvccRead(rows, snapshotTxId) {\n  // rows: [{id, versions: [{value, txId, committed}]}]\n  // Return the visible state of each row\n}`,
    testCases: [
      {
        input: [
          [{ id: 1, versions: [{ value: 10, txId: 1, committed: true }, { value: 20, txId: 3, committed: true }, { value: 30, txId: 5, committed: false }] }],
          4,
        ],
        expected: [{ id: 1, value: 20 }],
        label: "See committed version at txId 3",
      },
      {
        input: [
          [{ id: 1, versions: [{ value: 10, txId: 1, committed: true }, { value: 20, txId: 3, committed: false }] }],
          5,
        ],
        expected: [{ id: 1, value: 10 }],
        label: "Uncommitted version not visible",
      },
      {
        input: [
          [
            { id: 1, versions: [{ value: 100, txId: 1, committed: true }] },
            { id: 2, versions: [{ value: 200, txId: 2, committed: true }, { value: 250, txId: 4, committed: true }] },
          ],
          3,
        ],
        expected: [{ id: 1, value: 100 }, { id: 2, value: 200 }],
        label: "Multi-row MVCC read",
      },
    ],
  },
  {
    id: "sql-lock-manager",
    title: "Lock Manager (Shared/Exclusive)",
    difficulty: "16-master",
    category: "SQL & Databases",
    description:
      'Simulate a lock manager. Process lock requests [{txId, resource, type: "S"|"X"}] and releases [{txId, resource, type: "RELEASE"}]. Return the order of granted locks. S locks are compatible with S locks, X locks are exclusive.',
    examples: [
      'lockManager(requests) => [{txId, resource, granted: true/false}]',
    ],
    constraints: [
      "Multiple S locks on same resource: OK",
      "X lock on a resource with any existing lock: WAIT (denied)",
      "S lock on a resource with X lock: WAIT (denied)",
      "RELEASE frees the lock",
    ],
    functionName: "lockManager",
    starterCode: `function lockManager(requests) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[
          { txId: 1, resource: "A", type: "S" },
          { txId: 2, resource: "A", type: "S" },
          { txId: 3, resource: "A", type: "X" },
          { txId: 1, resource: "A", type: "RELEASE" },
          { txId: 2, resource: "A", type: "RELEASE" },
          { txId: 3, resource: "A", type: "X" },
        ]],
        expected: [
          { txId: 1, resource: "A", granted: true },
          { txId: 2, resource: "A", granted: true },
          { txId: 3, resource: "A", granted: false },
          { txId: 3, resource: "A", granted: true },
        ],
        label: "S/S compatible, X waits",
      },
    ],
  },
  {
    id: "sql-two-phase-locking",
    title: "Two-Phase Locking (2PL)",
    difficulty: "16-master",
    category: "SQL & Databases",
    description:
      "Validate whether a transaction schedule follows Strict 2PL. In 2PL, once a transaction releases any lock, it cannot acquire new locks. Given a schedule of lock/unlock operations, return true if it follows 2PL for all transactions.",
    examples: [
      'is2PL([{tx:1,op:"lock",res:"A"},{tx:1,op:"lock",res:"B"},{tx:1,op:"unlock",res:"A"},{tx:1,op:"unlock",res:"B"}]) => true',
    ],
    constraints: ["Track each transaction's phase", "Growing phase: acquiring locks", "Shrinking phase: releasing locks", "No new locks after first release"],
    functionName: "is2PL",
    starterCode: `function is2PL(schedule) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ tx: 1, op: "lock", res: "A" }, { tx: 1, op: "lock", res: "B" }, { tx: 1, op: "unlock", res: "A" }, { tx: 1, op: "unlock", res: "B" }]],
        expected: true,
        label: "Valid 2PL",
      },
      {
        input: [[{ tx: 1, op: "lock", res: "A" }, { tx: 1, op: "unlock", res: "A" }, { tx: 1, op: "lock", res: "B" }]],
        expected: false,
        label: "Invalid 2PL - lock after unlock",
      },
      {
        input: [[
          { tx: 1, op: "lock", res: "A" }, { tx: 2, op: "lock", res: "B" },
          { tx: 1, op: "unlock", res: "A" }, { tx: 2, op: "unlock", res: "B" },
        ]],
        expected: true,
        label: "Two valid 2PL transactions",
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 17-MASTER-HIGH: Normalization
  // ═══════════════════════════════════════════════════════════
  {
    id: "sql-check-1nf",
    title: "1NF Checker (Atomic Values)",
    difficulty: "17-master-high",
    category: "SQL & Databases",
    description:
      "Check if a table is in First Normal Form (1NF). A table is in 1NF if all column values are atomic (not arrays or objects). Return true/false.",
    examples: [
      'is1NF([{id:1,name:"Alice",phones:["123","456"]}]) => false (phones is an array)',
    ],
    constraints: ["Arrays and objects are non-atomic", "null is considered atomic"],
    functionName: "is1NF",
    starterCode: `function is1NF(table) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ id: 1, name: "Alice" }, { id: 2, name: "Bob" }]], expected: true, label: "Valid 1NF" },
      { input: [[{ id: 1, name: "Alice", phones: ["123", "456"] }]], expected: false, label: "Array value violates 1NF" },
      { input: [[{ id: 1, addr: { street: "Main", city: "NYC" } }]], expected: false, label: "Object value violates 1NF" },
      { input: [[{ id: 1, val: null }]], expected: true, label: "Null is OK" },
    ],
  },
  {
    id: "sql-check-2nf",
    title: "2NF Checker (No Partial Dependencies)",
    difficulty: "17-master-high",
    category: "SQL & Databases",
    description:
      "Given a table, a composite primary key (array of column names), and functional dependencies [{from: [...cols], to: col}], check if the table is in 2NF. A table is in 2NF if it is in 1NF and no non-key attribute depends on a proper subset of the key.",
    examples: [
      'is2NF(table, ["studentId","courseId"], [{from:["studentId"],to:"studentName"}]) => false',
    ],
    constraints: ["First verify 1NF", "Check each FD: if 'from' is a proper subset of the key and 'to' is non-key, it violates 2NF"],
    functionName: "is2NF",
    starterCode: `function is2NF(table, primaryKey, dependencies) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          [{ studentId: 1, courseId: 101, studentName: "Alice", grade: "A" }],
          ["studentId", "courseId"],
          [{ from: ["studentId"], to: "studentName" }],
        ],
        expected: false,
        label: "Partial dependency violates 2NF",
      },
      {
        input: [
          [{ studentId: 1, courseId: 101, grade: "A" }],
          ["studentId", "courseId"],
          [{ from: ["studentId", "courseId"], to: "grade" }],
        ],
        expected: true,
        label: "Full dependency, valid 2NF",
      },
    ],
  },
  {
    id: "sql-check-3nf",
    title: "3NF Checker (No Transitive Dependencies)",
    difficulty: "17-master-high",
    category: "SQL & Databases",
    description:
      "Check if a table is in 3NF. A table is in 3NF if it is in 2NF and no non-key attribute transitively depends on the primary key. Given primary key and FDs, check for transitive dependencies.",
    examples: [
      'is3NF(table, ["empId"], [{from:["empId"],to:"deptId"},{from:["deptId"],to:"deptName"}]) => false (transitive)',
    ],
    constraints: ["Transitive: A→B→C where B is not a key, violates 3NF"],
    functionName: "is3NF",
    starterCode: `function is3NF(table, primaryKey, dependencies) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          [{ empId: 1, deptId: 10, deptName: "Eng" }],
          ["empId"],
          [{ from: ["empId"], to: "deptId" }, { from: ["deptId"], to: "deptName" }],
        ],
        expected: false,
        label: "Transitive dependency violates 3NF",
      },
      {
        input: [
          [{ empId: 1, name: "Alice", age: 30 }],
          ["empId"],
          [{ from: ["empId"], to: "name" }, { from: ["empId"], to: "age" }],
        ],
        expected: true,
        label: "No transitive dependency, valid 3NF",
      },
    ],
  },
  {
    id: "sql-normalize-1nf",
    title: "Normalize to 1NF",
    difficulty: "17-master-high",
    category: "SQL & Databases",
    description:
      "Given a table with array-valued columns, normalize it to 1NF by expanding arrays into individual rows.",
    examples: [
      'normalizeTo1NF([{id:1,tags:["a","b"]}], "tags") => [{id:1,tags:"a"},{id:1,tags:"b"}]',
    ],
    constraints: ["Only expand the specified column", "Preserve all other columns", "If array is empty, omit that row"],
    functionName: "normalizeTo1NF",
    starterCode: `function normalizeTo1NF(table, arrayCol) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ id: 1, tags: ["a", "b"] }, { id: 2, tags: ["c"] }], "tags"],
        expected: [{ id: 1, tags: "a" }, { id: 1, tags: "b" }, { id: 2, tags: "c" }],
        label: "Expand array column",
      },
      {
        input: [[{ id: 1, tags: [] }, { id: 2, tags: ["x"] }], "tags"],
        expected: [{ id: 2, tags: "x" }],
        label: "Empty array omitted",
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 18-GRANDMASTER: Denormalization, sharding
  // ═══════════════════════════════════════════════════════════
  {
    id: "sql-denormalize",
    title: "Denormalize (Embed Related Data)",
    difficulty: "18-grandmaster",
    category: "SQL & Databases",
    description:
      "Given a main table and a related table, denormalize by embedding related rows as an array in the main table. Join on specified columns.",
    examples: [
      'denormalize(users, orders, "id", "userId", "orders") => users with embedded orders array',
    ],
    constraints: ["Each main row gets an array of matching related rows", "If no matches, embed empty array"],
    functionName: "denormalize",
    starterCode: `function denormalize(mainTable, relatedTable, mainCol, relatedCol, embedAs) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          [{ id: 1, name: "Alice" }, { id: 2, name: "Bob" }],
          [{ userId: 1, item: "Book" }, { userId: 1, item: "Pen" }, { userId: 3, item: "Hat" }],
          "id", "userId", "orders",
        ],
        expected: [
          { id: 1, name: "Alice", orders: [{ userId: 1, item: "Book" }, { userId: 1, item: "Pen" }] },
          { id: 2, name: "Bob", orders: [] },
        ],
        label: "Embed orders into users",
      },
    ],
  },
  {
    id: "sql-shard-router",
    title: "Shard Router (Hash-Based)",
    difficulty: "18-grandmaster",
    category: "SQL & Databases",
    description:
      "Implement a shard router. Given a number of shards and a shard key column, distribute rows to shards using hash(key) % numShards. Return an array of shards, each containing its rows.",
    examples: [
      'shardRouter([{id:1,...},{id:2,...}], "id", 3) => [[shard0Rows],[shard1Rows],[shard2Rows]]',
    ],
    constraints: ["Use simple hash: if numeric, use value % numShards; if string, sum char codes % numShards", "Return array of numShards sub-arrays"],
    functionName: "shardRouter",
    starterCode: `function shardRouter(table, shardKey, numShards) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ id: 0, name: "A" }, { id: 1, name: "B" }, { id: 2, name: "C" }, { id: 3, name: "D" }], "id", 3],
        expected: [[{ id: 0, name: "A" }, { id: 3, name: "D" }], [{ id: 1, name: "B" }], [{ id: 2, name: "C" }]],
        label: "4 rows into 3 shards",
      },
    ],
  },
  {
    id: "sql-shard-query",
    title: "Cross-Shard Query",
    difficulty: "18-grandmaster",
    category: "SQL & Databases",
    description:
      "Given pre-sharded data (array of shard arrays), a filter {column, operator, value}, and a final sort {column, direction}, query all shards, merge results, sort, and return. Simulate a scatter-gather query.",
    examples: [
      'crossShardQuery(shards, filter, sort) => merged and sorted results',
    ],
    constraints: ["Filter each shard independently", "Merge results", "Sort merged results"],
    functionName: "crossShardQuery",
    starterCode: `function crossShardQuery(shards, filter, sort) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          [[{ id: 1, val: 30 }, { id: 4, val: 10 }], [{ id: 2, val: 20 }, { id: 5, val: 50 }], [{ id: 3, val: 40 }]],
          { column: "val", operator: ">", value: 15 },
          { column: "val", direction: "ASC" },
        ],
        expected: [{ id: 2, val: 20 }, { id: 1, val: 30 }, { id: 3, val: 40 }, { id: 5, val: 50 }],
        label: "Scatter-gather with filter and sort",
      },
    ],
  },
  {
    id: "sql-consistent-hash",
    title: "Consistent Hashing for Sharding",
    difficulty: "18-grandmaster",
    category: "SQL & Databases",
    description:
      "Implement consistent hashing. Given shard nodes (as numbers on a ring 0-359), assign each row to the nearest clockwise shard node based on hash(key) % 360.",
    examples: [
      'consistentHash([0, 120, 240], [{id:50},{id:130}], "id") => shard assignments',
    ],
    constraints: ["Ring: 0-359 degrees", "Hash = value % 360 for numeric keys", "Assign to nearest clockwise node"],
    functionName: "consistentHash",
    starterCode: `function consistentHash(nodes, table, keyCol) {\n  // Return array of {row, shard} assignments\n}`,
    testCases: [
      {
        input: [[0, 120, 240], [{ id: 50 }, { id: 130 }, { id: 250 }, { id: 350 }], "id"],
        expected: [
          { row: { id: 50 }, shard: 120 },
          { row: { id: 130 }, shard: 240 },
          { row: { id: 250 }, shard: 0 },
          { row: { id: 350 }, shard: 0 },
        ],
        label: "Consistent hash assignment",
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 19-LEGENDARY: SQL Parser (parse SQL string → execute)
  // ═══════════════════════════════════════════════════════════
  {
    id: "sql-parse-select",
    title: "Parse Simple SELECT Statement",
    difficulty: "19-legendary",
    category: "SQL & Databases",
    description:
      'Parse a simple SQL SELECT statement and return a query object. Support: SELECT columns FROM table WHERE conditions. Input: SQL string. Output: {columns: [...], from: string, where?: {column, operator, value}}.',
    examples: [
      'parseSelect("SELECT name, age FROM users WHERE age > 18") => {columns:["name","age"],from:"users",where:{column:"age",operator:">",value:18}}',
    ],
    constraints: [
      "Support: SELECT col1, col2 FROM table",
      "Support: SELECT * FROM table",
      "Optional WHERE with single condition",
      "Operators: =, >, <, >=, <=, !=",
      "Numeric values should be parsed as numbers",
    ],
    functionName: "parseSelect",
    starterCode: `function parseSelect(sql) {\n  // Your code here\n}`,
    testCases: [
      {
        input: ["SELECT name, age FROM users WHERE age > 18"],
        expected: { columns: ["name", "age"], from: "users", where: { column: "age", operator: ">", value: 18 } },
        label: "SELECT with WHERE",
      },
      {
        input: ["SELECT * FROM products"],
        expected: { columns: ["*"], from: "products" },
        label: "SELECT * without WHERE",
      },
      {
        input: ["SELECT id FROM orders WHERE status = active"],
        expected: { columns: ["id"], from: "orders", where: { column: "status", operator: "=", value: "active" } },
        label: "String value in WHERE",
      },
    ],
  },
  {
    id: "sql-execute-select",
    title: "Execute Parsed SELECT on Data",
    difficulty: "19-legendary",
    category: "SQL & Databases",
    description:
      'Given a database (object of table name → array of rows) and a parsed query object {columns, from, where?, orderBy?, limit?}, execute it and return results.',
    examples: [
      'executeQuery(db, {columns:["name"],from:"users",where:{column:"age",operator:">",value:18}}) => filtered & projected rows',
    ],
    constraints: ["Support column projection", "Support WHERE filtering", "Support ORDER BY", "Support LIMIT"],
    functionName: "executeQuery",
    starterCode: `function executeQuery(db, query) {\n  // db: { tableName: [...rows] }\n  // query: { columns, from, where?, orderBy?: {column, direction}, limit? }\n}`,
    testCases: [
      {
        input: [
          { users: [{ id: 1, name: "Alice", age: 30 }, { id: 2, name: "Bob", age: 17 }, { id: 3, name: "Carol", age: 25 }] },
          { columns: ["name", "age"], from: "users", where: { column: "age", operator: ">", value: 18 }, orderBy: { column: "age", direction: "ASC" }, limit: 2 },
        ],
        expected: [{ name: "Carol", age: 25 }, { name: "Alice", age: 30 }],
        label: "Full query execution",
      },
      {
        input: [
          { items: [{ id: 1, price: 10 }, { id: 2, price: 20 }] },
          { columns: ["*"], from: "items" },
        ],
        expected: [{ id: 1, price: 10 }, { id: 2, price: 20 }],
        label: "SELECT * no filter",
      },
    ],
  },
  {
    id: "sql-parse-and-execute",
    title: "Full SQL Engine (Parse + Execute)",
    difficulty: "19-legendary",
    category: "SQL & Databases",
    description:
      "Combine parsing and execution. Given a database object and a SQL string, parse the SQL and execute it on the data. Support SELECT, WHERE, ORDER BY, LIMIT.",
    examples: [
      'sqlEngine(db, "SELECT name FROM users WHERE age > 20 ORDER BY name ASC LIMIT 5") => results',
    ],
    constraints: [
      "Parse the SQL string fully",
      "Execute on the provided database",
      "Support ORDER BY col ASC|DESC",
      "Support LIMIT n",
    ],
    functionName: "sqlEngine",
    starterCode: `function sqlEngine(db, sql) {\n  // Parse SQL string and execute on db\n}`,
    testCases: [
      {
        input: [
          { employees: [{ id: 1, name: "Alice", salary: 50000 }, { id: 2, name: "Bob", salary: 60000 }, { id: 3, name: "Carol", salary: 45000 }] },
          "SELECT name, salary FROM employees WHERE salary > 48000 ORDER BY salary DESC",
        ],
        expected: [{ name: "Bob", salary: 60000 }, { name: "Alice", salary: 50000 }],
        label: "Full SQL engine",
      },
      {
        input: [
          { products: [{ id: 1, name: "A", price: 10 }, { id: 2, name: "B", price: 20 }, { id: 3, name: "C", price: 30 }] },
          "SELECT * FROM products LIMIT 2",
        ],
        expected: [{ id: 1, name: "A", price: 10 }, { id: 2, name: "B", price: 20 }],
        label: "SELECT * with LIMIT",
      },
    ],
  },
  {
    id: "sql-multi-table-engine",
    title: "SQL Engine with JOIN Support",
    difficulty: "19-legendary",
    category: "SQL & Databases",
    description:
      'Extend the SQL engine to support JOIN. Parse and execute: "SELECT cols FROM t1 JOIN t2 ON t1.col = t2.col WHERE ... ORDER BY ... LIMIT n".',
    examples: [
      'sqlEngineJoin(db, "SELECT u.name, o.amount FROM users u JOIN orders o ON u.id = o.userId WHERE o.amount > 100")',
    ],
    constraints: [
      "Support table aliases (e.g., users u)",
      "Support JOIN...ON syntax",
      "Dotted column refs: alias.column",
    ],
    functionName: "sqlEngineJoin",
    starterCode: `function sqlEngineJoin(db, sql) {\n  // Parse and execute SQL with JOIN support\n}`,
    testCases: [
      {
        input: [
          {
            users: [{ id: 1, name: "Alice" }, { id: 2, name: "Bob" }],
            orders: [{ userId: 1, amount: 150 }, { userId: 2, amount: 50 }, { userId: 1, amount: 200 }],
          },
          "SELECT name, amount FROM users JOIN orders ON id = userId WHERE amount > 100",
        ],
        expected: [{ name: "Alice", amount: 150 }, { name: "Alice", amount: 200 }],
        label: "SQL with JOIN",
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 20-IMPOSSIBLE: Cost-based optimizer
  // ═══════════════════════════════════════════════════════════
  {
    id: "sql-cost-optimizer",
    title: "Cost-Based Query Optimizer",
    difficulty: "20-impossible",
    category: "SQL & Databases",
    description:
      "Implement a cost-based query optimizer. Given a query with multiple possible execution plans (join orders, index usage), estimate the cost of each plan and return the plan with minimum cost. Each plan has: steps (array of operations), each operation has a cost formula.",
    examples: [
      'costOptimizer(plans) => best plan with minimum total cost',
    ],
    constraints: [
      "Plans: [{name, steps: [{type, tableSizeOrSelectivity}]}]",
      "Cost formulas: SCAN=tableSize, INDEX_SCAN=log2(tableSize), NESTED_LOOP_JOIN=t1*t2, HASH_JOIN=t1+t2, FILTER=inputSize*selectivity",
      "Return the plan name with minimum total cost",
    ],
    functionName: "costOptimizer",
    starterCode: `function costOptimizer(plans) {\n  // Evaluate each plan's total cost and return the best one\n}`,
    testCases: [
      {
        input: [[
          {
            name: "plan_A",
            steps: [
              { type: "SCAN", tableSize: 10000 },
              { type: "NESTED_LOOP_JOIN", size1: 10000, size2: 5000 },
              { type: "FILTER", inputSize: 50000000, selectivity: 0.01 },
            ],
          },
          {
            name: "plan_B",
            steps: [
              { type: "INDEX_SCAN", tableSize: 10000 },
              { type: "HASH_JOIN", size1: 100, size2: 5000 },
              { type: "FILTER", inputSize: 5100, selectivity: 0.1 },
            ],
          },
        ]],
        expected: "plan_B",
        label: "Hash join + index beats nested loop",
      },
    ],
  },
  {
    id: "sql-query-rewriter",
    title: "Query Rewriter (Predicate Pushdown)",
    difficulty: "20-impossible",
    category: "SQL & Databases",
    description:
      "Implement predicate pushdown optimization. Given a logical query plan as a tree of operations, push filter operations as close to the data source as possible to reduce intermediate result sizes. Return the optimized plan.",
    examples: [
      'predicatePushdown({type:"FILTER",cond:{col:"age",op:">",val:18},child:{type:"JOIN",left:{type:"SCAN",table:"users"},right:{type:"SCAN",table:"orders"}}}) pushes filter into SCAN',
    ],
    constraints: [
      "If a filter references only one table's columns, push it below the join into that table's scan",
      "Preserve correctness: only push if the columns exist in that subtree",
      "Return the rewritten plan tree",
    ],
    functionName: "predicatePushdown",
    starterCode: `function predicatePushdown(plan) {\n  // Rewrite the plan tree to push filters down\n}`,
    testCases: [
      {
        input: [{
          type: "FILTER", cond: { col: "age", op: ">", val: 18 },
          child: {
            type: "JOIN",
            left: { type: "SCAN", table: "users", columns: ["id", "name", "age"] },
            right: { type: "SCAN", table: "orders", columns: ["orderId", "userId", "amount"] },
          },
        }],
        expected: {
          type: "JOIN",
          left: { type: "FILTER", cond: { col: "age", op: ">", val: 18 }, child: { type: "SCAN", table: "users", columns: ["id", "name", "age"] } },
          right: { type: "SCAN", table: "orders", columns: ["orderId", "userId", "amount"] },
        },
        label: "Push age filter into users scan",
      },
    ],
  },
  {
    id: "sql-statistics-collector",
    title: "Table Statistics Collector",
    difficulty: "20-impossible",
    category: "SQL & Databases",
    description:
      "Collect statistics about a table for the query optimizer. For each column compute: distinctCount, minValue, maxValue, nullCount, histogram (divide range into buckets with counts). Return a statistics object.",
    examples: [
      'collectStats(table, numBuckets) => {columns: {colName: {distinct, min, max, nulls, histogram: [...]}}}',
    ],
    constraints: [
      "Histogram: divide [min, max] into numBuckets equal-width buckets",
      "Each bucket: {low, high, count}",
      "Handle null values separately",
      "For string columns: use alphabetical ordering for min/max",
    ],
    functionName: "collectStats",
    starterCode: `function collectStats(table, numBuckets) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          [{ id: 1, val: 10 }, { id: 2, val: 20 }, { id: 3, val: 30 }, { id: 4, val: 40 }, { id: 5, val: null }],
          2,
        ],
        expected: {
          id: { distinct: 5, min: 1, max: 5, nulls: 0, histogram: [{ low: 1, high: 3, count: 3 }, { low: 3, high: 5, count: 2 }] },
          val: { distinct: 4, min: 10, max: 40, nulls: 1, histogram: [{ low: 10, high: 25, count: 2 }, { low: 25, high: 40, count: 2 }] },
        },
        label: "Stats with histogram",
      },
    ],
  },
  {
    id: "sql-cardinality-estimator",
    title: "Join Cardinality Estimator",
    difficulty: "20-impossible",
    category: "SQL & Databases",
    description:
      "Estimate the output cardinality (number of rows) of a join operation given statistics about both tables. Use the formula: |R JOIN S| = (|R| * |S|) / max(V(R,col), V(S,col)) where V(T,col) is the number of distinct values in column col of table T.",
    examples: [
      'estimateJoinCardinality({size:1000, distinctValues:100}, {size:500, distinctValues:50}) => 10000',
    ],
    constraints: [
      "Use the distinct value formula",
      "Round up to nearest integer",
      "Handle edge cases: if distinct = 0, return 0",
    ],
    functionName: "estimateJoinCardinality",
    starterCode: `function estimateJoinCardinality(statsR, statsS) {\n  // statsR/statsS: { size, distinctValues }\n}`,
    testCases: [
      {
        input: [{ size: 1000, distinctValues: 100 }, { size: 500, distinctValues: 50 }],
        expected: 5000,
        label: "(1000*500)/max(100,50) = 5000",
      },
      {
        input: [{ size: 200, distinctValues: 200 }, { size: 300, distinctValues: 100 }],
        expected: 300,
        label: "(200*300)/max(200,100) = 300",
      },
      {
        input: [{ size: 100, distinctValues: 0 }, { size: 200, distinctValues: 50 }],
        expected: 0,
        label: "Zero distinct values",
      },
    ],
  },
];
