/**
 * JavaScript Functions — Complete Interview Guide
 * 
 * This guide covers:
 * - Function declarations vs expressions
 * - IIFEs (Immediately Invoked Function Expressions)
 * - Scope and hoisting behavior
 * - Parameters vs arguments
 * - Rest/spread operators
 * - Callbacks
 * - Arrow functions vs normal functions
 * - this binding differences
 * 
 * Tailored for ~4 years experience level.
 */

// ============================================================================
// SECTION 1: FUNCTION TYPES AND FIRST-CLASS CITIZENS
// ============================================================================

/**
 * 1.1: FUNCTION DECLARATION
 * 
 * Characteristics:
 * - Named function
 * - Hoisted to top (fully available before definition)
 * - Can be called before declaration
 * - Uses function keyword
 */

console.log("\n--- 1.1: Function Declaration ---");

// Can call before declaration due to hoisting
console.log("Calling before declaration:", declaredFunc(5)); // Works!

function declaredFunc(x) {
    return x * 2;
}

console.log("Calling after declaration:", declaredFunc(5)); // 10

/**
 * 1.2: FUNCTION EXPRESSION
 * 
 * Characteristics:
 * - Function assigned to variable
 * - NOT fully hoisted (variable hoisted as undefined, function not available)
 * - Can be named or anonymous
 * - Callable only after assignment
 */

console.log("\n--- 1.2: Function Expression ---");

// This would error if called before assignment:
// console.log(expressedFunc(5)); // TypeError: expressedFunc is not a function

const expressedFunc = function (x) {
    return x * 3;
};

console.log("Function expression result:", expressedFunc(5)); // 15

// Named function expression
const namedExpr = function namedFunction(x) {
    return x * 4;
};

console.log("Named expression result:", namedExpr(5)); // 20
// console.log(namedFunction(5)); // ReferenceError: namedFunction not defined (name is local to function)

/**
 * 1.3: ANONYMOUS FUNCTION
 * 
 * A function without a name, typically used as:
 * - Callback
 * - Function expression
 * - Arrow function
 */

console.log("\n--- 1.3: Anonymous Functions ---");

const anonFunc = function (x) {
    return x + 10;
};

console.log("Anonymous function:", anonFunc(5)); // 15

// Anonymous as callback
const numbersAnon = [1, 2, 3];
const doubledAnon = numbersAnon.map(function (n) {
    return n * 2;
});
console.log("Doubled via anonymous:", doubledAnon); // [2, 4, 6]

/**
 * 1.4: FIRST-CLASS CITIZENS
 * 
 * Functions can be:
 * - Assigned to variables
 * - Passed as arguments
 * - Returned from functions
 * - Stored in data structures
 */

console.log("\n--- 1.4: Functions as First-Class Citizens ---");

// Assign to variable
const add = (a, b) => a + b;

// Pass as argument
function applyOperation(x, y, operation) {
    return operation(x, y);
}
console.log("Apply operation (add):", applyOperation(5, 3, add)); // 8

// Return from function
function createMultiplier(factor) {
    return function (x) {
        return x * factor;
    };
}
const double = createMultiplier(2);
console.log("Returned function result:", double(5)); // 10

// Store in data structure
const operations = {
    add: (a, b) => a + b,
    subtract: (a, b) => a - b,
    multiply: (a, b) => a * b
};
console.log("Stored function result:", operations.multiply(4, 5)); // 20

// ============================================================================
// SECTION 2: IIFE (IMMEDIATELY INVOKED FUNCTION EXPRESSIONS)
// ============================================================================

/**
 * 2.1: BASIC IIFE
 * 
 * Syntax: (function() { ... })()
 * 
 * Purpose:
 * - Execute function immediately
 * - Create isolated scope
 * - Avoid polluting global namespace
 * - Create private variables
 */

console.log("\n--- 2.1: Basic IIFE ---");

// IIFE with result
const result = (function () {
    const privateVar = "I am private";
    return privateVar + " - cannot access outside";
})();

console.log("IIFE result:", result);
// console.log(privateVar); // ReferenceError: privateVar not defined

/**
 * 2.2: IIFE WITH PARAMETERS
 */

console.log("\n--- 2.2: IIFE with Parameters ---");

(function (name, age) {
    console.log("IIFE with params: " + name + " is " + age + " years old");
})("Alice", 25);

