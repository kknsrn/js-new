/**
 * ============================================================================
 * JAVASCRIPT SHALLOW COPY vs DEEP COPY
 * Interview Prep: Understanding Object/Array Copying
 * ============================================================================
 * 
 * Topics Covered:
 * 1. Primitive vs Reference Values
 * 2. Shallow Copy Explanation & Methods
 * 3. Deep Copy Explanation & Methods
 * 4. Shallow Copy Use Cases & Limitations
 * 5. Deep Copy Implementations
 * 6. Performance Comparison
 * 7. Interview Questions & Answers
 * 8. Common Mistakes
 * 9. Best Practices
 * 10. Real-World Examples
 */

// ============================================================================
// SECTION 1: PRIMITIVE vs REFERENCE VALUES
// ============================================================================

console.log("\n========== SECTION 1: PRIMITIVE vs REFERENCE VALUES ==========\n");

/**
 * PRIMITIVE VALUES: Stored by VALUE
 * - number, string, boolean, null, undefined, symbol, bigint
 * - Assignment creates a copy
 */

console.log("--- Primitive Values (Stored by Value) ---");

let a = 5;
let b = a; // Copy the value
b = 10;

console.log("a =", a); // 5 (unchanged)
console.log("b =", b); // 10
console.log("Primitive: Changing b did NOT affect a\n");

/**
 * REFERENCE VALUES: Stored by REFERENCE
 * - object, array, function
 * - Assignment creates a reference to same object
 */

console.log("--- Reference Values (Stored by Reference) ---");

let refObj1 = { name: "John", age: 30 };
let refObj2 = refObj1; // Copy the reference (not the object)
refObj2.name = "Jane";

console.log("refObj1:", refObj1); // { name: "Jane", age: 30 }
console.log("refObj2:", refObj2); // { name: "Jane", age: 30 }
console.log("Reference: Changing obj2 AFFECTED obj1 (same object!)\n");

/**
 * THE PROBLEM WE'RE SOLVING:
 * When working with objects/arrays, simple assignment doesn't create a copy
 * We need shallow copy or deep copy to avoid unintended mutations
 */

console.log("The Problem:");
console.log("const original = { data: [1, 2, 3] };");
console.log("const copy = original; // ❌ Not a copy, same reference");
console.log("copy.data[0] = 999;");
console.log("console.log(original.data); // [999, 2, 3] - MUTATED!\n");

// ============================================================================
// SECTION 2: SHALLOW COPY
// ============================================================================

console.log("\n========== SECTION 2: SHALLOW COPY ==========\n");

/**
 * SHALLOW COPY: Copies only the top level
 * - Works great for flat objects
 * - Nested objects/arrays still share references
 * - If nested value is a primitive, it's copied
 * - If nested value is a reference, reference is copied
 */

console.log("--- 2.1: Shallow Copy - Spread Operator ---");

const original1 = { name: "John", age: 30 };
const copy1 = { ...original1 }; // Shallow copy
copy1.name = "Jane";

console.log("original1:", original1); // { name: "John", age: 30 }
console.log("copy1:", copy1); // { name: "Jane", age: 30 }
console.log("✓ Works for flat object\n");

/**
 * 2.2: Shallow Copy - Object.assign()
 */

console.log("--- 2.2: Shallow Copy - Object.assign() ---");

const original2 = { name: "Alice", age: 25 };
const copy2 = Object.assign({}, original2); // Shallow copy
copy2.name = "Bob";

console.log("original2:", original2); // { name: "Alice", age: 25 }
console.log("copy2:", copy2); // { name: "Bob", age: 25 }
console.log("✓ Same as spread operator\n");

/**
 * 2.3: Shallow Copy - Array slice()
 */

console.log("--- 2.3: Shallow Copy - Array slice() ---");

const originalArr1 = [1, 2, 3];
const copyArr1 = originalArr1.slice(); // Shallow copy
copyArr1[0] = 999;

console.log("originalArr1:", originalArr1); // [1, 2, 3]
console.log("copyArr1:", copyArr1); // [999, 2, 3]
console.log("✓ Works for flat array\n");

