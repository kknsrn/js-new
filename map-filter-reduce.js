/**
 * map, filter, and reduce — Complete Interview Guide
 * 
 * This guide covers:
 * - How map, filter, and reduce work
 * - Custom polyfill implementations
 * - Comparison with forEach
 * - Real interview questions with students dataset
 * - Chaining and functional patterns
 * 
 * Tailored for ~4 years experience level.
 */

// ============================================================================
// SECTION 1: CORE CONCEPTS — MAP, FILTER, REDUCE
// ============================================================================

/**
 * 1.1: MAP
 * 
 * Purpose: Transform each element of an array
 * Returns: NEW array with transformed elements
 * Mutates original: NO
 * 
 * Signature: array.map((element, index, array) => newElement)
 */

console.log("\n--- 1.1: MAP ---");

// Example 1: Simple map — square each number
const numbers = [1, 2, 3, 4, 5];
const squared = numbers.map(n => n * n);
console.log("Original:", numbers);
console.log("Squared:", squared); // [1, 4, 9, 16, 25]

// Example 2: map with objects — extract property
const users = [
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob" },
    { id: 3, name: "Charlie" }
];
const names = users.map(user => user.name);
console.log("Names extracted:", names); // ["Alice", "Bob", "Charlie"]

// Example 3: map to create new objects
const userIds = users.map(user => ({ id: user.id }));
console.log("User IDs:", userIds);

/**
 * 1.2: FILTER
 * 
 * Purpose: Keep only elements that match a condition
 * Returns: NEW array with filtered elements
 * Mutates original: NO
 * 
 * Signature: array.filter((element, index, array) => boolean)
 */

console.log("\n--- 1.2: FILTER ---");

// Example 1: Simple filter — numbers > 3
const filtered1 = numbers.filter(n => n > 3);
console.log("Numbers > 3:", filtered1); // [4, 5]

// Example 2: filter objects by property
const highScorers = users.filter(user => user.id > 1);
console.log("Users with id > 1:", highScorers);

// Example 3: filter with multiple conditions
const filtered2 = numbers.filter(n => n > 2 && n < 5);
console.log("Numbers between 2 and 5:", filtered2); // [3, 4]

/**
 * 1.3: REDUCE
 * 
 * Purpose: Combine all elements into a single value
 * Returns: SINGLE accumulated value
 * Mutates original: NO (depends on accumulator type)
 * 
 * Signature: array.reduce((accumulator, element, index, array) => newAccumulator, initialValue)
 * 
 * Important: If no initialValue is provided:
 * - First element becomes the accumulator
 * - Iteration starts from the second element
 */

console.log("\n--- 1.3: REDUCE ---");

// Example 1: Sum numbers
const sum = numbers.reduce((acc, n) => acc + n, 0);
console.log("Sum of numbers:", sum); // 15

// Example 2: Sum without initial value
const sumNoInit = numbers.reduce((acc, n) => acc + n);
console.log("Sum (no init):", sumNoInit); // 15 (first element 1 is accumulator)

// Example 3: Product
const product = numbers.reduce((acc, n) => acc * n, 1);
console.log("Product:", product); // 120

// Example 4: Build an object from array
const pairs = [["a", 1], ["b", 2], ["c", 3]];
const obj = pairs.reduce((acc, [key, val]) => {
    acc[key] = val;
    return acc;
}, {});
console.log("Built object:", obj); // { a: 1, b: 2, c: 3 }

// Example 5: Count occurrences
const items = ["apple", "banana", "apple", "cherry", "banana", "apple"];
const counts = items.reduce((acc, item) => {
    acc[item] = (acc[item] || 0) + 1;
    return acc;
}, {});
console.log("Item counts:", counts); // { apple: 3, banana: 2, cherry: 1 }

// ============================================================================
// SECTION 2: CUSTOM IMPLEMENTATIONS (POLYFILLS)
// ============================================================================

/**
 * 2.1: CUSTOM MAP IMPLEMENTATION
 * 
 * Polyfill: Array.prototype.myMap
 */

console.log("\n--- 2.1: Custom Map Implementation ---");

