JavaScript — Interview Questions (Beginner → Advanced)

Note: This set covers core JS theory and coding problems useful for frontend engineers (including React developers). Includes short solutions and explanations.

---

Beginner — fundamentals

Theory

1) What is the difference between var, let, and const?
Answer: var is function-scoped and hoisted; let and const are block-scoped. const cannot be reassigned (but objects can be mutated). Use let/const for predictable scoping.

2) Explain === vs ==
Answer: === is strict equality (no type coercion); == allows type coercion (e.g., 0 == '0' is true). Prefer ===.

3) What are arrow functions? How do they differ from normal functions?
Answer: Arrow functions have concise syntax and lexically bind `this` (they don't have their own `this`, `arguments`, or `new`), so they are unsuitable as constructors.

Coding

1) Reverse a string.
Answer:
function reverse(s) {
  return s.split('').reverse().join('');
}

2) Remove duplicates from an array (primitive values).
Answer:
function unique(arr) {
  return Array.from(new Set(arr));
}

3) Flatten a 2D array.
Answer:
function flatten2D(arr) {
  return arr.reduce((acc, cur) => acc.concat(cur), []);
}

---

Intermediate — closures, prototypes, async

Theory

1) What is a closure? Give a use-case.
Answer: A closure is a function that captures variables from its lexical scope. Use-cases: data privacy, factory functions, memoization.

2) How does prototypal inheritance work in JS?
Answer: Objects have an internal [[Prototype]] link. When property lookup fails on an object, JS follows the prototype chain to find the property. Constructor functions set prototypes via `MyCtor.prototype`.

3) Explain Event Loop, microtasks vs macrotasks.
Answer: The event loop processes tasks from message queue (macrotasks). Promises and mutation observer callbacks are microtasks which run after the current task but before the next macrotask. This ordering affects async behavior.

Coding

1) Implement debounce(func, wait).
Answer:
function debounce(fn, wait) {
  let t;
  return function(...args) {
    clearTimeout(t);
    t = setTimeout(() => fn.apply(this, args), wait);
  };
}

Explanation: Prevents rapid repeated calls; useful for input handlers.

2) Implement a shallow clone function for objects.
Answer:
function shallowClone(obj) {
  return Object.assign({}, obj);
}

3) Write an async function that runs N promises with concurrency limit.
Answer (simple pattern):
async function runWithLimit(tasks, limit) {
  const results = [];
  const executing = [];
  for (const task of tasks) {
    const p = Promise.resolve().then(() => task());
    results.push(p);
    const e = p.then(() => executing.splice(executing.indexOf(e), 1));
    executing.push(e);
    if (executing.length >= limit) {
      await Promise.race(executing);
    }
  }
  return Promise.all(results);
}

---

Advanced — performance, memory, patterns, algorithms

Theory

1) Explain prototypal inheritance vs classical inheritance.
Answer: JS uses prototypes (objects inherit from other objects). Classical inheritance (class-based languages) use classes and instances; JS `class` is syntactic sugar around prototypes.

2) What are memory leaks in JS and how to detect/avoid them?
Answer: Common leaks: global variables, forgotten timers/intervals, lingering closures retaining large objects, DOM nodes retained by JS. Detect with Chrome DevTools heap snapshots and timeline. Avoid by cleaning up listeners, timers, and releasing references.

3) How does garbage collection work in modern JS engines?
Answer: Engines typically use mark-and-sweep; unreachable objects are collected. Generational GC optimizes for short-lived objects.

Coding

1) Implement a deep clone (handling objects, arrays, primitives). Note: cyclic references not handled in this simple version.
Answer:
function deepClone(value) {
  if (value === null || typeof value !== 'object') return value;
  if (Array.isArray(value)) return value.map(deepClone);
  const out = {};
  for (const key in value) {
    if (Object.prototype.hasOwnProperty.call(value, key)) {
      out[key] = deepClone(value[key]);
    }
  }
  return out;
}

2) Implement an LRU cache class with get and set (capacity N).
Answer (concise): Use Map to keep insertion order.