/**
 * 2.3: NESTED IIFE AND CLOSURE
 */

console.log("\n--- 2.3: Nested IIFE with Closure ---");

const counterResult = (function () {
    let count = 0; // Private variable

    return (function () {
        count++;
        return "Count: " + count;
    })(); // Immediately invoke the inner function
})();

console.log("Nested IIFE result:", counterResult); // "Count: 1"

/**
 * 2.4: IIFE FOR MODULE PATTERN (Creating private state)
 */

console.log("\n--- 2.4: IIFE Module Pattern ---");

const calculator = (function () {
    let result = 0; // Private

    return {
        add: function (x) {
            result += x;
            return result;
        },
        subtract: function (x) {
            result -= x;
            return result;
        },
        getResult: function () {
            return result;
        }
    };
})();

console.log("Calculator add(5):", calculator.add(5)); // 5
console.log("Calculator subtract(2):", calculator.subtract(2)); // 3
console.log("Calculator result:", calculator.getResult()); // 3

// ============================================================================
// SECTION 3: SCOPE AND HOISTING
// ============================================================================

/**
 * 3.1: FUNCTION SCOPE
 * 
 * Local variables in a function are not accessible outside
 * Variables shadow outer scope variables with same name
 */

console.log("\n--- 3.1: Function Scope ---");

const globalX = "global";

function scopeExample() {
    const localX = "local";
    console.log("Inside function - localX:", localX);
    console.log("Inside function - globalX:", globalX);
}

scopeExample();
// console.log(localX); // ReferenceError: localX not defined
console.log("Outside function - globalX:", globalX);

// Variable shadowing
const shadowGlobal = "global value";

function shadowExample() {
    const shadowGlobal = "local value";
    console.log("Shadowed variable:", shadowGlobal); // "local value"
}

shadowExample();
console.log("Original global:", shadowGlobal); // "global value"

/**
 * 3.2: HOISTING IN FUNCTIONS
 */

console.log("\n--- 3.2: Function Hoisting ---");

// Function declarations are fully hoisted
console.log("Call hoisted function:", hoistedFunc()); // "I am hoisted!"

function hoistedFunc() {
    return "I am hoisted!";
}

/**
 * 3.3: VARIABLE HOISTING INSIDE FUNCTION (var overwrites global)
 */

console.log("\n--- 3.3: Variable Hoisting Inside Function ---");

const globalY = "global";

function hoistingExample() {
    console.log("y at start of function:", y); // undefined (hoisted, not yet assigned)
    var y = "local";
    console.log("y after assignment:", y); // "local"
}

hoistingExample();
console.log("y outside function:", globalY); // "global" (not affected)

/**
 * 3.4: FOR LOOP WITH VAR vs LET AND setTimeout
 * 
 * Classic closure issue demonstrating scope differences
 */

console.log("\n--- 3.4: For Loop Scope with setTimeout ---");

// Using var — all callbacks reference same i
function forLoopVar() {
    console.log("For loop with var:");
    for (var i = 0; i < 3; i++) {
        setTimeout(function () {
            console.log("var i:", i); // Will print 3, 3, 3
        }, 0);
    }
}

// Using let — each iteration gets its own i
function forLoopLet() {
    console.log("For loop with let:");
    for (let i = 0; i < 3; i++) {
        setTimeout(function () {
            console.log("let i:", i); // Will print 0, 1, 2
        }, 0);
    }
}

forLoopVar();
// forLoopLet(); // Uncomment to see different behavior

/**
 * 3.5: INTERVIEW QUESTION — Output based
 * 
 * What is logged?
 */

console.log("\n--- 3.5: Interview Question - Hoisting Output ---");

function interviewQuestion1() {
    console.log("x:", x); // ?
    var x = 5;
    console.log("x:", x); // ?
}

// interviewQuestion1();
// ANSWER:
// x: undefined (var x is hoisted and initialized to undefined)
// x: 5 (after assignment)

// ============================================================================
// SECTION 4: PARAMETERS vs ARGUMENTS
// ============================================================================

/**
 * 4.1: TERMINOLOGY
 * 
 * Parameters: Variables in function definition
 * Arguments: Values passed when calling function
 */

console.log("\n--- 4.1: Parameters vs Arguments ---");