// Add myMap to Array prototype
Array.prototype.myMap = function (callback, thisArg) {
    const result = [];
    for (let i = 0; i < this.length; i++) {
        result.push(callback.call(thisArg, this[i], i, this));
    }
    return result;
};

// Test custom map
const testNumbers = [1, 2, 3];
const testMapped = testNumbers.myMap(n => n * 2);
console.log("Custom map result:", testMapped); // [2, 4, 6]

/**
 * 2.2: CUSTOM FILTER IMPLEMENTATION
 * 
 * Polyfill: Array.prototype.myFilter
 */

console.log("\n--- 2.2: Custom Filter Implementation ---");

Array.prototype.myFilter = function (callback, thisArg) {
    const result = [];
    for (let i = 0; i < this.length; i++) {
        if (callback.call(thisArg, this[i], i, this)) {
            result.push(this[i]);
        }
    }
    return result;
};

// Test custom filter
const testFiltered = testNumbers.myFilter(n => n > 1);
console.log("Custom filter result:", testFiltered); // [2, 3]

/**
 * 2.3: CUSTOM REDUCE IMPLEMENTATION
 * 
 * Polyfill: Array.prototype.myReduce
 * 
 * Special handling for when initialValue is NOT provided
 */

console.log("\n--- 2.3: Custom Reduce Implementation ---");

Array.prototype.myReduce = function (callback, initialValue) {
    if (this.length === 0 && initialValue === undefined) {
        throw new TypeError("Reduce of empty array with no initial value");
    }

    let accumulator;
    let startIndex = 0;

    if (initialValue !== undefined) {
        accumulator = initialValue;
    } else {
        accumulator = this[0];
        startIndex = 1;
    }

    for (let i = startIndex; i < this.length; i++) {
        accumulator = callback(accumulator, this[i], i, this);
    }

    return accumulator;
};

// Test custom reduce with initial value
const testSum1 = testNumbers.myReduce((acc, n) => acc + n, 0);
console.log("Custom reduce (with init):", testSum1); // 6

// Test custom reduce without initial value
const testSum2 = testNumbers.myReduce((acc, n) => acc + n);
console.log("Custom reduce (no init):", testSum2); // 6

/**
 * 2.4: EDGE CASES IN REDUCE
 */

console.log("\n--- 2.4: Reduce Edge Cases ---");

// Empty array with initial value
const emptyWithInit = [].reduce((acc, n) => acc + n, 0);
console.log("Empty array with init:", emptyWithInit); // 0

// Empty array without initial value (error)
/*
const emptyNoInit = [].reduce((acc, n) => acc + n);
console.log("Empty array no init:", emptyNoInit); // TypeError
*/

// Single element array without initial value
const singleNoInit = [5].reduce((acc, n) => acc + n);
console.log("Single element no init:", singleNoInit); // 5 (returns element itself)

// ============================================================================
// SECTION 3: MAP vs FOREACH
// ============================================================================

/**
 * 3.1: DIFFERENCES
 * 
 * map:
 * - Returns a NEW array
 * - Chainable with other array methods
 * - Functional style (no side effects)
 * - Preferred in modern JavaScript
 * 
 * forEach:
 * - Returns undefined
 * - Does NOT chain
 * - Used for side effects (logging, mutations)
 * - Imperative style
 */

console.log("\n--- 3.1: Map vs ForEach ---");

const arr = [1, 2, 3];

// map — returns new array, chainable
const mapResult = arr
    .map(n => n * 2)
    .map(n => n + 10)
    .filter(n => n > 12);
console.log("Map result (chained):", mapResult); // [14, 16]

// forEach — no return value, no chaining
arr.forEach(n => console.log("ForEach item:", n * 2));

/**
 * 3.2: MUTATION WITH FOREACH vs MAP
 */

console.log("\n--- 3.2: Mutation Patterns ---");

// Example 1: forEach can mutate original (via index)
const original = [1, 2, 3];
original.forEach((n, i) => {
    original[i] = n * 2; // Mutating original array
});
console.log("After forEach mutation:", original); // [2, 4, 6]

// Example 2: map doesn't mutate original, returns new
const original2 = [1, 2, 3];
const mapped = original2.map(n => n * 2);
console.log("Original after map:", original2); // [1, 2, 3] (unchanged)
console.log("New mapped array:", mapped); // [2, 4, 6]