/**
 * 2.4: Shallow Copy - Array spread
 */

console.log("--- 2.4: Shallow Copy - Array spread ---");

const originalArr2 = [1, 2, 3];
const copyArr2 = [...originalArr2]; // Shallow copy
copyArr2[1] = 888;

console.log("originalArr2:", originalArr2); // [1, 2, 3]
console.log("copyArr2:", copyArr2); // [1, 888, 3]
console.log("✓ Works for flat array\n");

/**
 * 2.5: Shallow Copy - Array concat()
 */

console.log("--- 2.5: Shallow Copy - Array concat() ---");

const originalArr3 = [1, 2, 3];
const copyArr3 = originalArr3.concat(); // Shallow copy
copyArr3[2] = 777;

console.log("originalArr3:", originalArr3); // [1, 2, 3]
console.log("copyArr3:", copyArr3); // [1, 2, 777]
console.log("✓ Works for flat array\n");

/**
 * ❌ THE PROBLEM: Shallow copy with nested objects
 */

console.log("--- 2.6: ❌ Shallow Copy Problem - Nested Objects ---");

const userOriginal = {
    name: "John",
    address: { city: "New York", zip: 10001 }
};

const userCopy = { ...userOriginal }; // Shallow copy
userCopy.address.city = "Los Angeles";

console.log("userOriginal.address.city:", userOriginal.address.city); // Los Angeles (MUTATED!)
console.log("userCopy.address.city:", userCopy.address.city); // Los Angeles
console.log("❌ Both changed! Nested objects share same reference\n");

/**
 * Visual representation of Shallow Copy
 */

console.log("--- Shallow Copy Visualization ---");
console.log(`
Original Object:
{
    name: "John"           ← primitive (copied)
    address: { ---- }      ← reference (NOT copied, reference copied)
}

Shallow Copy:
{
    name: "John"           ← NEW primitive
    address: { ---- }      ← SAME reference (both point to same object)
}

When you modify nested object, both original and copy are affected!
`);

// ============================================================================
// SECTION 3: DEEP COPY
// ============================================================================

console.log("\n========== SECTION 3: DEEP COPY ==========\n");

/**
 * DEEP COPY: Recursively copies entire object/array
 * - All nested objects/arrays are copied
 * - Original and copy are completely independent
 * - Changes to copy don't affect original
 */

console.log("--- 3.1: Deep Copy - JSON Method ---");

const userOriginal2 = {
    name: "John",
    age: 30,
    address: { city: "New York", zip: 10001 },
    hobbies: ["coding", "gaming"]
};

const userCopy2 = JSON.parse(JSON.stringify(userOriginal2));
userCopy2.address.city = "Los Angeles";
userCopy2.hobbies[0] = "reading";

console.log("userOriginal2.address.city:", userOriginal2.address.city); // New York
console.log("userCopy2.address.city:", userCopy2.address.city); // Los Angeles
console.log("userOriginal2.hobbies:", userOriginal2.hobbies); // ["coding", "gaming"]
console.log("userCopy2.hobbies:", userCopy2.hobbies); // ["reading", "gaming"]
console.log("✓ Completely independent\n");

/**
 * 3.2: Deep Copy - Recursive Function
 */

console.log("--- 3.2: Deep Copy - Recursive Function ---");

function deepCopyRecursive(obj) {
    // Handle null and primitives
    if (obj === null || typeof obj !== "object") {
        return obj;
    }

    // Handle Date
    if (obj instanceof Date) {
        return new Date(obj);
    }

    // Handle Array
    if (Array.isArray(obj)) {
        const arrCopy = [];
        for (let i = 0; i < obj.length; i++) {
            arrCopy[i] = deepCopyRecursive(obj[i]);
        }
        return arrCopy;
    }

    // Handle Object
    if (typeof obj === "object") {
        const objCopy = {};
        for (let key in obj) {
            if (obj.hasOwnProperty(key)) {
                objCopy[key] = deepCopyRecursive(obj[key]);
            }
        }
        return objCopy;
    }
}

const user3 = {
    name: "Alice",
    details: { age: 25, city: "London" },
    skills: ["JS", "React"]
};

