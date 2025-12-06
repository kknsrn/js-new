/**
 * var vs let vs const — Complete Interview Guide
 * 
 * This guide covers the core differences between var, let, and const:
 * scope, shadowing, redeclaration, hoisting, and the temporal dead zone.
 * Includes theory, code examples, and common interview questions.
 * 
 * Tailored for ~4 years experience level.
 */

// ============================================================================
// SECTION 1: SCOPE AND SHADOWING
// ============================================================================

/**
 * 1.1: SCOPE DIFFERENCES
 * 
 * var    → function-scoped (or globally-scoped at top level)
 * let    → block-scoped (accessible only within the nearest block)
 * const  → block-scoped (accessible only within the nearest block)
 */

console.log("\n--- 1.1: Scope Differences ---");

// Example 1: var is function-scoped
function exampleVar() {
    if (true) {
        var x = "I am var";
    }
    console.log(x); // "I am var" — accessible outside the if block
}
exampleVar();

// Example 2: let is block-scoped
function exampleLet() {
    if (true) {
        let y = "I am let";
    }
    // console.log(y); // ReferenceError: y is not defined — NOT accessible outside block
}
exampleLet();

// Example 3: const is block-scoped (same as let in terms of scope)
function exampleConst() {
    if (true) {
        const z = "I am const";
    }
    // console.log(z); // ReferenceError: z is not defined
}
exampleConst();

/**
 * 1.2: VARIABLE SHADOWING
 * 
 * Shadowing occurs when an inner variable with the same name temporarily
 * "overwrites" the outer one within its block.
 * 
 * Rules:
 * - Shadowing var with let/const is allowed.
 * - Shadowing let/const with var in the same scope is NOT allowed (throws error).
 */

console.log("\n--- 1.2: Variable Shadowing ---");

// Example 1: Shadowing var with let (allowed)
function shadowVarWithLet() {
    var outer = "outer var";
    {
        let outer = "inner let";
        console.log(outer); // "inner let" — inner let shadows outer var
    }
    console.log(outer); // "outer var" — outer var still exists
}
shadowVarWithLet();

// Example 2: Shadowing let with var in same scope (NOT allowed)
// This would throw an error if uncommented:
/*
function shadowLetWithVar() {
  let x = "let";
  var x = "var"; // SyntaxError: Identifier 'x' has already been declared
}
*/

// Example 3: let in outer scope, var in inner scope (allowed, different scopes)
function shadowAcrossScopes() {
    let outer = "let outer";
    {
        var inner = "var inner"; // Different scope/block
        console.log(outer); // "let outer"
    }
    // console.log(inner); // Actually accessible (var is function-scoped)
}
shadowAcrossScopes();

// ============================================================================
// SECTION 2: DECLARATION, INITIALIZATION, AND UPDATES
// ============================================================================

/**
 * 2.1: REDECLARATION
 * 
 * var    → CAN be redeclared in the same scope
 * let    → CANNOT be redeclared in the same scope
 * const  → CANNOT be redeclared in the same scope
 */

console.log("\n--- 2.1: Redeclaration ---");

// Example 1: var can be redeclared
function redeclareVar() {
    var a = 1;
    var a = 2; // No error
    console.log(a); // 2
}
redeclareVar();

// Example 2: let cannot be redeclared
// Uncomment to see error:
/*
function redeclareLet() {
  let b = 1;
  let b = 2; // SyntaxError: Identifier 'b' has already been declared
}
*/

// Example 3: const cannot be redeclared
/*
function redeclareConst() {
  const c = 1;
  const c = 2; // SyntaxError: Identifier 'c' has already been declared
}
*/

/**
 * 2.2: INITIALIZATION AT DECLARATION
 * 
 * var    → Can be declared WITHOUT initialization (defaults to undefined)
 * let    → Can be declared WITHOUT initialization (stays undefined until assigned)
 * const  → MUST be initialized at declaration (throws error if not)
 */

console.log("\n--- 2.2: Initialization ---");

// Example 1: var without initialization
var uninitializedVar;
console.log(uninitializedVar); // undefined

// Example 2: let without initialization
let uninitializedLet;
console.log(uninitializedLet); // undefined

// Example 3: const without initialization (ERROR)
/*
const uninitializedConst; // SyntaxError: Missing initializer in const declaration
*/

/**
 * 2.3: REASSIGNMENT
 * 
 * var    → CAN be reassigned
 * let    → CAN be reassigned
 * const  → CANNOT be reassigned (throws "Assignment to constant variable")
 *          BUT objects/arrays can have their properties/elements mutated
 */