// x and y are PARAMETERS
function add(x, y) {
    return x + y;
}

// 3 and 4 are ARGUMENTS
console.log("add(3, 4):", add(3, 4)); // 7

/**
 * 4.2: arguments OBJECT (in normal functions, not arrow)
 * 
 * Array-like object containing all arguments passed
 */

console.log("\n--- 4.2: arguments Object ---");

function showArguments(a, b) {
    console.log("a:", a);
    console.log("b:", b);
    console.log("arguments:", arguments); // [1, 2, 3]
    console.log("arguments.length:", arguments.length); // 3
    console.log("Extra argument:", arguments[2]); // 3
}

showArguments(1, 2, 3); // Extra argument passed

/**
 * 4.3: REST PARAMETERS (...rest)
 * 
 * Collects remaining arguments into an array
 * Must be last parameter
 */

console.log("\n--- 4.3: Rest Parameters ---");

// rest parameters
function sum(first, ...rest) {
    console.log("first:", first);
    console.log("rest:", rest);
    return first + rest.reduce((acc, n) => acc + n, 0);
}

console.log("sum(1, 2, 3, 4):", sum(1, 2, 3, 4)); // 10

// Multiple fixed parameters
function describe(type, ...details) {
    console.log("Type:", type);
    console.log("Details:", details);
}

describe("error", "Something", "went", "wrong");

/**
 * 4.4: SPREAD OPERATOR (...spread)
 * 
 * Expands array into individual elements
 * Opposite of rest parameters
 */

console.log("\n--- 4.4: Spread Operator ---");

const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

// Spread in array
const combined = [...arr1, ...arr2];
console.log("Combined array:", combined); // [1, 2, 3, 4, 5, 6]

// Spread in function call
const numbers1 = [10, 20, 30];
console.log("Max of array:", Math.max(...numbers1)); // 30

// Spread in object
const obj1 = { a: 1, b: 2 };
const obj2 = { ...obj1, c: 3 };
console.log("Spread in object:", obj2); // { a: 1, b: 2, c: 3 }

/**
 * 4.5: GOTCHA — REST PARAMETER MUST BE LAST
 */

console.log("\n--- 4.5: Rest Parameter Rules ---");

// ✅ Correct: rest is last
function correct(a, b, ...rest) {
    return { a, b, rest };
}
console.log(correct(1, 2, 3, 4)); // { a: 1, b: 2, rest: [3, 4] }

// ❌ Wrong (would be syntax error):
// function wrong(a, ...rest, b) { } // SyntaxError

// ============================================================================
// SECTION 5: CALLBACKS
// ============================================================================

/**
 * 5.1: WHAT IS A CALLBACK?
 * 
 * A function passed to another function that is invoked inside
 * 
 * Common uses:
 * - Event listeners
 * - setTimeout/setInterval
 * - Array methods (map, filter, reduce)
 * - Async operations (promises, async/await)
 */

console.log("\n--- 5.1: Callback Definition ---");

// Simple callback example
function greet(name, callback) {
    console.log("Hello, " + name);
    callback();
}

greet("Alice", function () {
    console.log("Nice to meet you!");
});

/**
 * 5.2: CALLBACKS WITH ARRAY METHODS
 */

console.log("\n--- 5.2: Callbacks with Array Methods ---");

const nums = [1, 2, 3, 4, 5];

// map callback
const doubledNums = nums.map(function (n) {
    return n * 2;
});
console.log("Doubled:", doubledNums);

// filter callback
const evens = nums.filter(function (n) {
    return n % 2 === 0;
});
console.log("Evens:", evens);

// reduce callback
const sum1 = nums.reduce(function (acc, n) {
    return acc + n;
}, 0);
console.log("Sum:", sum1);

/**
 * 5.3: CALLBACK WITH setTimeout
 */

console.log("\n--- 5.3: Callback with setTimeout ---");

function delayedCallback() {
    console.log("Before timeout");
    setTimeout(function () {
        console.log("After 1 second (callback executed)");
    }, 1000);
}

// delayedCallback(); // Uncomment to see with 1 second delay

/**
 * 5.4: CALLBACK HELL (Pyramid of Doom)
 * 
 * Multiple nested callbacks become hard to read
 * Solution: Promises, async/await
 */

console.log("\n--- 5.4: Callback Hell ---");