const userDeep = deepCopyRecursive(user3);
userDeep.details.city = "Paris";
userDeep.skills[0] = "Python";

console.log("user3.details.city:", user3.details.city); // London
console.log("userDeep.details.city:", userDeep.details.city); // Paris
console.log("user3.skills:", user3.skills); // ["JS", "React"]
console.log("userDeep.skills:", userDeep.skills); // ["Python", "React"]
console.log("✓ Recursive deep copy works\n");

/**
 * 3.3: Deep Copy - Using structuredClone() (Modern)
 */

console.log("--- 3.3: Deep Copy - structuredClone() (Modern) ---");

const user4 = {
    name: "Bob",
    profile: { age: 28, email: "bob@example.com" },
    posts: ["Post 1", "Post 2"]
};

// structuredClone is now available in Node 17+
if (typeof structuredClone !== "undefined") {
    const userCloned = structuredClone(user4);
    userCloned.profile.email = "newemail@example.com";
    console.log("user4.profile.email:", user4.profile.email); // bob@example.com
    console.log("userCloned.profile.email:", userCloned.profile.email); // newemail@example.com
    console.log("✓ structuredClone() - Modern and recommended\n");
} else {
    console.log("structuredClone() not available in this environment\n");
}

/**
 * Visual representation of Deep Copy
 */

console.log("--- Deep Copy Visualization ---");
console.log(`
Original Object:
{
    name: "John"
    address: { city: "NY" }
}

Deep Copy:
{
    name: "John"            ← NEW primitive
    address: { city: "NY" } ← NEW nested object (completely separate)
}

Modifying nested object ONLY affects the copy!
`);

// ============================================================================
// SECTION 4: SHALLOW vs DEEP COPY COMPARISON
// ============================================================================

console.log("\n========== SECTION 4: SHALLOW vs DEEP COPY COMPARISON ==========\n");

console.log(`
┌──────────────────┬────────────────────────┬──────────────────────────┐
│ Aspect           │ Shallow Copy           │ Deep Copy                │
├──────────────────┼────────────────────────┼──────────────────────────┤
│ Speed            │ Fast ⚡                 │ Slower (recursive) 🐢    │
│ Memory           │ Less (shares nested)   │ More (copies all)        │
│ Nested Objects   │ ❌ Still shared        │ ✓ Independent            │
│ Use Case         │ Flat objects/arrays    │ Complex nested objects   │
│ Primitives       │ ✓ Copied               │ ✓ Copied                 │
│ Date Objects     │ ⚠ Reference            │ ✓ Copied (with proper fn)│
└──────────────────┴────────────────────────┴──────────────────────────┘
`);

// ============================================================================
// SECTION 5: WHEN TO USE SHALLOW vs DEEP COPY
// ============================================================================

console.log("\n========== SECTION 5: WHEN TO USE SHALLOW vs DEEP COPY ==========\n");

/**
 * 5.1: Use SHALLOW COPY when:
 */

console.log("--- 5.1: Use Shallow Copy When ---");

console.log("1. Object is flat (no nested objects/arrays)");
const flatUser = { name: "John", age: 30 };
const flatCopy = { ...flatUser };
console.log("   const copy = { ...obj };");

console.log("\n2. You only need to modify top-level properties");
const user5 = { id: 1, status: "active", settings: {} };
const updatedUser = { ...user5, status: "inactive" };
console.log("   const updated = { ...obj, newProp: value };");

console.log("\n3. Performance is critical (fast operation)");
console.log("   Shallow copy is O(n) where n = number of properties");

console.log("\n4. You're using with immutable state (React)");
console.log("   Shallow copy for top-level state updates\n");

/**
 * 5.2: Use DEEP COPY when:
 */

console.log("--- 5.2: Use Deep Copy When ---");

console.log("1. Object has nested objects/arrays");
const nested = { user: { profile: { age: 30 } }, posts: [1, 2, 3] };
console.log("   const copy = JSON.parse(JSON.stringify(obj));");

console.log("\n2. You need complete independence from original");
console.log("   Modifying copy must NOT affect original");