console.log("\n--- 2.3: Reassignment ---");

// Example 1: var and let can be reassigned
var varValue = 1;
varValue = 2;
console.log(varValue); // 2

let letValue = 1;
letValue = 2;
console.log(letValue); // 2

// Example 2: const cannot be reassigned
const constValue = 1;
// constValue = 2; // TypeError: Assignment to constant variable

// Example 3: const object — value cannot be reassigned, but properties can be mutated
const constObj = { name: "John" };
// constObj = { name: "Jane" }; // ERROR: Assignment to constant variable
constObj.name = "Jane"; // OK: mutation is allowed
console.log(constObj); // { name: 'Jane' }

// Example 4: const array — reference cannot be reassigned, but elements can be modified
const constArr = [1, 2, 3];
// constArr = [4, 5, 6]; // ERROR: Assignment to constant variable
constArr[0] = 99; // OK: mutation is allowed
console.log(constArr); // [99, 2, 3]

// ============================================================================
// SECTION 3: EXECUTION CONTEXT AND HOISTING
// ============================================================================

/**
 * 3.1: JAVASCRIPT EXECUTION PHASES
 * 
 * JavaScript execution has TWO phases:
 * 
 * CREATION PHASE:
 * - Engine creates the global object (window in browsers, global in Node.js)
 * - Sets up memory for variables and functions
 * - HOISTS var declarations and assigns them 'undefined'
 * - HOISTS function declarations with their full definitions
 * - let/const are hoisted but NOT initialized (placed in Temporal Dead Zone)
 * 
 * EXECUTION PHASE:
 * - Engine runs code line by line
 * - Assigns actual values to variables
 * - Executes function calls
 */

console.log("\n--- 3.1: Execution Phases ---");

// Example 1: var hoisting — accessible before declaration
function hoistingVarExample() {
    console.log("a before declaration:", a); // undefined (hoisted, not yet initialized)
    var a = 5;
    console.log("a after assignment:", a); // 5
}
hoistingVarExample();

// Example 2: Function hoisting — function definition is available before declaration
console.log("Calling hoistedFunc before declaration:");
console.log(hoistedFunc()); // Works fine, returns "I am hoisted"

function hoistedFunc() {
    return "I am hoisted";
}

// Example 3: Function expression hoisting (different from function declaration)
// Uncomment to see error:
/*
console.log(funcExpression()); // TypeError: funcExpression is not a function
var funcExpression = function() {
  return "I am a function expression";
};
*/

/**
 * 3.2: HOISTING SUMMARY TABLE
 * 
 * Declaration Type  | Hoisted? | Initialized? | Value Before Init | Accessible Before?
 * ─────────────────────────────────────────────────────────────────────────────────
 * var               | Yes      | Yes (undefind)| undefined         | Yes (gives undefined)
 * let               | Yes*     | No (TDZ)     | (TDZ)             | No (ReferenceError)
 * const             | Yes*     | No (TDZ)     | (TDZ)             | No (ReferenceError)
 * function decl     | Yes      | Yes (full)   | function          | Yes
 * function expr     | Partial* | No           | undefined/TDZ     | Depends on var/let/const
 * 
 * * Hoisted to Temporal Dead Zone (see section 4)
 */

// ============================================================================
// SECTION 4: TEMPORAL DEAD ZONE (TDZ)
// ============================================================================

/**
 * 4.1: WHAT IS THE TEMPORAL DEAD ZONE?
 * 
 * The Temporal Dead Zone (TDZ) is the period between:
 * - Entering a scope and
 * - The line where a let/const variable is initialized
 * 
 * During TDZ:
 * - The variable exists but is uninitialized
 * - Accessing it throws ReferenceError: "Cannot access before initialization"
 * - Even typeof will throw (unlike for undefined variables)
 */

console.log("\n--- 4.1: Temporal Dead Zone ---");

// Example 1: TDZ with let
function tdzLetExample() {
    console.log(typeof x); // ReferenceError: Cannot access 'x' before initialization
    // ↑ This line is in the TDZ for 'x'
    let x = 5;
    console.log(x); // 5 (after initialization, TDZ ends)
}
// Uncomment to run:
// tdzLetExample();

// Example 2: TDZ with const (same behavior as let)
function tdzConstExample() {
    // Accessing c here would throw error
    const c = 10;
    console.log(c); // 10
}
tdzConstExample();