class LRUCache {
  constructor(capacity = 100) {
    this.cap = capacity;
    this.map = new Map();
  }
  get(key) {
    if (!this.map.has(key)) return -1;
    const v = this.map.get(key);
    this.map.delete(key);
    this.map.set(key, v);
    return v;
  }
  set(key, value) {
    if (this.map.has(key)) this.map.delete(key);
    this.map.set(key, value);
    if (this.map.size > this.cap) {
      const firstKey = this.map.keys().next().value;
      this.map.delete(firstKey);
    }
  }
}

3) Given a large array of numbers, find the kth largest element efficiently.
Answer: Use quickselect (average O(n)) or maintain a Min-Heap of size k (O(n log k)).

---

Tips for interviews

- Explain time/space complexity when coding. State assumptions (input sizes, edge cases).
- For frontend work, emphasize string/array manipulations, async patterns, and memory/perf implications.
- Practice writing clear, testable functions and small helpers; interviews favor correctness and clarity over cleverness.

If you want, I can:
- Add more coding problems (DSA-style) with tests.
- Provide a "4-year experience" tailored note and medium-level problems in this file.
- Create separate folders for Algorithms and Browser internals.

---

Objects — Interview Questions (Beginner → Advanced, tailored for ~4 years exp)

Note: Objects are central to JavaScript. For a mid-level role expect questions about creation patterns, prototypal inheritance, property descriptors, immutability, and practical coding tasks (deep/shallow clone, path access, merging, deep compare).

Theory

1) How can you create an object? List several ways and differences.
Answer: Literal ({ a:1 }), Object.create(proto) (creates object with given prototype), new Constructor() (function/class constructs instance), Object.assign({}, source) (copies properties), or via class syntax (ES6). Differences: prototype chain, constructor behavior, and whether properties are own vs inherited.

2) What is the prototype chain and how does property lookup work?
Answer: Each object has an internal [[Prototype]] reference. Property lookup checks own properties, and if not found, follows the prototype chain until property is found or null. `Object.getPrototypeOf(obj)` returns the prototype.

3) Explain property descriptors (writable, configurable, enumerable) and how to define them.
Answer: Use `Object.defineProperty(obj, prop, { value, writable, enumerable, configurable, get, set })`. `writable` controls assignment, `enumerable` controls inclusion in loops/keys, `configurable` controls ability to delete or redefine descriptor. Getters/setters can be defined via descriptors.

4) How to check whether a property is an own property vs inherited?
Answer: Use `Object.prototype.hasOwnProperty.call(obj, 'prop')` or `Object.hasOwn(obj, 'prop')` (ES2022). `in` checks along prototype chain.

5) How to make an object immutable? Differences between freeze and seal.
Answer: `Object.freeze(obj)` makes properties non-writable and non-configurable (shallow). `Object.seal(obj)` prevents adding or deleting properties but still allows changing existing writable properties. For deep immutability you must recursively freeze.

Coding Questions

1) Implement `get(obj, path, defaultValue)` to read nested properties safely by path string like 'a.b.c'.
Answer:

function get(obj, path, defaultValue) {
  if (!path) return defaultValue;
  const parts = path.split('.');
  let cur = obj;
  for (const p of parts) {
    if (cur == null) return defaultValue;
    cur = cur[p];
  }
  return cur === undefined ? defaultValue : cur;
}

2) Implement `set(obj, path, value)` that sets a nested property, creating intermediate objects.
Answer:

function set(obj, path, value) {
  const parts = path.split('.');
  let cur = obj;
  for (let i = 0; i < parts.length; i++) {
    const p = parts[i];
    if (i === parts.length - 1) {
      cur[p] = value;
    } else {
      if (cur[p] == null || typeof cur[p] !== 'object') cur[p] = {};
      cur = cur[p];
    }
  }
}

3) Write a shallow `pick(obj, keys)` and `omit(obj, keys)`.
Answer:

function pick(obj, keys) {
  const out = {};
  for (const k of keys) if (k in obj) out[k] = obj[k];
  return out;
}