function fetchUser(id, callback) {
    setTimeout(function () {
        callback({ id: id, name: "User" + id });
    }, 0);
}

// Nested callbacks (hard to read)
/*
fetchUser(1, function(user) {
  fetchUser(2, function(user2) {
    fetchUser(3, function(user3) {
      console.log(user, user2, user3);
    });
  });
});
*/

// Better with promises or async/await (see promises guide)

// ============================================================================
// SECTION 6: ARROW FUNCTIONS vs NORMAL FUNCTIONS
// ============================================================================

/**
 * 6.1: SYNTAX DIFFERENCES
 */

console.log("\n--- 6.1: Arrow Function Syntax ---");

// Normal function
const normalFunc = function (x) {
    return x * 2;
};

// Arrow function — long form
const arrowLongForm = (x) => {
    return x * 2;
};

// Arrow function — short form (implicit return)
const arrowShortForm = (x) => x * 2;

// Arrow function — no params
const noParams = () => "Hello";

// Arrow function — single param (parentheses optional)
const singleParam = x => x * 2;

console.log("Normal:", normalFunc(5));
console.log("Arrow long:", arrowLongForm(5));
console.log("Arrow short:", arrowShortForm(5));
console.log("No params:", noParams());
console.log("Single param:", singleParam(5));

/**
 * 6.2: ARROW FUNCTIONS DO NOT HAVE arguments OBJECT
 */

console.log("\n--- 6.2: arguments Object Difference ---");

// Normal function has arguments
function normalWithArgs(a, b) {
    console.log("Normal arguments:", arguments); // [1, 2, 3]
    console.log("arguments.length:", arguments.length); // 3
}

// Arrow function does NOT have arguments (undefined)
const arrowWithArgs = (a, b) => {
    // console.log("Arrow arguments:", arguments); // ReferenceError
    // Instead, use rest parameters:
};

normalWithArgs(1, 2, 3);

// Correct way for arrow functions — use rest
const arrowProper = (...args) => {
    console.log("Arrow rest params:", args); // [1, 2, 3]
};

arrowProper(1, 2, 3);

/**
 * 6.3: THIS BINDING — MOST IMPORTANT DIFFERENCE
 * 
 * Normal functions:
 * - this is dynamically bound (depends on how called)
 * - this in object method = the object
 * - this in constructor = new instance
 * - this in function call = undefined (strict) or global (non-strict)
 * 
 * Arrow functions:
 * - this is lexically bound (inherits from surrounding scope)
 * - Cannot be changed with call, apply, bind
 * - No own this — uses parent's this
 */

console.log("\n--- 6.3: this Binding ---");

// Example 1: Object method with normal function
const user1 = {
    username: "Alice",
    greet: function () {
        console.log("Normal function this.username:", this.username); // "Alice"
    }
};

user1.greet();

// Example 2: Object method with arrow function
const user2 = {
    username: "Bob",
    greet: () => {
        console.log("Arrow function this.username:", this.username); // undefined (this is global/window)
    }
};

user2.greet();

// Example 3: Practical issue — event handlers
class Button {
    constructor(label) {
        this.label = label;
    }

    // ✅ Correct with arrow function
    handleClickArrow = () => {
        console.log("Arrow handler - label:", this.label); // "Button1"
    }

    // ❌ Problem with normal function
    handleClickNormal = function () {
        // console.log("Normal handler - label:", this.label); // undefined (this is event target)
    }
}

const btn = new Button("Button1");
btn.handleClickArrow();

/**
 * 6.4: THIS BINDING WITH call, apply, bind
 * 
 * Normal functions: can change this with call/apply/bind
 * Arrow functions: this cannot be changed
 */

console.log("\n--- 6.4: call, apply, bind ---");

const person = {
    name: "Charlie",
    getName: function () {
        return this.name;
    }
};

// call changes this
console.log("call result:", person.getName.call({ name: "David" })); // "David"

// apply also changes this
console.log("apply result:", person.getName.apply({ name: "Eve" })); // "Eve"

// bind returns new function with fixed this
const boundGetName = person.getName.bind({ name: "Frank" });
console.log("bind result:", boundGetName()); // "Frank"

// Arrow function — this cannot be changed
const arrowGetName = () => {
    return "Arrow (this ignored)";
};