console.log("\n3. Cloning for API request (avoid mutation)");
console.log("   const requestData = deepCopy(userData);");

console.log("\n4. Saving state snapshots or undo/redo");
console.log("   history.push(deepCopy(currentState));\n");

// ============================================================================
// SECTION 6: DEEP COPY IMPLEMENTATIONS
// ============================================================================

console.log("\n========== SECTION 6: DEEP COPY IMPLEMENTATIONS ==========\n");

/**
 * 6.1: JSON Method (Simple, fastest)
 */

console.log("--- 6.1: JSON.parse(JSON.stringify()) ---");

const jsonObj = { a: 1, b: { c: 2 } };
const copyJson = JSON.parse(JSON.stringify(jsonObj));

console.log("Pros: Simple, fast, works for most cases");
console.log("Cons: Loses functions, undefined, Date objects, circular refs\n");

/**
 * 6.2: Recursive Method (Robust)
 */

console.log("--- 6.2: Recursive Function ---");

function deepCopy(obj, visited = new WeakMap()) {
    // Prevent infinite loops on circular references
    if (visited.has(obj)) {
        return visited.get(obj);
    }

    if (obj === null || typeof obj !== "object") {
        return obj;
    }

    if (obj instanceof Date) {
        return new Date(obj.getTime());
    }

    if (obj instanceof RegExp) {
        return new RegExp(obj.source, obj.flags);
    }

    let copy;
    if (Array.isArray(obj)) {
        copy = [];
        visited.set(obj, copy);
        obj.forEach((item, index) => {
            copy[index] = deepCopy(item, visited);
        });
    } else {
        copy = {};
        visited.set(obj, copy);
        Object.keys(obj).forEach(key => {
            copy[key] = deepCopy(obj[key], visited);
        });
    }

    return copy;
}

const obj2 = { name: "John", dates: [new Date(2020, 0, 1)], pattern: /test/g };
const copiedObj = deepCopy(obj2);

console.log("Pros: Handles Date, RegExp, circular references");
console.log("Cons: More code, slightly slower\n");

/**
 * 6.3: structuredClone (Modern, recommended)
 */

console.log("--- 6.3: structuredClone() (Modern) ---");

const obj3 = { a: 1, b: { c: 2 }, d: new Date() };

if (typeof structuredClone !== "undefined") {
    const copiedObj2 = structuredClone(obj3);
    console.log("Pros: Modern standard, built-in, handles most types");
    console.log("Cons: Not supported in older browsers, not in all environments\n");
} else {
    console.log("Not available in this environment\n");
}

// ============================================================================
// SECTION 7: DEEP COPY WITH EDGE CASES
// ============================================================================

console.log("\n========== SECTION 7: DEEP COPY WITH EDGE CASES ==========\n");

/**
 * 7.1: Deep copy with circular references
 */

console.log("--- 7.1: Circular References ---");

const circularObj = { a: 1 };
circularObj.self = circularObj; // Self-reference

// JSON method fails with circular refs
try {
    JSON.parse(JSON.stringify(circularObj));
} catch (error) {
    console.log("❌ JSON method fails on circular refs");
}

// Recursive with WeakMap handles it
const circularCopy = deepCopy(circularObj);
console.log("✓ Recursive method handles circular refs\n");

/**
 * 7.2: Deep copy with functions
 */

console.log("--- 7.2: Functions in Objects ---");

const objWithFunc = {
    name: "John",
    greet: function () {
        return "Hello " + this.name;
    }
};

// JSON loses functions
const jsonCopy = JSON.parse(JSON.stringify(objWithFunc));
console.log("JSON copy has greet?", jsonCopy.greet); // undefined

// Can't deep copy functions, but can preserve with custom logic
console.log("Functions cannot be deeply copied\n");

/**
 * 7.3: Deep copy with Symbol
 */

console.log("--- 7.3: Symbols in Objects ---");

const symKey = Symbol("key");
const objWithSym = {
    name: "John",
    [symKey]: "value"
};