function omit(obj, keys) {
  const out = {};
  for (const k in obj) if (!keys.includes(k)) out[k] = obj[k];
  return out;
}

4) Implement a simple `deepEqual(a, b)` for objects/arrays/primitives (handle plain objects and arrays, skip functions and symbols for brevity).
Answer (concise):

function deepEqual(a, b) {
  if (a === b) return true;
  if (a == null || b == null) return false;
  if (typeof a !== 'object' || typeof b !== 'object') return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;
  for (const k of keysA) {
    if (!deepEqual(a[k], b[k])) return false;
  }
  return true;
}

5) Implement `deepFreeze(obj)` that recursively freezes an object graph.
Answer:

function deepFreeze(obj, seen = new WeakSet()) {
  if (obj == null || typeof obj !== 'object' || seen.has(obj)) return obj;
  seen.add(obj);
  Object.getOwnPropertyNames(obj).forEach(name => {
    const val = obj[name];
    deepFreeze(val, seen);
  });
  return Object.freeze(obj);
}

6) Merge multiple objects with deep merge semantics (simple version: arrays replaced, objects merged).
Answer (concise):

function isPlainObj(x) {
  return x && typeof x === 'object' && !Array.isArray(x);
}

function deepMerge(...sources) {
  const out = {};
  for (const src of sources) {
    for (const key of Object.keys(src || {})) {
      const val = src[key];
      if (isPlainObj(val) && isPlainObj(out[key])) out[key] = deepMerge(out[key], val);
      else out[key] = val;
    }
  }
  return out;
}

7) How to enumerate properties in insertion order and filter only own enumerable keys? Which APIs do that?
Answer: `Object.keys(obj)` returns own enumerable property names in insertion order (ES2015+). `Object.entries` and `Object.values` similarly. `for..in` enumerates enumerable properties including inherited ones; use `hasOwnProperty` to filter.

8) What are Symbol properties and how do they affect enumeration?
Answer: Symbols are unique property keys that are not returned by standard enumerations like `Object.keys` or `for...in`. Use `Object.getOwnPropertySymbols(obj)` to retrieve them. They are useful for hidden or non-colliding keys.

9) Practical debugging question: you see a memory leak where DOM nodes are retained by JS objects. What object-related checks do you perform?
Answer: Check for global references to DOM nodes, lingering closures that capture DOM, timers/intervals holding nodes, event listeners not removed. Use heap snapshots to find detached DOM nodes and trace retaining paths.

10) Bonus: Implement `toQueryString(obj)` that converts a flat object to URL query string (no nested handling required).
Answer:

function toQueryString(obj) {
  return Object.keys(obj)
    .map(k => encodeURIComponent(k) + '=' + encodeURIComponent(String(obj[k] === undefined ? '' : obj[k])))
    .join('&');
}

---

If you want, I can add unit tests for these functions (Jest), or expand with algorithmic object problems (deep compare optimizations, structural sharing). Tell me which ones you'd like next.

---

Arrays — Interview Questions (Beginner → Advanced, tailored for ~4 years exp)

Note: Arrays are used everywhere in frontend code. For a mid-level role, expect questions about complexity, in-place vs non-mutating operations, common high-order methods, and coding problems (sorting, deduping, chunking, sliding windows).

Theory

1) What is the difference between mutating and non-mutating array methods? Give examples.
Answer: Mutating methods change the original array (push, pop, shift, unshift, splice, sort, reverse). Non-mutating methods return new arrays (map, filter, slice, concat, reduce). Prefer non-mutating in React state updates.

2) What is array destructuring and how to use default values?
Answer: const [a, b = 2] = arr; assigns first element to a, second to b or default 2 if undefined. Skip elements with commas: const [first, , third] = arr.

3) Explain stable vs unstable sort. Is JavaScript's Array.prototype.sort stable?
Answer: Stable sort preserves input order for equal keys. Most modern engines (V8 since 2019) implement stable sort; but historically behavior varied. For portability, assume stable in modern environments but mention engine differences.