// ============================================================================
// SECTION 4: STUDENTS DATASET — INTERVIEW QUESTIONS
// ============================================================================

/**
 * 4.1: DATASET SETUP
 */

console.log("\n--- 4.1: Students Dataset ---");

const students = [
    { name: "Alice", rollNumber: 101, marks: 85 },
    { name: "Bob", rollNumber: 102, marks: 55 },
    { name: "Charlie", rollNumber: 103, marks: 90 },
    { name: "Diana", rollNumber: 104, marks: 45 },
    { name: "Eve", rollNumber: 105, marks: 78 }
];

console.log("Students:", students);

/**
 * 4.2: QUESTION 1 — Get uppercase names
 * 
 * Use: map
 */

console.log("\n--- 4.2: Question 1 — Uppercase Names ---");

const uppercaseNames = students.map(s => s.name.toUpperCase());
console.log("Uppercase names:", uppercaseNames);
// ["ALICE", "BOB", "CHARLIE", "DIANA", "EVE"]

/**
 * 4.3: QUESTION 2 — Filter students with marks > 60
 * 
 * Use: filter
 */

console.log("\n--- 4.3: Question 2 — Students with marks > 60 ---");

const highMarkers = students.filter(s => s.marks > 60);
console.log("High markers:", highMarkers);
// Alice (85), Charlie (90), Eve (78)

/**
 * 4.4: QUESTION 3 — Filter with multiple conditions
 * 
 * Use: filter
 */

console.log("\n--- 4.4: Question 3 — Filter: marks > 60 AND rollNumber > 102 ---");

const filteredMultiple = students.filter(s => s.marks > 60 && s.rollNumber > 102);
console.log("Filtered:", filteredMultiple);
// Charlie (90, 103), Eve (78, 105)

/**
 * 4.5: QUESTION 4 — Sum all marks
 * 
 * Use: reduce
 */

console.log("\n--- 4.5: Question 4 — Total marks ---");

const totalMarks = students.reduce((sum, s) => sum + s.marks, 0);
console.log("Total marks:", totalMarks); // 353

/**
 * 4.6: QUESTION 5 — Average marks
 * 
 * Use: reduce + division
 */

console.log("\n--- 4.6: Question 5 — Average marks ---");

const avgMarks = students.reduce((sum, s) => sum + s.marks, 0) / students.length;
console.log("Average marks:", avgMarks); // 70.6

/**
 * 4.7: QUESTION 6 — Chain: Filter marks > 60, then map to names
 * 
 * Use: filter + map
 */

console.log("\n--- 4.7: Question 6 — Names of students with marks > 60 ---");

const highMarkerNames = students
    .filter(s => s.marks > 60)
    .map(s => s.name);
console.log("High marker names:", highMarkerNames);
// ["Alice", "Charlie", "Eve"]

/**
 * 4.8: QUESTION 7 — Add grace marks and filter
 * 
 * Use: map (add grace) + filter + reduce
 */

console.log("\n--- 4.8: Question 7 — Add 20 grace marks, filter > 60, sum ---");

const graceMarksAdded = students.map(s => ({
    ...s,
    marks: s.marks + 20
}));

const afterGraceAbove60 = graceMarksAdded.filter(s => s.marks > 60);
const totalAfterGrace = afterGraceAbove60.reduce((sum, s) => sum + s.marks, 0);

console.log("After grace marks:", graceMarksAdded);
console.log("After grace (above 60):", afterGraceAbove60);
console.log("Total marks after grace:", totalAfterGrace); // 373

/**
 * 4.9: QUESTION 8 — Create name-to-marks mapping
 * 
 * Use: reduce
 */

console.log("\n--- 4.9: Question 8 — Name to marks mapping ---");

const nameToMarks = students.reduce((acc, s) => {
    acc[s.name] = s.marks;
    return acc;
}, {});

console.log("Name to marks:", nameToMarks);
// { Alice: 85, Bob: 55, Charlie: 90, Diana: 45, Eve: 78 }

/**
 * 4.10: QUESTION 9 — Count students by pass/fail (marks >= 60)
 * 
 * Use: reduce
 */