// JSON loses symbols
const jsonSymCopy = JSON.parse(JSON.stringify(objWithSym));
console.log("JSON copy has symbol?", jsonSymCopy[symKey]); // undefined
console.log("Symbols are not copied by JSON method\n");

// ============================================================================
// SECTION 8: PERFORMANCE COMPARISON
// ============================================================================

console.log("\n========== SECTION 8: PERFORMANCE COMPARISON ==========\n");

const testObj = {
    level1: {
        level2: {
            level3: {
                data: [1, 2, 3, 4, 5],
                text: "Hello"
            }
        }
    },
    array: Array.from({ length: 100 }, (_, i) => ({
        id: i,
        nested: { value: Math.random() }
    }))
};

console.log("Shallow copy speed:");
const start1 = Date.now();
for (let i = 0; i < 100000; i++) {
    Object.assign({}, testObj);
}
console.log("  Spread operator: " + (Date.now() - start1) + "ms");

console.log("\nDeep copy speeds:");
const start2 = Date.now();
for (let i = 0; i < 100000; i++) {
    JSON.parse(JSON.stringify(testObj));
}
console.log("  JSON method: " + (Date.now() - start2) + "ms");

const start3 = Date.now();
for (let i = 0; i < 100000; i++) {
    deepCopy(testObj);
}
console.log("  Recursive method: " + (Date.now() - start3) + "ms");

console.log("\nConclusion: Shallow copy is fastest, JSON is reasonable for deep copy\n");

// ============================================================================
// SECTION 9: INTERVIEW QUESTIONS & ANSWERS
// ============================================================================

console.log("\n========== SECTION 9: INTERVIEW QUESTIONS ==========\n");

/**
 * Q1: Explain the difference between shallow and deep copy
 */
console.log("--- Q1: Shallow vs Deep Copy ---");
console.log(`
SHALLOW COPY:
- Copies only the top level of an object/array
- Nested objects/arrays still share references
- Fast and memory efficient
- Works well for flat data structures

DEEP COPY:
- Recursively copies entire object/array and all nested levels
- All nested objects/arrays are completely independent
- Original and copy are fully independent
- Slower and uses more memory

Example:
const original = { 
    name: "John",
    address: { city: "NY" }
};

// Shallow copy
const shallow = { ...original };
shallow.address.city = "LA"; // ❌ Affects original

// Deep copy
const deep = JSON.parse(JSON.stringify(original));
deep.address.city = "LA"; // ✓ Doesn't affect original
`);

/**
 * Q2: What are the methods to create a shallow copy?
 */
console.log("\n--- Q2: Shallow Copy Methods ---");
console.log(`
1. OBJECT SPREAD OPERATOR:
   const copy = { ...obj };

2. Object.assign():
   const copy = Object.assign({}, obj);

3. ARRAY SPREAD OPERATOR:
   const copy = [...arr];

4. Array slice():
   const copy = arr.slice();

5. Array concat():
   const copy = arr.concat();

All create shallow copies only.
`);

/**
 * Q3: What are the methods to create a deep copy?
 */
console.log("\n--- Q3: Deep Copy Methods ---");
console.log(`
1. JSON METHOD (Simple, fast):
   const copy = JSON.parse(JSON.stringify(obj));
   
   Limitation: Loses functions, undefined, Date, circular refs

2. RECURSIVE FUNCTION:
   function deepCopy(obj) {
       // Check type and recursively copy
   }
   
   Advantage: Handles Date, RegExp, circular references

3. structuredClone() (Modern):
   const copy = structuredClone(obj);
   
   Advantage: Built-in, handles most types
   Limitation: Not in all environments

4. LIBRARIES:
   - Lodash: _.cloneDeep(obj)
   - Immer: produce()
`);

/**
 * Q4: What are the problems with JSON.parse(JSON.stringify())?
 */
console.log("\n--- Q4: JSON Method Limitations ---");
console.log(`
LOSES:
❌ Functions
❌ undefined
❌ Symbol
❌ Date objects (converts to string)
❌ RegExp (converts to empty object)
❌ Set, Map
❌ Circular references (throws error)

EXAMPLES:
const obj = {
    func: () => "hello",
    date: new Date(),
    undef: undefined,
    sym: Symbol("key")
};

const copy = JSON.parse(JSON.stringify(obj));
// result: { date: "2023-01-01T00:00:00.000Z" }
// Lost: func, undef, sym

When to use: Only for simple data objects without special types
`);