// Example 3: Comparison with var and TDZ
function tdzComparison() {
    console.log(typeof varX); // undefined (var is not in TDZ, just uninitialized)
    var varX = 1;

    // console.log(typeof letY); // ReferenceError (let is in TDZ)
    let letY = 2;
}
tdzComparison();

/**
 * 4.2: PRACTICAL TDZ EXAMPLE — INTERVIEW QUESTION
 * 
 * This is a classic interview question that tests understanding of TDZ.
 */

console.log("\n--- 4.2: Practical Interview Example ---");

function tdzInterviewQuestion() {
    console.log("a:", a); // What is logged?
    console.log("b:", typeof b); // What is logged?
    // console.log("c:", c); // What happens?

    var a = 1;
    let b = 2;
    const c = 3;
}

// ANSWERS (without running to avoid errors):
// "a: undefined"           — var is hoisted and initialized to undefined
// "b:" then ReferenceError — let is in TDZ, typeof still throws
// "c:" would throw error   — const is in TDZ

// ============================================================================
// SECTION 5: INTERVIEW QUESTIONS AND ANSWERS
// ============================================================================

/**
 * 5.1: QUESTION 1 — What is logged?
 */

console.log("\n--- 5.1: Interview Question 1 ---");

function q1() {
    console.log(x); // ?
    var x = 5;
}

// ANSWER: undefined (var x is hoisted and initialized to undefined)
// q1(); // logs: undefined

/**
 * 5.2: QUESTION 2 — What is logged?
 */

console.log("\n--- 5.2: Interview Question 2 ---");

// Uncomment to see the error:
/*
function q2() {
  console.log(y); // ?
  let y = 5;
}

q2(); // ReferenceError: Cannot access 'y' before initialization
*/

/**
 * 5.3: QUESTION 3 — What is logged?
 */

console.log("\n--- 5.3: Interview Question 3 ---");

/*
function q3() {
  if (true) {
    var a = 1;
    let b = 2;
  }
  console.log(a); // ?
  console.log(b); // ?
}

q3(); // logs: 1, then ReferenceError: b is not defined
*/

/**
 * 5.4: QUESTION 4 — Loop scope difference
 */

console.log("\n--- 5.4: Interview Question 4 (Loop Scope) ---");

// Using var (function-scoped)
function loopWithVar() {
    for (var i = 0; i < 3; i++) { }
    console.log("After loop, i =", i); // 3 (i is accessible outside loop)
}
loopWithVar();

// Using let (block-scoped)
function loopWithLet() {
    for (let j = 0; j < 3; j++) { }
    // console.log(j); // ReferenceError: j is not defined
}
loopWithLet();

// Classic closure problem with var
function closureProblemVar() {
    var funcs = [];
    for (var i = 0; i < 3; i++) {
        funcs.push(function () {
            return i;
        });
    }
    console.log("Closure with var:");
    console.log(funcs[0]()); // 3 (not 0 — i was incremented to 3)
    console.log(funcs[1]()); // 3
    console.log(funcs[2]()); // 3
}
closureProblemVar();

// Solution with let (each iteration gets its own binding)
function closureSolutionLet() {
    var funcs = [];
    for (let i = 0; i < 3; i++) {
        funcs.push(function () {
            return i;
        });
    }
    console.log("Closure with let:");
    console.log(funcs[0]()); // 0 (each i is block-scoped to the iteration)
    console.log(funcs[1]()); // 1
    console.log(funcs[2]()); // 2
}
closureSolutionLet();

/**
 * 5.5: QUESTION 5 — Shadowing and scope
 */

console.log("\n--- 5.5: Interview Question 5 (Shadowing) ---");

function shadowingExample() {
    var x = "outer";
    {
        let x = "inner";
        console.log("Inner block:", x); // "inner"
    }
    console.log("Outer scope:", x); // "outer"
}
shadowingExample();

// ============================================================================
// SECTION 6: BEST PRACTICES AND RECOMMENDATIONS
// ============================================================================

/**
 * 6.1: MODERN JAVASCRIPT BEST PRACTICES
 * 
 * 1. AVOID var → var has confusing scoping and hoisting behavior
 * 
 * 2. PREFER const by default
 *    - Makes intent clear: this value should not be reassigned
 *    - Prevents accidental reassignment
 *    - Encourages immutable coding patterns (important for React)
 * 
 * 3. USE let when reassignment is necessary
 *    - Explicitly shows a variable will be modified
 *    - Block-scoped prevents unexpected scope leaks
 * 
 * 4. UNDERSTAND hoisting and TDZ
 *    - Declare variables at the top of their scope
 *    - Avoid accessing before initialization
 *    - Use ESLint to catch TDZ errors early
 */