console.log("\n--- 4.10: Question 9 — Pass/Fail count ---");

const passFailCount = students.reduce((acc, s) => {
    if (s.marks >= 60) {
        acc.passed++;
    } else {
        acc.failed++;
    }
    return acc;
}, { passed: 0, failed: 0 });

console.log("Pass/Fail count:", passFailCount); // { passed: 3, failed: 2 }

/**
 * 4.11: QUESTION 10 — Find student with max marks
 * 
 * Use: reduce
 */

console.log("\n--- 4.11: Question 10 — Student with max marks ---");

const topStudent = students.reduce((maxStudent, s) => {
    return s.marks > maxStudent.marks ? s : maxStudent;
});

console.log("Top student:", topStudent); // Charlie (90)

/**
 * 4.12: QUESTION 11 — Complex chaining
 * 
 * Use: map + filter + reduce
 * 
 * Requirement: Add 15 grace marks to all, filter those with marks >= 75,
 * extract names, then create a comma-separated string
 */

console.log("\n--- 4.12: Question 11 — Complex Chaining ---");

const chainedResult = students
    .map(s => ({ ...s, marks: s.marks + 15 })) // Add grace
    .filter(s => s.marks >= 75) // Filter
    .map(s => s.name) // Extract names
    .reduce((names, name) => names + ", " + name, ""); // Join

console.log("Result:", chainedResult); // "Alice, Charlie, Eve"

/**
 * 4.13: QUESTION 12 — Group by pass/fail and get details
 * 
 * Use: reduce
 */

console.log("\n--- 4.13: Question 12 — Group by pass/fail ---");

const grouped = students.reduce((acc, s) => {
    const status = s.marks >= 60 ? "passed" : "failed";
    if (!acc[status]) acc[status] = [];
    acc[status].push(s);
    return acc;
}, { passed: [], failed: [] });

console.log("Grouped:", grouped);

// ============================================================================
// SECTION 5: COMPARISON SUMMARY
// ============================================================================

/**
 * 5.1: MAP vs FILTER vs REDUCE COMPARISON
 */

console.log("\n--- 5.1: Comparison Table ---");

/*
┌─────────────┬──────────────────┬──────────────────┬──────────────────┐
│ Method      │ map              │ filter           │ reduce           │
├─────────────┼──────────────────┼──────────────────┼──────────────────┤
│ Purpose     │ Transform        │ Select/Filter    │ Aggregate        │
│ Input       │ Array            │ Array            │ Array            │
│ Output      │ Array            │ Array            │ Any value        │
│ Chainable   │ Yes              │ Yes              │ No (usually end) │
│ Use case    │ Extract, modify  │ Conditional      │ Sum, count,      │
│             │ elements         │ selection        │ grouping         │
│ Example     │ arr.map(x => x²) │ arr.filter(x>5)  │ arr.reduce(sum)  │
└─────────────┴──────────────────┴──────────────────┴──────────────────┘
*/

// ============================================================================
// SECTION 6: BEST PRACTICES
// ============================================================================

/**
 * 6.1: FUNCTIONAL PROGRAMMING TIPS
 */

console.log("\n--- 6.1: Best Practices ---");

// ✅ PREFER chaining operations
const correct = students
    .filter(s => s.marks > 60)
    .map(s => s.name);

// ❌ AVOID nested loops
/*
const incorrect = [];
for (let student of students) {
  if (student.marks > 60) {
    incorrect.push(student.name);
  }
}
*/

// ✅ KEEP operations pure (no side effects)
const pureTransform = (s) => ({ ...s, marks: s.marks + 10 });

// ❌ AVOID mutations inside callbacks
/*
const impureTransform = (s) => {
  s.marks = s.marks + 10; // Mutating!
  return s;
};
*/

// ✅ USE reduce for complex aggregations
const scoreBoard = students.reduce((board, s) => {
    board[s.rollNumber] = s.marks;
    return board;
}, {});
console.log("Score board:", scoreBoard);

// ============================================================================
// SECTION 7: PERFORMANCE CONSIDERATIONS
// ============================================================================

/**
 * 7.1: TIME COMPLEXITY
 */

console.log("\n--- 7.1: Time Complexity ---");

