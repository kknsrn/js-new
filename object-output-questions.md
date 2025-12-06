# JavaScript — Object Output & Serialization

This file contains interview-style questions (with concise answers and examples) focused on how JavaScript objects are represented, printed, and serialized. Useful for debugging, logging, API payloads, and interview prep.

---

## Quick topics covered
- console.log / console.dir and environment differences (browser vs Node)
- JSON.stringify and its options (replacer, space)
- toJSON and toString hooks
- Property order and enumerability
- Symbol-keyed properties and non-enumerable props
- Circular references and how to handle them
- util.inspect and pretty printing in Node
- Map, Set, Date, RegExp, BigInt serialization
- structuredClone vs JSON
- Proxy traps that affect output

---

## Questions

Q1 — How does `JSON.stringify` convert objects to strings? What gets omitted?

Answer (short): `JSON.stringify` converts objects to JSON text by serializing enumerable string-keyed properties. It omits functions, `undefined`, and symbol-keyed properties when they appear as object property values. If a property value is `undefined` (or a function or symbol) in an object, that property is omitted from the JSON output; in arrays such values are serialized as `null`.

Example:

```js
const o = { a: 1, b: undefined, c: () => {}, [Symbol('s')]: 'sym' };
JSON.stringify(o); // -> '{"a":1}'
const arr = [1, undefined, () => {}];
JSON.stringify(arr); // -> '[1,null,null]'
```

Q2 — What are the `replacer` and `space` parameters in `JSON.stringify` and how are they used?

Answer: `JSON.stringify(value, replacer, space)` accepts a replacer (function or array) to transform or filter values during serialization and a space argument (number or string) to pretty-print the JSON with indentation.

Example:

```js
const obj = { a:1, b:2, secret: 'x' };
// replacer function to remove "secret"
JSON.stringify(obj, (key, val) => key === 'secret' ? undefined : val, 2);
/*
'{\n  "a": 1,\n  "b": 2\n}'
*/
```

Q3 — What is `toJSON`? When is it used?

Answer: If an object has a `toJSON` method, `JSON.stringify` calls it and serializes the returned value instead of the original object. Use `toJSON` to customize serialization logic for a type.

Example:

```js
const date = new Date('2020-01-01');
// Date.prototype.toJSON returns ISO string
JSON.stringify({ d: date }); // -> '{"d":"2020-01-01T00:00:00.000Z"}'

// Custom toJSON
const obj = {
  secret: 's',
  toJSON() { return { visible: true }; }
};
JSON.stringify(obj); // -> '{"visible":true}'
```

Q4 — How does `console.log` differ from `JSON.stringify` when printing objects?

Answer: `console.log` prints a human-readable representation and in many environments (browsers, Node) may show interactive expand/collapse views. It doesn't serialize objects to JSON; it may call internal inspection APIs and show live object contents (which can change after logging). `JSON.stringify` produces a static JSON string. In Node, `console.log` uses `util.inspect` under the hood for objects.

Example:

```js
const obj = { a: 1 };
console.log(obj); // prints: { a: 1 }
obj.a = 2; // if console prints live reference in some devtools, expanded view may reflect new value
console.log(JSON.stringify(obj)); // prints: '{"a":2}' - static
```

Q5 — What happens when `JSON.stringify` encounters a circular reference?

Answer: It throws a `TypeError: Converting circular structure to JSON`.

Example and solution (using replacer or a helper):

```js
const a = {};
a.self = a;
JSON.stringify(a); // TypeError

// Simple safe stringify (collect visited set)
function safeStringify(obj) {
  const seen = new WeakSet();
  return JSON.stringify(obj, (k, v) => {
    if (typeof v === 'object' && v !== null) {
      if (seen.has(v)) return '[Circular]';
      seen.add(v);
    }
    return v;
  });
}
```

Q6 — Are symbol-keyed properties included in `JSON.stringify`? What about non-enumerable properties?

Answer: Symbol-keyed properties are ignored by `JSON.stringify`. Non-enumerable properties are also ignored because `JSON.stringify` only serializes own enumerable string-keyed properties.

Example:

```js
const s = Symbol('s');
const o = {};
o[s] = 1;
Object.defineProperty(o, 'hidden', { value: 2, enumerable: false });
JSON.stringify(o); // -> '{}'
```

Q7 — How does property order appear in JSON output? Is it guaranteed?

Answer: ES2015 specifies property enumeration order for Object.keys/for..in: integer-like keys in ascending numeric order, then string keys in insertion order, then symbol keys. `JSON.stringify` follows `Object.keys` order (enumerable own string-keyed properties). While insertion order is well-defined for string keys, don't rely on ordering for semantic behavior of JSON data for cross-system consistency unless you control both ends.

Q8 — How are Maps and Sets serialized by `JSON.stringify`?

Answer: `JSON.stringify` treats Map and Set as plain objects: their properties aren't enumerated like arrays. Directly stringifying a Map returns `{}`. Convert to array or object first.

Example:

```js
const m = new Map([['k','v']]);
JSON.stringify(m); // -> '{}'
JSON.stringify(Array.from(m.entries())); // -> '[ ["k","v"] ]'

const s = new Set([1,2]);
JSON.stringify([...s]); // -> '[1,2]'
```

Q9 — How do BigInt values behave with `JSON.stringify`?

Answer: `JSON.stringify` throws a `TypeError: Do not know how to serialize a BigInt` if a BigInt value is present. You must convert BigInt to string or number manually in replacer or via toJSON.