console.log("Arrow call:", arrowGetName.call({ name: "Grace" })); // "Arrow (this ignored)"

// ============================================================================
// SECTION 7: INTERVIEW QUESTIONS — OUTPUT BASED
// ============================================================================

/**
 * 7.1: QUESTION 1 — Hoisting and scope
 * 
 * What is logged?
 */

console.log("\n--- 7.1: Interview Q1 - Output ---");

function q1() {
    console.log("x:", x); // ?
    console.log("y:", y); // ?
    var x = 5;
    let y = 10;
}

// q1();
// ANSWER:
// x: undefined (var hoisted, initialized to undefined)
// y: ReferenceError (let in TDZ — cannot access before initialization)

/**
 * 7.2: QUESTION 2 — Closure with setTimeout
 * 
 * What is logged?
 */

console.log("\n--- 7.2: Interview Q2 - setTimeout Closure ---");

function q2() {
    for (var i = 0; i < 3; i++) {
        setTimeout(function () {
            console.log("i:", i);
        }, 0);
    }
}

// q2();
// ANSWER: 3, 3, 3 (all callbacks see final i value)

/**
 * 7.3: QUESTION 3 — Arrow function this
 * 
 * What is logged?
 */

console.log("\n--- 7.3: Interview Q3 - Arrow this ---");

const obj = {
    value: 42,
    arrowFunc: () => {
        console.log("Arrow this.value:", this.value); // undefined (global this)
    },
    normalFunc: function () {
        console.log("Normal this.value:", this.value); // 42 (obj's this)
    }
};

obj.arrowFunc();
obj.normalFunc();

/**
 * 7.4: QUESTION 4 — Function hoisting vs variable hoisting
 * 
 * What is logged?
 */

console.log("\n--- 7.4: Interview Q4 - Function vs Var Hoisting ---");

function q4() {
    console.log("x:", x); // ?
    console.log(typeof myFunc); // ?

    var x = 1;
    function myFunc() {
        return "I am hoisted";
    }
}

// q4();
// ANSWER:
// x: undefined (var hoisted)
// typeof myFunc: "function" (function fully hoisted)

/**
 * 7.5: QUESTION 5 — Rest parameters
 * 
 * What is logged?
 */

console.log("\n--- 7.5: Interview Q5 - Rest Parameters ---");

function q5(a, b, ...rest) {
    console.log("a:", a);
    console.log("b:", b);
    console.log("rest:", rest);
}

q5(1, 2, 3, 4, 5);
// ANSWER:
// a: 1
// b: 2
// rest: [3, 4, 5]

// ============================================================================
// SECTION 8: BEST PRACTICES
// ============================================================================

/**
 * 8.1: WHEN TO USE EACH
 */

console.log("\n--- 8.1: Best Practices ---");

// ✅ Use function declaration for main functions
function mainFunctionality(input) {
    return input * 2;
}

// ✅ Use arrow functions for callbacks
const data = [1, 2, 3];
const doubled1 = data.map(x => x * 2);

// ✅ Use const for function expressions
const helper = (a, b) => a + b;

// ✅ Use normal function when you need `this` binding
const user = {
    name: "User",
    greet: function () {
        console.log("Hello, " + this.name);
    }
};

// ✅ Use arrow function for methods that don't need this
const formatter = {
    format: (text) => text.toUpperCase(),
    parse: (text) => text.toLowerCase()
};

// ❌ AVOID var (use let/const)
// ❌ AVOID deep callback nesting (use promises/async-await)
// ❌ AVOID using arrow functions when you need dynamic this

// ============================================================================
// SECTION 9: KEY TAKEAWAYS FOR INTERVIEWS
// ============================================================================

console.log("\n--- 9: Key Takeaways ---");