/**
 * Q5: How do you handle circular references in deep copy?
 */
console.log("\n--- Q5: Circular References ---");
console.log(`
PROBLEM:
const obj = { a: 1 };
obj.self = obj; // Circular reference

JSON.parse(JSON.stringify(obj)); // ❌ TypeError

SOLUTION: Use WeakMap to track visited objects

function deepCopy(obj, visited = new WeakMap()) {
    if (visited.has(obj)) {
        return visited.get(obj); // Return existing copy
    }
    
    // Create copy and mark as visited
    const copy = Array.isArray(obj) ? [] : {};
    visited.set(obj, copy);
    
    // Copy properties
    for (let key in obj) {
        copy[key] = deepCopy(obj[key], visited);
    }
    
    return copy;
}

WeakMap is ideal because:
- Doesn't prevent garbage collection
- Key must be object (can't accidentally use primitives)
- Perfect for tracking circular references
`);

/**
 * Q6: When would you use shallow copy vs deep copy?
 */
console.log("\n--- Q6: When to Use Each ---");
console.log(`
USE SHALLOW COPY when:
✓ Object is flat (no nested objects/arrays)
✓ Performance is critical
✓ You only modify top-level properties
✓ Working with immutable state (React)
✓ Need reference to nested object

Example: { name: "John", age: 30, active: true }

USE DEEP COPY when:
✓ Object has nested structures
✓ Need complete independence from original
✓ Saving state snapshots (undo/redo)
✓ API request payloads
✓ Modifying nested properties

Example: { user: { profile: { age: 30 } }, posts: [...] }
`);

/**
 * Q7: How do you deep copy in React?
 */
console.log("\n--- Q7: Deep Copy in React ---");
console.log(`
For IMMUTABLE state updates:

// Option 1: JSON method (simple data)
const updatedUser = JSON.parse(JSON.stringify(user));
updatedUser.address.city = "NY";
setUser(updatedUser);

// Option 2: Immer library (recommended)
import produce from 'immer';

const newUser = produce(user, draft => {
    draft.address.city = "NY";
});
setUser(newUser);

// Option 3: Recursive copy
function deepCopy(obj) { /* ... */ }
const copied = deepCopy(user);

Immer is recommended because:
✓ Cleaner syntax
✓ Automatic deep copy
✓ Better performance
✓ Less error-prone
`);

/**
 * Q8: What's the difference between clone and copy?
 */
console.log("\n--- Q8: Clone vs Copy ---");
console.log(`
COPY:
- Creates a new object with same values
- In JavaScript: shallow or deep copy

CLONE:
- Usually implies complete independent copy
- In JavaScript: typically means deep copy

In JS context, "clone" = "deep copy"
clone() method is not native, but libraries have .clone()

Note: JavaScript uses the term copy more commonly
`);

/**
 * Q9: How do you handle copying Date objects?
 */
console.log("\n--- Q9: Copying Date Objects ---");
console.log(`
PROBLEM: Date is lost in JSON method
const date = new Date();
const copy = JSON.parse(JSON.stringify({date}));
// result: { date: "2023-01-01T..." } - Now a string!

SOLUTIONS:

1. Use recursive function with instanceof check:
   if (obj instanceof Date) {
       return new Date(obj.getTime());
   }

2. Use structuredClone():
   const copy = structuredClone({ date: new Date() });

3. Custom replacer/reviver:
   JSON.parse(
       JSON.stringify(obj),
       (key, value) => {
           if (typeof value === 'string' && value.match(/\d{4}-\d{2}/)) {
               return new Date(value);
           }
           return value;
       }
   );
`);

/**
 * Q10: Write a deep copy function that handles edge cases
 */