/*
Method  | Time Complexity | Space Complexity | Notes
─────────────────────────────────────────────────────────
map     | O(n)           | O(n)             | Creates new array
filter  | O(n)           | O(n)             | Creates new array
reduce  | O(n)           | O(1)             | Single accumulator (unless acc is array)

When chaining:
- arr.filter().map().reduce() = O(3n) = O(n)
- Better than: arr.forEach() with multiple iterations
*/

// Example: Performance benefit of chaining vs loops
function withChaining() {
    return students
        .filter(s => s.marks > 60)
        .map(s => s.name)
        .reduce((acc, name) => acc + ", " + name, "");
}

function withLoops() {
    const result = [];
    for (let s of students) {
        if (s.marks > 60) {
            result.push(s.name);
        }
    }
    let str = "";
    for (let name of result) {
        str += ", " + name;
    }
    return str;
}

console.log("Chaining result:", withChaining());
console.log("Loops result:", withLoops());

// ============================================================================
// SECTION 8: PRACTICE EXERCISES
// ============================================================================

/**
 * 8.1: EXERCISE 1 — Basic map
 */

console.log("\n--- 8.1: Exercise 1 (Basic Map) ---");

// Question: Get an array of just the marks
const justMarks = students.map(s => s.marks);
console.log("Marks:", justMarks); // [85, 55, 90, 45, 78]

/**
 * 8.2: EXERCISE 2 — Basic filter
 */

console.log("\n--- 8.2: Exercise 2 (Basic Filter) ---");

// Question: Get students with rollNumber < 103
const earlyRollNumbers = students.filter(s => s.rollNumber < 103);
console.log("Early roll numbers:", earlyRollNumbers);

/**
 * 8.3: EXERCISE 3 — Reduce for max
 */

console.log("\n--- 8.3: Exercise 3 (Reduce Max) ---");

// Question: Find student with minimum marks
const lowestMarker = students.reduce((minStudent, s) => {
    return s.marks < minStudent.marks ? s : minStudent;
});
console.log("Lowest marker:", lowestMarker); // Diana (45)

/**
 * 8.4: EXERCISE 4 — Chain operations
 */

console.log("\n--- 8.4: Exercise 4 (Chaining) ---");

// Question: Get names of students with marks between 60 and 85
const namesInRange = students
    .filter(s => s.marks >= 60 && s.marks <= 85)
    .map(s => s.name);
console.log("Names in range [60-85]:", namesInRange); // ["Alice", "Eve"]

/**
 * 8.5: EXERCISE 5 — Reduce with complex logic
 */

console.log("\n--- 8.5: Exercise 5 (Reduce Complex) ---");

// Question: Create object with { marks: [names with those marks] }
const markToNames = students.reduce((acc, s) => {
    if (!acc[s.marks]) acc[s.marks] = [];
    acc[s.marks].push(s.name);
    return acc;
}, {});
console.log("Marks to names:", markToNames);

// ============================================================================
// SECTION 9: KEY TAKEAWAYS FOR INTERVIEWS
// ============================================================================

console.log("\n--- 9: Key Takeaways ---");

/*
KEY TAKEAWAYS:

1. MAP — Transform elements
   → Always returns new array
   → Use for data transformation
   → Chainable with filter, reduce

2. FILTER — Select elements
   → Returns new array with subset of elements
   → Condition must return boolean
   → Chainable with map, reduce

3. REDUCE — Aggregate to single value
   → Accumulates result via callback
   → Optional initial value important
   → Can also return array/object (not just primitives)

4. Polyfills
   → Understand how these work under the hood
   → Shows your understanding of JavaScript internals
   → Common interview follow-up question

5. Common Interview Pattern
   → Chain filter + map + reduce
   → Shows functional programming understanding
   → Solve the problem in one expression

6. Edge Cases
   → Empty arrays
   → Single element arrays
   → reduce with/without initial value
   → Always consider these in interviews

7. Performance
   → All are O(n) individually
   → Chaining doesn't add complexity (still O(n))
   → Better than nested loops

8. Functional over Imperative
   → Prefer map/filter/reduce over forEach loops
   → Clearer intent, easier to reason about
   → Encouraged in modern JavaScript and React
*/

console.log("\n--- All examples complete ---");