/*
KEY TAKEAWAYS:

1. FUNCTION TYPES
   → Declarations: hoisted fully, can call before definition
   → Expressions: hoisted as undefined, must define before calling
   → Functions are first-class citizens in JS

2. IIFE
   → Immediately Invoked Function Expression
   → Creates isolated scope, doesn't pollute global
   → Useful for module pattern and private variables

3. SCOPE & HOISTING
   → Function scope: variables local to function
   → var hoisted as undefined, function hoisted fully
   → let/const in TDZ until initialization

4. PARAMETERS vs ARGUMENTS
   → Parameters: in function definition
   → Arguments: passed to function call
   → Use rest parameters (...rest) for variable arguments

5. CALLBACKS
   → Function passed to another function
   → Invoked inside that function
   → Common in events, setTimeout, array methods

6. ARROW FUNCTIONS
   → Shorter syntax, implicit return for single expression
   → NO arguments object (use rest parameters)
   → Lexically bind this (cannot be changed with call/apply/bind)
   → Use when you don't need own this

7. NORMAL FUNCTIONS
   → Have arguments object
   → Dynamic this binding (depends on how called)
   → Use for methods, constructors, functions needing this

8. COMMON INTERVIEW PATTERNS
   → Output-based questions (hoisting, scope, this)
   → Closure questions (setTimeout, loops)
   → Difference between function types
   → Practical patterns (callbacks, higher-order functions)

9. BEST PRACTICE: const > let > var
   → Use arrow functions for callbacks
   → Use normal functions for methods
   → Avoid callback hell (use promises/async-await)
*/

// ============================================================================
// SECTION 10: ALTERNATIVES TO CALLBACK HELL
// ============================================================================

/**
 * 10.1: CALLBACK HELL PROBLEM
 */

console.log("\n--- 10.1: Callback Hell (The Problem) ---");

function fetchUserCallback(id, callback) {
    setTimeout(() => {
        callback({ id, name: "User" + id, email: "user" + id + "@example.com" });
    }, 100);
}

function fetchPostsCallback(userId, callback) {
    setTimeout(() => {
        callback([
            { id: 1, userId, title: "Post 1" },
            { id: 2, userId, title: "Post 2" }
        ]);
    }, 100);
}

function fetchCommentsCallback(postId, callback) {
    setTimeout(() => {
        callback([
            { id: 1, postId, text: "Comment 1" },
            { id: 2, postId, text: "Comment 2" }
        ]);
    }, 100);
}

// ❌ CALLBACK HELL (Pyramid of Doom)
console.log("\n❌ Callback Hell Example:");
/*
fetchUserCallback(1, function(user) {
    console.log("User:", user);
    fetchPostsCallback(user.id, function(posts) {
        console.log("Posts:", posts);
        fetchCommentsCallback(posts[0].id, function(comments) {
            console.log("Comments:", comments);
            // Deeply nested, hard to read and maintain!
        });
    });
});
*/
console.log("(Not running callback hell to avoid output clutter)");

/**
 * 10.2: SOLUTION 1 — PROMISES
 * 
 * Promises represent the eventual result of an async operation
 * Can be chained with .then() for cleaner code
 */

console.log("\n--- 10.2: Solution 1 - Promises ---");

function fetchUserPromise(id) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve({ id, name: "User" + id, email: "user" + id + "@example.com" });
        }, 100);
    });
}

function fetchPostsPromise(userId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve([
                { id: 1, userId, title: "Post 1" },
                { id: 2, userId, title: "Post 2" }
            ]);
        }, 100);
    });
}

function fetchCommentsPromise(postId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve([
                { id: 1, postId, text: "Comment 1" },
                { id: 2, postId, text: "Comment 2" }
            ]);
        }, 100);
    });
}

// ✅ PROMISE CHAIN (Much cleaner!)
console.log("✅ Promise Chain:");
fetchUserPromise(1)
    .then(user => {
        console.log("Promise - User:", user.name);
        return fetchPostsPromise(user.id);
    })
    .then(posts => {
        console.log("Promise - Posts:", posts.length, "posts found");
        return fetchCommentsPromise(posts[0].id);
    })
    .then(comments => {
        console.log("Promise - Comments:", comments.length, "comments found");
    })
    .catch(error => console.log("Error:", error));

/**
 * 10.3: SOLUTION 2 — ASYNC/AWAIT
 * 
 * Async/await makes async code look and feel synchronous
 * Cleaner and easier to read than promise chains
 * Uses try/catch for error handling
 */

console.log("\n--- 10.3: Solution 2 - Async/Await ---");

async function fetchAllDataAsync() {
    try {
        // Looks like synchronous code, but runs asynchronously
        const user = await fetchUserPromise(1);
        console.log("Async/Await - User:", user.name);

        const posts = await fetchPostsPromise(user.id);
        console.log("Async/Await - Posts:", posts.length, "posts found");

        const comments = await fetchCommentsPromise(posts[0].id);
        console.log("Async/Await - Comments:", comments.length, "comments found");
    } catch (error) {
        console.log("Error:", error);
    }
}