console.log("\n--- Q10: Complete Deep Copy Implementation ---");
console.log(`
function deepClone(obj, visited = new WeakMap()) {
    // Handle circular references
    if (visited.has(obj)) {
        return visited.get(obj);
    }

    // Handle primitives
    if (obj === null || typeof obj !== "object") {
        return obj;
    }

    // Handle special types
    if (obj instanceof Date) {
        return new Date(obj.getTime());
    }

    if (obj instanceof RegExp) {
        return new RegExp(obj.source, obj.flags);
    }

    if (obj instanceof Array) {
        const copy = [];
        visited.set(obj, copy);
        obj.forEach((item, index) => {
            copy[index] = deepClone(item, visited);
        });
        return copy;
    }

    if (obj instanceof Object) {
        const copy = {};
        visited.set(obj, copy);
        Object.keys(obj).forEach(key => {
            copy[key] = deepClone(obj[key], visited);
        });
        return copy;
    }

    return obj;
}

Features:
✓ Circular reference handling
✓ Primitive support
✓ Date handling
✓ RegExp handling
✓ Array support
✓ Object support
`);

// ============================================================================
// SECTION 10: COMMON MISTAKES
// ============================================================================

console.log("\n========== SECTION 10: COMMON MISTAKES ==========\n");

/**
 * MISTAKE 1: Using assignment for copying
 */
console.log("--- ❌ Mistake 1: Simple Assignment ---");
const mistake1Original = { name: "John", address: { city: "NY" } };
const mistake1Copy = mistake1Original; // ❌ Not a copy!
mistake1Copy.address.city = "LA";
console.log("mistake1Original.address.city:", mistake1Original.address.city); // LA
console.log("✓ Solution: Use {...obj} for shallow or JSON.parse() for deep\n");

/**
 * MISTAKE 2: Shallow copy with nested objects
 */
console.log("--- ❌ Mistake 2: Shallow Copy for Nested Objects ---");
const mistake2Original = { user: { name: "John" }, scores: [100, 90] };
const mistake2Copy = { ...mistake2Original }; // Shallow copy
mistake2Copy.user.name = "Jane";
console.log("mistake2Original.user.name:", mistake2Original.user.name); // Jane
console.log("✓ Solution: Use deep copy for nested objects\n");

/**
 * MISTAKE 3: Assuming JSON method works for all objects
 */
console.log("--- ❌ Mistake 3: JSON with Special Types ---");
const mistake3Original = {
    name: "John",
    created: new Date(),
    regex: /test/g
};
const mistake3Copy = JSON.parse(JSON.stringify(mistake3Original));
console.log("Date lost:", typeof mistake3Copy.created); // string
console.log("RegExp lost:", typeof mistake3Copy.regex); // object
console.log("✓ Solution: Use recursive deepCopy or structuredClone\n");

/**
 * MISTAKE 4: Modifying parameter intending deep copy
 */
console.log("--- ❌ Mistake 4: In-place Modification ---");
function updateUser(user) {
    user.name = "Updated"; // Mutating original!
    return user;
}
const mistake4User = { name: "John", address: { city: "NY" } };
updateUser(mistake4User);
console.log("mistake4User mutated:", mistake4User.name); // Updated
console.log("✓ Solution: Deep copy before modifying\n");

/**
 * MISTAKE 5: Circular reference with JSON
 */
console.log("--- ❌ Mistake 5: Circular Reference ---");
const mistake5Obj = { a: 1 };
mistake5Obj.self = mistake5Obj;
try {
    JSON.parse(JSON.stringify(mistake5Obj));
} catch (error) {
    console.log("Error:", error.message.substring(0, 30) + "...");
}
console.log("✓ Solution: Use recursive deepCopy with WeakMap\n");

// ============================================================================
// SECTION 11: REAL-WORLD EXAMPLES
// ============================================================================

console.log("\n========== SECTION 11: REAL-WORLD EXAMPLES ==========\n");

/**
 * 11.1: React State Update
 */