console.log("\n--- 6.1: Best Practices ---");

// ❌ AVOID (old style with var)
function oldStyle() {
    for (var i = 0; i < 5; i++) {
        // ...
    }
    console.log(i); // i leaks out of loop scope
}

// ✅ PREFER (modern style with const/let)
function modernStyle() {
    for (let i = 0; i < 5; i++) {
        // ...
    }
    // console.log(i); // ReferenceError: i is not defined (as expected)
}

// ✅ REACT EXAMPLE (prefer const for state)
function ReactExample() {
    const [count, setCount] = React.useState(0); // const — no reassignment needed
    const handleClick = () => setCount(c => c + 1); // const for callbacks

    let computedValue = count * 2; // let only if reassignment is needed

    return `Count: ${count}`;
}

// ============================================================================
// SECTION 7: SUMMARY COMPARISON TABLE
// ============================================================================

console.log("\n--- 7: Summary Comparison Table ---");

/*
┌──────────────────┬────────────┬────────────┬────────────────────┐
│ Feature          │ var        │ let        │ const              │
├──────────────────┼────────────┼────────────┼────────────────────┤
│ Scope            │ Function   │ Block      │ Block              │
│ Redeclaration    │ Yes        │ No         │ No                 │
│ Reassignment     │ Yes        │ Yes        │ No                 │
│ Initialization Required    │ No         │ No         │ Yes                │
│ Hoisted          │ Yes        │ Yes (TDZ)  │ Yes (TDZ)          │
│ TDZ              │ No         │ Yes        │ Yes                │
│ Best For         │ Avoid      │ Loops,     │ Default choice     │
│                  │            │ reassign   │                    │
└──────────────────┴────────────┴────────────┴────────────────────┘
*/

// ============================================================================
// SECTION 8: PRACTICE EXERCISES
// ============================================================================

console.log("\n--- 8: Practice Exercises ---");

/**
 * Exercise 1: What will be logged? (Easy)
 */
console.log("Exercise 1:");
function ex1() {
    console.log(a);
    var a = 10;
}
// ANSWER: undefined

/**
 * Exercise 2: What will be logged? (Easy)
 */
console.log("Exercise 2:");
function ex2() {
    if (true) {
        var x = 1;
        let y = 2;
    }
    console.log(x); // ?
    // console.log(y); // ? (would error)
}
// ANSWER: 1, then ReferenceError for y

/**
 * Exercise 3: Fix the closure bug (Intermediate)
 */
console.log("Exercise 3 (Fix the bug):");

// Buggy code with var
function buggyFunctionMap() {
    var arr = [];
    for (var i = 0; i < 3; i++) {
        arr.push(() => i);
    }
    return arr.map(fn => fn());
}
// Result: [3, 3, 3] — BUG!

// Fixed code with let
function fixedFunctionMap() {
    var arr = [];
    for (let i = 0; i < 3; i++) {
        arr.push(() => i);
    }
    return arr.map(fn => fn());
}
console.log("Buggy result:", buggyFunctionMap()); // [3, 3, 3]
console.log("Fixed result:", fixedFunctionMap()); // [0, 1, 2]

/**
 * Exercise 4: Identify the error (Advanced)
 */
console.log("Exercise 4 (Error identification):");

/*
function ex4() {
  let x = 1;
  var x = 2; // SyntaxError: Identifier 'x' has already been declared
}
*/

// ANSWER: Cannot shadow let with var in same scope

// ============================================================================
// SECTION 9: KEY TAKEAWAYS FOR INTERVIEWS
// ============================================================================

/*
KEY TAKEAWAYS:

1. var is function-scoped; let/const are block-scoped
   → Use let/const in modern JavaScript

2. Hoisting behavior differs:
   → var is hoisted and initialized to undefined
   → let/const are hoisted but placed in TDZ (throws error if accessed)

3. Redeclaration differs:
   → var can be redeclared; let/const cannot

4. const prevents reassignment (but not mutation of objects/arrays)
   → Prefer const by default in modern code

5. Temporal Dead Zone is the period before a let/const is initialized
   → Accessing in TDZ throws ReferenceError

6. Common interview question: loop scope and closures
   → Using var in loops causes all closures to reference the final value
   → Using let creates a new binding for each iteration

7. Best practice: const > let > var (almost never use var)
   → Encourages immutable coding and prevents mistakes
*/

console.log("\n--- All examples complete ---");