fetchAllDataAsync();

/**
 * 10.4: COMPARISON — THREE APPROACHES
 */

console.log("\n--- 10.4: Comparison ---");

/*
APPROACH 1: CALLBACKS (❌ Callback Hell)
- Hard to read
- Deeply nested
- Error handling is messy (callback per operation)
- Difficult to maintain

APPROACH 2: PROMISES (✅ Better)
- Chainable with .then()
- Cleaner than callbacks
- .catch() for centralized error handling
- Can use Promise.all() for parallel operations
- Still not as readable as async/await

APPROACH 3: ASYNC/AWAIT (✅✅ Best)
- Looks synchronous, runs asynchronously
- Very readable and maintainable
- try/catch for error handling (familiar pattern)
- Easy to understand for beginners
- Built on top of Promises
- Can use loops and conditions naturally
*/

/**
 * 10.5: PARALLEL vs SEQUENTIAL
 */

console.log("\n--- 10.5: Parallel Operations ---");

// Sequential (one after another) - with async/await
async function sequentialExample() {
    const user = await fetchUserPromise(1);
    const posts = await fetchPostsPromise(user.id); // Waits for user
    const comments = await fetchCommentsPromise(posts[0].id); // Waits for posts
    console.log("Sequential: User, then posts, then comments");
}

// Parallel (all at the same time) - with Promise.all
async function parallelExample() {
    const user = await fetchUserPromise(1);
    // Fetch posts and comments at the SAME TIME (not waiting for one to finish)
    const [posts, comments] = await Promise.all([
        fetchPostsPromise(user.id),
        fetchCommentsPromise(1) // Assuming post 1
    ]);
    console.log("Parallel: Fetched posts and comments simultaneously");
}

parallelExample();

/**
 * 10.6: ERROR HANDLING COMPARISON
 */

console.log("\n--- 10.6: Error Handling ---");

// Error with callbacks (messy)
/*
fetchUserCallback(1, function(user) {
    if (!user) {
        console.log("Error: User not found");
        return;
    }
    fetchPostsCallback(user.id, function(posts) {
        if (!posts) {
            console.log("Error: Posts not found");
            return;
        }
        // ... more checks
    });
});
*/

// Error with promises
fetchUserPromise(1)
    .then(user => fetchPostsPromise(user.id))
    .then(posts => console.log("Posts loaded:", posts.length))
    .catch(error => console.log("Promise Error:", error)); // Single catch for all errors

// Error with async/await
async function errorHandlingAsync() {
    try {
        const user = await fetchUserPromise(1);
        const posts = await fetchPostsPromise(user.id);
        console.log("Async Error Handling - Posts:", posts.length);
    } catch (error) {
        console.log("Async/Await Error:", error); // Single catch for all errors
    }
}

errorHandlingAsync();

/**
 * 10.7: PRACTICAL INTERVIEW ANSWER
 */

console.log("\n--- 10.7: Interview Answer Template ---");

/*
Interviewer: "What is callback hell and how do you avoid it?"

Your answer:

"Callback hell, also called 'pyramid of doom,' is when you have many 
nested callbacks, making code hard to read and maintain.

Example of callback hell:
  asyncFunc1(function(result1) {
    asyncFunc2(result1, function(result2) {
      asyncFunc3(result2, function(result3) {
        // Deeply nested, hard to follow
      });
    });
  });

SOLUTIONS:

1. PROMISES - Chain async operations with .then():
   asyncFunc1()
     .then(result1 => asyncFunc2(result1))
     .then(result2 => asyncFunc3(result2))
     .catch(error => console.log(error));

2. ASYNC/AWAIT - Makes it look synchronous:
   async function getData() {
     try {
       const result1 = await asyncFunc1();
       const result2 = await asyncFunc2(result1);
       const result3 = await asyncFunc3(result2);
     } catch (error) {
       console.log(error);
     }
   }

ASYNC/AWAIT is the modern standard - it's cleaner and easier to understand.
You use it by adding 'async' to a function and 'await' before promises."
*/

console.log("\n--- All examples complete ---");