console.log("--- 11.1: React State Update ---");
console.log(`
// User object with nested address
const user = { name: "John", address: { city: "NY", zip: 10001 } };

// ❌ Wrong: Directly mutate
user.address.city = "LA";
setUser(user); // React won't detect change (same reference)

// ✓ Correct: Shallow copy for top-level properties
setUser({ ...user, name: "Jane" }); // Top-level changed

// ✓ Correct: Deep copy for nested changes
const updated = JSON.parse(JSON.stringify(user));
updated.address.city = "LA";
setUser(updated);

// ✓ Better: Use Immer
setUser(draft => {
    draft.address.city = "LA";
});
`);

/**
 * 11.2: API Request Data
 */
console.log("\n--- 11.2: API Request Data ---");
console.log(`
const userData = { name: "John", profile: { age: 30 } };

// Never send original data - deep copy first
const requestData = JSON.parse(JSON.stringify(userData));

// Make changes to copy
requestData.profile.age = 31;

// API call with copy
fetch('/api/user', {
    method: 'POST',
    body: JSON.stringify(requestData)
});

// Original userData still unchanged
`);

/**
 * 11.3: Undo/Redo History
 */
console.log("\n--- 11.3: Undo/Redo History ---");
console.log(`
class Editor {
    constructor() {
        this.state = { text: "", objects: [] };
        this.history = [];
    }

    saveState() {
        // Deep copy current state
        this.history.push(JSON.parse(JSON.stringify(this.state)));
    }

    undo() {
        if (this.history.length > 0) {
            // Restore from history (deep copy)
            this.state = JSON.parse(JSON.stringify(this.history.pop()));
        }
    }

    // Without deep copy, all history entries would reference same object!
}
`);

/**
 * 11.4: Configuration Cloning
 */
console.log("\n--- 11.4: Configuration Cloning ---");
console.log(`
const defaultConfig = {
    theme: { primary: "blue", secondary: "gray" },
    features: { analytics: true, ads: false },
    users: ["admin", "user"]
};

// Clone config for each instance
function createInstance(customSettings) {
    // Start with deep copy of default
    const config = JSON.parse(JSON.stringify(defaultConfig));
    
    // Merge custom settings
    Object.assign(config, customSettings);
    
    return config;
}

// Each instance has independent config
const instance1 = createInstance({ theme: { primary: "red" } });
const instance2 = createInstance({ theme: { primary: "green" } });
// instance1 and instance2 have different configs
`);

// ============================================================================
// SECTION 12: PRACTICE PROBLEMS
// ============================================================================

console.log("\n========== SECTION 12: PRACTICE PROBLEMS ==========\n");

console.log(`
PRACTICE PROBLEMS:

1. SHALLOW vs DEEP:
   Create objects with nested properties and demonstrate
   the difference between shallow and deep copy

2. CUSTOM DEEP COPY:
   Write a deepCopy function that handles:
   - Circular references
   - Date objects
   - RegExp objects
   - Arrays and Objects

3. PERFORMANCE TEST:
   Compare performance of shallow copy, JSON deep copy,
   and recursive deep copy on large objects

4. REACT STATE UPDATE:
   Create React component that updates nested state
   correctly without mutations

5. PRESERVE FUNCTIONS:
   Deep copy an object while preserving functions
   (Note: Functions cannot be copied, only referenced)

6. ARRAY OF OBJECTS:
   Deep copy array of objects with nested properties

7. LIBRARY COMPARISON:
   Compare Lodash _.cloneDeep, structuredClone, and custom implementation

8. IMMUTABLE PATTERN:
   Implement immutable object pattern using deep copy

9. CONFIGURATION MANAGER:
   Create config manager that clones settings for isolation

10. DETECT MUTATION:
    Create function that detects if shallow copy was mutated
    vs original
`);

console.log("\n========== SHALLOW & DEEP COPY MASTERY COMPLETE ==========\n");
console.log("Key Takeaways:");
console.log("✓ Shallow copy: Fast, good for flat objects, use {...obj}");
console.log("✓ Deep copy: Complete independence, use JSON or structuredClone");
console.log("✓ Always use deep copy for nested objects in state management");
console.log("✓ JSON method is simple but loses functions/Date/Symbol");
console.log("✓ Use structuredClone for modern applications");
console.log("✓ Use Immer for React state management");
console.log("✓ Circular references need WeakMap tracking");