4) How do you efficiently remove duplicates from an array of primitives? For objects?
Answer: For primitives: use Set (Array.from(new Set(arr))). For objects, use Map keyed by unique property or JSON string (careful with performance and collisions), or use a keyed lookup.

5) What is the time complexity of indexOf, includes, and find? What about map/filter/reduce?
Answer: indexOf/includes/find are O(n). map/filter/reduce are O(n) as they iterate array once. Sorting is O(n log n).

Coding Questions

1) Implement `chunk(array, size)` that splits an array into chunks of the given size.
Answer:

function chunk(arr, size) {
  const out = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

2) Implement `flatten(arr, depth = 1)` (like Array.prototype.flat).
Answer:

function flatten(arr, depth = 1) {
  return depth > 0
    ? arr.reduce((acc, val) => acc.concat(Array.isArray(val) ? flatten(val, depth - 1) : val), [])
    : arr.slice();
}

3) Sliding window: Given an array of integers and k, find the maximum sum of any subarray of length k.
Answer:

function maxSubarraySum(arr, k) {
  if (k > arr.length) return null;
  let sum = 0;
  for (let i = 0; i < k; i++) sum += arr[i];
  let max = sum;
  for (let i = k; i < arr.length; i++) {
    sum += arr[i] - arr[i - k];
    if (sum > max) max = sum;
  }
  return max;
}

4) Implement `uniqueBy(arr, fn)` that returns unique items by a key function.
Answer:

function uniqueBy(arr, fn) {
  const seen = new Map();
  const out = [];
  for (const item of arr) {
    const key = fn(item);
    if (!seen.has(key)) { seen.set(key, true); out.push(item); }
  }
  return out;
}

5) Implement `rotate(arr, k)` that rotates an array to the right by k steps (in-place or returning new array). Provide both versions.
Answer (non-mutating):

function rotate(arr, k) {
  const n = arr.length;
  if (n === 0) return [];
  k = ((k % n) + n) % n;
  return arr.slice(-k).concat(arr.slice(0, n - k));
}

Answer (in-place):

function rotateInPlace(arr, k) {
  const n = arr.length;
  if (n === 0) return arr;
  k = ((k % n) + n) % n;
  reverseRange(arr, 0, n - 1);
  reverseRange(arr, 0, k - 1);
  reverseRange(arr, k, n - 1);
  return arr;
}

function reverseRange(a, i, j) {
  while (i < j) { const t = a[i]; a[i++] = a[j]; a[j--] = t; }
}

6) Given two sorted arrays, merge them into one sorted array (like merge step in merge sort).
Answer:

function mergeSorted(a, b) {
  const out = [];
  let i = 0, j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] <= b[j]) out.push(a[i++]); else out.push(b[j++]);
  }
  while (i < a.length) out.push(a[i++]);
  while (j < b.length) out.push(b[j++]);
  return out;
}

7) Partition an array around a pivot (all < pivot left, >= pivot right). Can be done in-place.
Answer (Lomuto partition):

function partition(arr, pivot) {
  let i = 0;
  for (let j = 0; j < arr.length; j++) {
    if (arr[j] < pivot) { [arr[i], arr[j]] = [arr[j], arr[i]]; i++; }
  }
  return i; // index where partition boundary is
}

8) Explain the difference between map vs forEach vs reduce and when to use each.
Answer: map transforms each element and returns new array; forEach runs side effects (returns undefined); reduce accumulates into single value and can be used to implement map/filter. Use map for pure transformations, forEach for side effects, and reduce for custom aggregations.

9) Performance question: given a very large array and need to check membership many times, what's the best approach?
Answer: Convert to a Set or Map for O(1) membership checks, at cost of O(n) memory and build time. For string keys, use a Set; for objects, use Map with key extractor.

10) Advanced: implement `nthElement(arr, n)` to find the nth smallest element in average O(n) time (quickselect). Outline or provide a concise implementation.
Answer: Use quickselect (partition-based selection). Provide implementation in interviews or outline when time is limited.

---

Would you like me to add unit tests (Jest) for these array helpers, or split them into separate files under `JavaScript/arrays/` with tests and examples? 