Example:

```js
const o = { big: 1n };
JSON.stringify(o); // TypeError
JSON.stringify(o, (k, v) => typeof v === 'bigint' ? v.toString() : v); // ok
```

Q10 — How do you pretty-print an object in Node with `util.inspect`? What options are useful?

Answer: `util.inspect(obj, opts)` provides deep, configurable inspection: `depth`, `colors`, `showHidden`, `maxArrayLength`. `console.dir` in Node wraps `util.inspect`.

Example:

```js
const util = require('util');
const obj = { a: { b: { c: 1 } } };
console.log(util.inspect(obj, { depth: null, colors: true }));
console.dir(obj, { depth: null, colors: true });
```

Q11 — When an object has a getter, will `JSON.stringify` call the getter? What are the implications?

Answer: Yes — `JSON.stringify` will access property values and thus call getters. That means getters with side effects will run during serialization. If the getter throws, serialization will throw.

Example:

```js
const o = {
  get value() { console.log('getter called'); return 42; }
};
JSON.stringify(o); // 'getter called' logged, result '{"value":42}'
```

Q12 — How can you customize how objects print in `console.log` or `util.inspect` (Node)?

Answer: Provide a `toString` or `toJSON` for JSON serialization. For Node's `util.inspect`, provide `util.inspect.custom` symbol method to customize inspection output.

Example:

```js
const util = require('util');
const C = {
  [util.inspect.custom](depth, opts) {
    return `C(${JSON.stringify(this.secret)})`;
  },
  secret: { a:1 }
};
console.log(util.inspect(C));
```

Q13 — How do you preserve functions when serializing objects?

Answer: Functions cannot be serialized to JSON (they're omitted). If you must preserve function behavior, serialize a representation (name, source via `fn.toString()`) and rehydrate carefully (eval is risky). Better to send data and attach functions in code.

Example:

```js
const o = { f: function(x){ return x+1 } };
JSON.stringify({ f: o.f.toString() });
// On receiver: recreate via new Function or eval (security risk)
```

Q14 — How does `structuredClone` differ from `JSON.stringify` + `parse` for cloning objects?

Answer: `structuredClone` performs deep clone of many built-in types (Date, RegExp, Map, Set, ArrayBuffer, TypedArray, etc.) and supports circular references. `JSON` method loses functions, symbols, Dates become strings, and fails on circular refs. `structuredClone` is the modern safer cloning operation when available.

Q15 — How do Proxy objects affect output/serialization?

Answer: Proxies can trap property access (get), enumeration (ownKeys), and `getOwnPropertyDescriptor`. `JSON.stringify` and `util.inspect` will trigger these traps when they access properties. That means a Proxy can change serialized output by altering returned values or hiding/showing keys.

Example:

```js
const target = { a:1 };
const p = new Proxy(target, {
  get(t,k) { if (k === 'a') return 99; return t[k]; }
});
JSON.stringify(p); // -> '{"a":99}' // getter trap used
```

Q16 — What is the effect of `Object.defineProperty` with `enumerable: false` on object output?

Answer: Non-enumerable properties are not included in `JSON.stringify` output and are skipped by `Object.keys`. `for..in` also skips non-enumerable properties. However, `Object.getOwnPropertyNames` still returns them; `util.inspect`/`console.dir` may print hidden properties if configured to `showHidden: true`.

Q17 — How are inherited properties treated in `JSON.stringify` and `console.log`?

Answer: `JSON.stringify` only includes own enumerable properties; inherited properties from prototype chain are ignored. `console.log`/inspection may display prototype information but do not include inherited properties as own props in JSON.

Q18 — How do you output an object but exclude certain properties (like secrets) securely?

Answer: Use a replacer function in `JSON.stringify` to filter keys, or copy the object and delete keys before serializing. Never rely on `toString` or dynamic inspection to redact sensitive data in production logs—apply explicit filters before output.

Example:

```js
const safe = (obj) => JSON.stringify(obj, (k,v) => k === 'password' ? undefined : v);
```

Q19 — How to pretty-print JSON with stable key ordering?

Answer: JavaScript object insertion order is deterministic for string keys, but to ensure stable ordering across runs, explicitly sort keys when serializing (e.g., use replacer to output keys in sorted order or build a new object with sorted keys). There are libraries (like `json-stable-stringify`) for stable output.

Example:

```js
function stableStringify(obj) {
  if (obj && typeof obj === 'object' && !Array.isArray(obj)) {
    const keys = Object.keys(obj).sort();
    const out = {};
    keys.forEach(k => out[k] = obj[k]);
    return JSON.stringify(out);
  }
  return JSON.stringify(obj);
}
```

Q20 — Interview prompt: "Given an object with getters that have side effects, explain what happens during logging and how to avoid unintended side effects."

Answer (points to mention): `JSON.stringify` and many inspect tools will read getters, causing side effects. To avoid them: convert object to a plain data object first (copy property values safely), use replacer or custom inspection hooks, or avoid side effects inside getters—getters should be side-effect free.

---

## Suggested uses
- Add this file to interview prep reading list
- Use examples in live coding interviews
- Extend with small runnable `.js` examples for each trick

---

If you want, I can:
- Add runnable `.js` examples and tests for the trickiest questions (safe stringify, replacer patterns, util.inspect customization)
- Add a short `cheat-sheet.md` showing one-line commands for Node/browser debugging
- Insert a section with common `console` options in browsers (Chrome DevTools) and Node

Which follow-up should I do next?