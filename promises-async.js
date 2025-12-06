/**
 * ============================================================================
 * JAVASCRIPT PROMISES - FROM BASICS TO ADVANCED
 * Interview Prep: Callbacks, Promises, Async/Await, Promise Combinators
 * ============================================================================
 * 
 * Topics Covered:
 * 1. What are Promises?
 * 2. Promise States (Pending, Fulfilled, Rejected)
 * 3. Creating Promises
 * 4. .then(), .catch(), .finally()
 * 5. Promise Chaining
 * 6. Error Handling
 * 7. Promise Combinators (Promise.all, Promise.race, Promise.allSettled, Promise.any)
 * 8. Async/Await
 * 9. Building Promise Polyfills
 * 10. Interview Questions & Answers
 * 11. Real-World Examples
 * 12. Common Mistakes & Best Practices
 */

// ============================================================================
// SECTION 1: WHAT ARE PROMISES?
// ============================================================================

console.log("\n========== SECTION 1: WHAT ARE PROMISES? ==========\n");

/**
 * A Promise is an object in JavaScript that represents the eventual completion
 * (or failure) of an asynchronous operation and its resulting value.
 * 
 * Instead of passing callbacks to functions, promises return an object that 
 * you can attach callbacks to.
 */

console.log("Promise Example:");
const myPromise = new Promise((resolve, reject) => {
    console.log("Promise created (executor runs immediately)");
    setTimeout(() => {
        resolve("Success!");
    }, 500);
});

console.log("Promise object:", myPromise);

// ============================================================================
// SECTION 2: PROMISE STATES
// ============================================================================

console.log("\n========== SECTION 2: PROMISE STATES ==========\n");

/**
 * A Promise is always in one of three states:
 * 
 * 1. PENDING: Initial state, operation hasn't completed yet
 * 2. FULFILLED: Operation succeeded, promise has a result value
 * 3. REJECTED: Operation failed, promise has a reason (error)
 * 
 * Once a promise moves to FULFILLED or REJECTED, it CANNOT change states.
 * This is called "settled" - the promise has reached a final state.
 */

console.log("--- Promise States Demo ---\n");

// Pending state
const pendingPromise = new Promise((resolve, reject) => {
    console.log("1. Promise created - State: PENDING");
    // Never resolves or rejects - stays pending forever!
});

// Fulfilled state
const fulfilledPromise = new Promise((resolve, reject) => {
    console.log("2. Promise created - State: PENDING");
    resolve("Fulfilled!");
    console.log("3. Promise resolved - State: FULFILLED");
});

// Rejected state
const rejectedPromise = new Promise((resolve, reject) => {
    console.log("4. Promise created - State: PENDING");
    reject("Something went wrong!");
    console.log("5. Promise rejected - State: REJECTED");
});

// Immutable state example
const immutablePromise = new Promise((resolve, reject) => {
    resolve("First resolution");
    resolve("Second resolution"); // This is ignored!
    reject("Rejection"); // This is also ignored!
});

immutablePromise.then(value => {
    console.log("6. Immutable promise value:", value);
    // Output: "First resolution" - state cannot change
});

// ============================================================================
// SECTION 3: CREATING PROMISES
// ============================================================================

console.log("\n========== SECTION 3: CREATING PROMISES ==========\n");

/**
 * 3.1: Creating with constructor
 */
console.log("--- 3.1: Promise Constructor ---");

const promise1 = new Promise((resolve, reject) => {
    if (true) {
        resolve("Success!");
    } else {
        reject("Failed!");
    }
});

promise1.then(value => console.log("Result:", value));

/**
 * 3.2: Static methods to create promises
 */
console.log("\n--- 3.2: Static Promise Methods ---");

// Promise.resolve() - Returns a fulfilled promise
const resolved = Promise.resolve("Already done!");
resolved.then(value => console.log("Promise.resolve():", value));

// Promise.reject() - Returns a rejected promise
const rejected = Promise.reject("Already failed!");
rejected.catch(error => console.log("Promise.reject():", error));

/**
 * 3.3: Wrapping callbacks with Promises
 */
console.log("\n--- 3.3: Converting Callback to Promise ---");

// Old callback style
function fetchUserOld(id, callback) {
    setTimeout(() => {
        callback({ id, name: "John Doe" });
    }, 300);
}

// New promise style
function fetchUserNew(id) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (id > 0) {
                resolve({ id, name: "John Doe" });
            } else {
                reject("Invalid user ID");
            }
        }, 300);
    });
}

fetchUserNew(1).then(user => console.log("User:", user.name));

// ============================================================================
// SECTION 4: .then(), .catch(), .finally()
// ============================================================================

console.log("\n========== SECTION 4: then(), catch(), finally() ==========\n");

/**
 * 4.1: .then() - Handle fulfilled promises
 */
console.log("--- 4.1: .then() ---");

const promise2 = Promise.resolve(10);
promise2
    .then(value => {
        console.log("First .then() receives:", value);
        return value * 2; // Returns a new value
    })
    .then(value => {
        console.log("Second .then() receives:", value);
        return value + 5;
    })
    .then(value => {
        console.log("Third .then() receives:", value);
    });

/**
 * 4.2: .catch() - Handle rejected promises
 */
console.log("\n--- 4.2: .catch() ---");

const promise3 = Promise.reject("Something failed");
promise3
    .catch(error => {
        console.log("Error caught:", error);
        return "Recovered!"; // Can recover from error
    })
    .then(value => {
        console.log("After recovery:", value);
    });

/**
 * 4.3: .finally() - Always runs (fulfilled or rejected)
 */
console.log("\n--- 4.3: .finally() ---");

Promise.resolve("Success")
    .finally(() => {
        console.log("Finally runs - cleanup or logging");
    })
    .then(value => console.log("Value after finally:", value));

Promise.reject("Error")
    .finally(() => {
        console.log("Finally runs even on rejection");
    })
    .catch(error => console.log("Caught after finally:", error));

/**
 * 4.4: Chaining .then() and .catch()
 */
console.log("\n--- 4.4: Promise Chain ---");

const promise4 = new Promise((resolve, reject) => {
    setTimeout(() => resolve(5), 200);
});

promise4
    .then(result => {
        console.log("Step 1: Received", result);
        return result * 2;
    })
    .then(result => {
        console.log("Step 2: Received", result);
        if (result > 8) {
            return result + 10;
        } else {
            throw new Error("Result too small");
        }
    })
    .then(result => {
        console.log("Step 3: Received", result);
    })
    .catch(error => {
        console.log("Error in chain:", error.message);
    });

// ============================================================================
// SECTION 5: ERROR HANDLING
// ============================================================================

console.log("\n========== SECTION 5: ERROR HANDLING ==========\n");

/**
 * 5.1: Error propagation in chains
 */
console.log("--- 5.1: Error Propagation ---");

Promise.resolve(10)
    .then(value => {
        throw new Error("Intentional error");
    })
    .then(value => {
        console.log("This won't run");
    })
    .catch(error => {
        console.log("Caught error:", error.message);
    });

/**
 * 5.2: Multiple catch blocks
 */
console.log("\n--- 5.2: Multiple Catch Blocks ---");

Promise.resolve(5)
    .then(value => {
        throw new Error("First error");
    })
    .catch(error => {
        console.log("First catch:", error.message);
        throw new Error("Second error");
    })
    .catch(error => {
        console.log("Second catch:", error.message);
    });

/**
 * 5.3: Try/catch in async (covered in Section 8)
 */
console.log("\n--- 5.3: Error Handling Strategies ---");

/*
STRATEGY 1: Centralized catch
promise
    .then(handleSuccess)
    .catch(handleError);

STRATEGY 2: Per-step error handling
promise
    .then(handleSuccess, handleError)
    .then(handleSuccess2, handleError2);

STRATEGY 3: Async/await with try/catch
async function getData() {
    try {
        const data = await promise;
    } catch (error) {
        console.log("Error:", error);
    }
}
*/

// ============================================================================
// SECTION 6: PROMISE COMBINATORS
// ============================================================================

console.log("\n========== SECTION 6: PROMISE COMBINATORS ==========\n");

// Sample promises for combinators
function delay(ms, value) {
    return new Promise(resolve => setTimeout(() => resolve(value), ms));
}

function delayReject(ms, error) {
    return new Promise((resolve, reject) => setTimeout(() => reject(error), ms));
}

/**
 * 6.1: Promise.all() - All promises must fulfill
 */
console.log("--- 6.1: Promise.all() ---");

const allPromises = Promise.all([
    delay(100, "Result 1"),
    delay(200, "Result 2"),
    delay(150, "Result 3")
]);

allPromises
    .then(results => {
        console.log("Promise.all() results:", results);
        // Output: ["Result 1", "Result 2", "Result 3"]
    });

// If any promise rejects, entire Promise.all() rejects
const allWithRejection = Promise.all([
    delay(100, "Result 1"),
    delayReject(50, "Error!"),
    delay(150, "Result 3")
]);

allWithRejection.catch(error => {
    console.log("Promise.all() rejected:", error);
});

/**
 * 6.2: Promise.race() - First promise wins
 */
console.log("\n--- 6.2: Promise.race() ---");

const racePromises = Promise.race([
    delay(300, "Slow"),
    delay(100, "Fast"),
    delay(200, "Medium")
]);

racePromises.then(result => {
    console.log("Promise.race() winner:", result);
    // Output: "Fast" (resolved first)
});

/**
 * 6.3: Promise.allSettled() - All complete (no matter what)
 */
console.log("\n--- 6.3: Promise.allSettled() ---");

const settledPromises = Promise.allSettled([
    delay(100, "Success 1"),
    delayReject(50, "Error!"),
    delay(150, "Success 2")
]);

settledPromises.then(results => {
    console.log("Promise.allSettled() results:");
    results.forEach((result, index) => {
        if (result.status === "fulfilled") {
            console.log(`  [${index}] Fulfilled:`, result.value);
        } else {
            console.log(`  [${index}] Rejected:`, result.reason);
        }
    });
});

/**
 * 6.4: Promise.any() - First fulfilled (ignores rejections)
 */
console.log("\n--- 6.4: Promise.any() ---");

const anyPromises = Promise.any([
    delayReject(100, "Error 1"),
    delayReject(50, "Error 2"),
    delay(200, "Success!")
]);

anyPromises.then(result => {
    console.log("Promise.any() first fulfilled:", result);
});

// If all reject, Promise.any() rejects with AggregateError
const allRejected = Promise.any([
    delayReject(50, "Error 1"),
    delayReject(100, "Error 2")
]);

allRejected.catch(error => {
    console.log("Promise.any() all rejected:", error.errors);
});

/**
 * 6.5: Combinator Comparison Table
 */
console.log("\n--- 6.5: Combinator Comparison ---");

/*
┌─────────────────┬─────────────┬──────────────┬──────────────┐
│ Combinator      │ Resolves    │ Rejects if   │ Output       │
├─────────────────┼─────────────┼──────────────┼──────────────┤
│ Promise.all()   │ All succeed │ Any rejects  │ Array        │
│ Promise.race()  │ First done  │ First rejects│ Single value │
│ Promise.any()   │ First ok    │ All reject   │ Single value │
│ allSettled()    │ All settle  │ Never        │ Array        │
└─────────────────┴─────────────┴──────────────┴──────────────┘

Use Promise.all() when: All operations must succeed
Use Promise.race() when: First completion matters
Use Promise.any()  when: You need first success, ignore failures
Use allSettled()   when: You need all results regardless of status
*/

// ============================================================================
// SECTION 7: ASYNC/AWAIT
// ============================================================================

console.log("\n========== SECTION 7: ASYNC/AWAIT ==========\n");

/**
 * 7.1: Async function basics
 */
console.log("--- 7.1: Async Function Basics ---");

async function asyncExample() {
    console.log("Async function starts");
    return "Async function result";
}

// Async functions always return a Promise
const asyncPromise = asyncExample();
console.log("asyncExample() returns:", asyncPromise);

asyncPromise.then(result => {
    console.log("Result:", result);
});

/**
 * 7.2: Await keyword
 */
console.log("\n--- 7.2: Await Keyword ---");

async function awaitExample() {
    console.log("Before await");
    const result = await delay(200, "Delayed value");
    console.log("After await - Result:", result);
    return result;
}

awaitExample().then(() => console.log("Await example complete"));

/**
 * 7.3: Async/await with multiple operations
 */
console.log("\n--- 7.3: Multiple Awaits ---");

async function multipleAwaits() {
    const val1 = await delay(100, "First");
    console.log("Got first:", val1);

    const val2 = await delay(100, "Second");
    console.log("Got second:", val2);

    const val3 = await delay(100, "Third");
    console.log("Got third:", val3);

    return `${val1}, ${val2}, ${val3}`;
}

multipleAwaits().then(result => console.log("Complete:", result));

/**
 * 7.4: Sequential vs Parallel with async/await
 */
console.log("\n--- 7.4: Sequential vs Parallel ---");

async function sequential() {
    console.log("Sequential start");
    const a = await delay(100, "A");
    const b = await delay(100, "B");
    const c = await delay(100, "C");
    console.log("Sequential:", a, b, c, "- Total: ~300ms");
}

async function parallel() {
    console.log("Parallel start");
    const [a, b, c] = await Promise.all([
        delay(100, "A"),
        delay(100, "B"),
        delay(100, "C")
    ]);
    console.log("Parallel:", a, b, c, "- Total: ~100ms");
}

sequential();
setTimeout(() => parallel(), 400);

/**
 * 7.5: Error handling with try/catch
 */
console.log("\n--- 7.5: Try/Catch Error Handling ---");

async function tryBlockExample() {
    try {
        const result1 = await delay(100, 10);
        const result2 = await delayReject(50, "Something failed!");
        console.log("Won't reach here");
    } catch (error) {
        console.log("Caught error:", error);
    } finally {
        console.log("Finally block executes");
    }
}

tryBlockExample();

// ============================================================================
// SECTION 8: BUILDING PROMISE POLYFILLS
// ============================================================================

console.log("\n========== SECTION 8: BUILDING PROMISE POLYFILLS ==========\n");

/**
 * 8.1: Simplified Promise Implementation
 * 
 * This is a simplified version to understand how Promises work internally.
 * Real Promise implementation is more complex.
 */

console.log("--- 8.1: Simple Promise Polyfill ---");

class SimplePromise {
    constructor(executor) {
        this.state = "pending"; // pending, fulfilled, rejected
        this.value = undefined;
        this.reason = undefined;
        this.onFulfilledCallbacks = [];
        this.onRejectedCallbacks = [];

        const resolve = (value) => {
            if (this.state === "pending") {
                this.state = "fulfilled";
                this.value = value;
                // Call all registered callbacks
                this.onFulfilledCallbacks.forEach(callback => callback(value));
            }
        };

        const reject = (reason) => {
            if (this.state === "pending") {
                this.state = "rejected";
                this.reason = reason;
                // Call all registered callbacks
                this.onRejectedCallbacks.forEach(callback => callback(reason));
            }
        };

        try {
            executor(resolve, reject);
        } catch (error) {
            reject(error);
        }
    }

    then(onFulfilled, onRejected) {
        return new SimplePromise((resolve, reject) => {
            const handleFulfilled = () => {
                try {
                    const result = onFulfilled(this.value);
                    resolve(result);
                } catch (error) {
                    reject(error);
                }
            };

            const handleRejected = () => {
                try {
                    const result = onRejected(this.reason);
                    resolve(result);
                } catch (error) {
                    reject(error);
                }
            };

            if (this.state === "fulfilled") {
                handleFulfilled();
            } else if (this.state === "rejected") {
                handleRejected();
            } else {
                // Still pending, register callbacks
                this.onFulfilledCallbacks.push(handleFulfilled);
                this.onRejectedCallbacks.push(handleRejected);
            }
        });
    }

    catch(onRejected) {
        return this.then(undefined, onRejected);
    }
}

// Test SimplePromise
const simpleP = new SimplePromise((resolve, reject) => {
    setTimeout(() => resolve("Simple Promise works!"), 100);
});

simpleP.then(value => console.log(value));

/**
 * 8.2: Promise.all() polyfill
 */
console.log("\n--- 8.2: Promise.all() Polyfill ---");

function promiseAllPolyfill(promises) {
    return new Promise((resolve, reject) => {
        const results = [];
        let completed = 0;

        promises.forEach((promise, index) => {
            Promise.resolve(promise)
                .then(value => {
                    results[index] = value;
                    completed++;
                    if (completed === promises.length) {
                        resolve(results);
                    }
                })
                .catch(error => reject(error));
        });
    });
}

// Test Promise.all polyfill
promiseAllPolyfill([
    delay(50, "A"),
    delay(100, "B"),
    delay(75, "C")
]).then(results => console.log("Promise.all polyfill:", results));

/**
 * 8.3: Promise.race() polyfill
 */
console.log("\n--- 8.3: Promise.race() Polyfill ---");

function promiseRacePolyfill(promises) {
    return new Promise((resolve, reject) => {
        promises.forEach(promise => {
            Promise.resolve(promise)
                .then(value => resolve(value))
                .catch(error => reject(error));
        });
    });
}

// Test Promise.race polyfill
promiseRacePolyfill([
    delay(200, "Slow"),
    delay(50, "Fast"),
    delay(150, "Medium")
]).then(result => console.log("Promise.race polyfill:", result));

/**
 * 8.4: Promise.allSettled() polyfill
 */
console.log("\n--- 8.4: Promise.allSettled() Polyfill ---");

function promiseAllSettledPolyfill(promises) {
    return new Promise((resolve) => {
        const results = [];
        let completed = 0;

        promises.forEach((promise, index) => {
            Promise.resolve(promise)
                .then(value => {
                    results[index] = { status: "fulfilled", value };
                    completed++;
                    if (completed === promises.length) {
                        resolve(results);
                    }
                })
                .catch(reason => {
                    results[index] = { status: "rejected", reason };
                    completed++;
                    if (completed === promises.length) {
                        resolve(results);
                    }
                });
        });
    });
}

// Test Promise.allSettled polyfill
promiseAllSettledPolyfill([
    delay(50, "Success"),
    delayReject(75, "Error"),
    delay(100, "Success 2")
]).then(results => {
    console.log("Promise.allSettled polyfill:");
    results.forEach((r, i) => console.log(`  [${i}]:`, r));
});

// ============================================================================
// SECTION 9: REAL-WORLD EXAMPLES
// ============================================================================

console.log("\n========== SECTION 9: REAL-WORLD EXAMPLES ==========\n");

/**
 * 9.1: API Call with Retry Logic
 */
console.log("--- 9.1: API Call with Retry ---");

function apiCallWithRetry(url, maxRetries = 3) {
    return new Promise((resolve, reject) => {
        let attempts = 0;

        function attempt() {
            attempts++;
            console.log(`  Attempt ${attempts} for ${url}`);

            // Simulate API call (fail first 2 times)
            if (attempts < 2) {
                setTimeout(() => {
                    console.log(`  Attempt ${attempts} failed - retrying`);
                    attempt();
                }, 100);
            } else {
                setTimeout(() => {
                    resolve({ data: "API response" });
                }, 100);
            }
        }

        attempt();
    });
}

apiCallWithRetry("/api/users").then(response => {
    console.log("Final response:", response);
});

/**
 * 9.2: Timeout Promise
 */
console.log("\n--- 9.2: Promise with Timeout ---");

function promiseWithTimeout(promise, timeoutMs) {
    return Promise.race([
        promise,
        new Promise((resolve, reject) => {
            setTimeout(() => reject(new Error("Timeout!")), timeoutMs);
        })
    ]);
}

// Fast operation - succeeds before timeout
promiseWithTimeout(delay(100, "Success"), 500)
    .then(result => console.log("Result before timeout:", result));

// Slow operation - times out
promiseWithTimeout(delay(1000, "Too slow"), 500)
    .catch(error => console.log("Operation timed out:", error.message));

/**
 * 9.3: Queuing Promises (execute in order)
 */
console.log("\n--- 9.3: Promise Queue ---");

class PromiseQueue {
    constructor() {
        this.queue = [];
        this.running = false;
    }

    add(promiseFn) {
        this.queue.push(promiseFn);
        this.process();
    }

    async process() {
        if (this.running || this.queue.length === 0) return;

        this.running = true;
        while (this.queue.length > 0) {
            const promiseFn = this.queue.shift();
            try {
                await promiseFn();
            } catch (error) {
                console.log("Queue error:", error);
            }
        }
        this.running = false;
    }
}

const queue = new PromiseQueue();
queue.add(() => delay(100, "Task 1").then(() => console.log("Task 1 done")));
queue.add(() => delay(100, "Task 2").then(() => console.log("Task 2 done")));
queue.add(() => delay(100, "Task 3").then(() => console.log("Task 3 done")));

/**
 * 9.4: Debounce with Promises
 */
console.log("\n--- 9.4: Debounce with Promises ---");

function debouncePromise(fn, delay) {
    let timeoutId;
    return function (...args) {
        return new Promise((resolve) => {
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => {
                resolve(fn(...args));
            }, delay);
        });
    };
}

const debouncedSearch = debouncePromise((query) => {
    console.log("Searching for:", query);
    return delay(100, `Results for "${query}"`);
}, 300);

debouncedSearch("react")
    .then(result => console.log("Search result:", result));

// ============================================================================
// SECTION 10: COMMON MISTAKES & BEST PRACTICES
// ============================================================================

console.log("\n========== SECTION 10: MISTAKES & BEST PRACTICES ==========\n");

console.log("--- Common Mistakes ---\n");

/**
 * MISTAKE 1: Forgetting to return in .then()
 */
console.log("❌ Mistake 1: Forgetting to return");
/*
delay(100, 5)
    .then(value => {
        value * 2; // ❌ Not returned!
    })
    .then(value => {
        console.log(value); // undefined
    });
*/

console.log("✅ Solution: Return the value");
/*
delay(100, 5)
    .then(value => {
        return value * 2; // ✅ Returned
    })
    .then(value => {
        console.log(value); // 10
    });
*/

/**
 * MISTAKE 2: Not handling errors
 */
console.log("\n❌ Mistake 2: Unhandled rejection");
/*
delayReject(100, "Error").then(value => {
    console.log(value);
});
// ❌ Error is not caught - unhandled rejection warning!
*/

console.log("✅ Solution: Always add .catch()");
/*
delayReject(100, "Error")
    .then(value => console.log(value))
    .catch(error => console.log("Caught:", error));
*/

/**
 * MISTAKE 3: Creating promise inside loop unnecessarily
 */
console.log("\n❌ Mistake 3: Unnecessary loop");
/*
for (let i = 0; i < 3; i++) {
    delay(100, i).then(value => console.log(value));
    // ❌ Creates 3 promises that run in parallel
    // Takes ~100ms
}
*/

console.log("✅ Solution: Use Promise.all() or sequential");
/*
Promise.all([
    delay(100, 0),
    delay(100, 1),
    delay(100, 2)
]).then(results => console.log(results));
*/

/**
 * MISTAKE 4: Mixing async/await with .then()
 */
console.log("\n❌ Mistake 4: Mixing async/await and .then()");
/*
async function mixed() {
    const a = await delay(100, "A");
    return delay(100, "B")
        .then(b => a + b); // ❌ Mixing styles
}
*/

console.log("✅ Solution: Keep one style");
/*
async function clean() {
    const a = await delay(100, "A");
    const b = await delay(100, "B");
    return a + b; // ✅ Clean async/await
}
*/

/**
 * MISTAKE 5: Async function that doesn't await
 */
console.log("\n❌ Mistake 5: Async without await");
/*
async function mistake() {
    const result = delay(100, "Value");
    console.log(result); // ❌ Logs Promise, not value
}
*/

console.log("✅ Solution: Use await");
/*
async function correct() {
    const result = await delay(100, "Value");
    console.log(result); // ✅ Logs value
}
*/

// ============================================================================
// SECTION 11: INTERVIEW QUESTIONS & ANSWERS
// ============================================================================

console.log("\n========== SECTION 11: INTERVIEW QUESTIONS ==========\n");

/**
 * Q1: What is a Promise? Explain its states.
 */
console.log("--- Q1: What is a Promise? ---");
console.log(`
A Promise is an object representing the eventual result of an async operation.

States:
1. PENDING: Initial state, operation hasn't completed
2. FULFILLED: Operation succeeded, has a result value
3. REJECTED: Operation failed, has a reason (error)

Key: Once fulfilled or rejected, state CANNOT change (immutable).

Example:
const promise = new Promise((resolve, reject) => {
    if (success) {
        resolve("Success value");
    } else {
        reject("Error reason");
    }
});
`);

/**
 * Q2: What's the difference between Promise and Callback?
 */
console.log("\n--- Q2: Promise vs Callback ---");
console.log(`
CALLBACKS:
- Pass function to another function
- Executes when async operation completes
- Can lead to callback hell (pyramid of doom)
- Error handling is scattered

PROMISES:
- Returns object that will eventually have a result
- Chain .then(), .catch(), .finally()
- Prevents callback hell with clean chaining
- Centralized error handling

Example:
// Callback style
function getData(callback) {
    setTimeout(() => callback("data"), 100);
}
getData(data => console.log(data));

// Promise style
function getData() {
    return new Promise(resolve => {
        setTimeout(() => resolve("data"), 100);
    });
}
getData().then(data => console.log(data));
`);

/**
 * Q3: Explain async/await vs Promises
 */
console.log("\n--- Q3: Async/Await vs Promises ---");
console.log(`
PROMISES:
- Return promise object
- Chain with .then()
- More explicit with .then().catch()

ASYNC/AWAIT:
- Built on top of Promises
- async function always returns Promise
- await pauses execution until Promise settles
- Use try/catch for errors
- Looks synchronous, runs asynchronously

Example:
// Promise chain
function getData() {
    return fetch(url)
        .then(res => res.json())
        .then(data => console.log(data))
        .catch(error => console.log(error));
}

// Async/Await (cleaner)
async function getData() {
    try {
        const res = await fetch(url);
        const data = await res.json();
        console.log(data);
    } catch (error) {
        console.log(error);
    }
}
`);

/**
 * Q4: What's the difference between Promise.all() and Promise.allSettled()?
 */
console.log("\n--- Q4: Promise.all vs allSettled ---");
console.log(`
PROMISE.ALL():
- Waits for ALL promises to fulfill
- Rejects immediately if ANY promise rejects
- Returns array of values in same order
- Use when: All operations must succeed

PROMISE.ALLSETTLED():
- Waits for ALL promises to settle (fulfill or reject)
- Never rejects
- Returns array of {status, value/reason}
- Use when: You need all results regardless of status

Example:
// Promise.all - fails fast
Promise.all([p1, p2, p3]) // Rejects if any fails

// allSettled - gets all results
Promise.allSettled([p1, p2, p3]) // Always succeeds
// [{status: 'fulfilled', value: ...}, 
//  {status: 'rejected', reason: ...}, ...]
`);

/**
 * Q5: What is Promise chaining? Show an example.
 */
console.log("\n--- Q5: Promise Chaining ---");
console.log(`
Promise chaining: Connecting multiple .then() calls together.
Each .then() receives result from previous .then()
Each .then() returns a new Promise

Example:
fetch(url)
    .then(response => response.json())     // Step 1: Parse JSON
    .then(data => {
        console.log(data);
        return data.userId;                 // Step 2: Extract userId
    })
    .then(userId => {
        return fetch(userUrl(userId));      // Step 3: Fetch user
    })
    .then(response => response.json())      // Step 4: Parse response
    .then(user => {
        console.log("User:", user);         // Step 5: Use data
    })
    .catch(error => {
        console.log("Error anywhere:", error);  // Catch any error
    });

Key: Each step waits for previous step to complete
`);

/**
 * Q6: How do you handle errors in Promises?
 */
console.log("\n--- Q6: Error Handling ---");
console.log(`
METHOD 1: Single .catch() at end
promise
    .then(step1)
    .then(step2)
    .then(step3)
    .catch(error => {
        // Catches error from any step
        console.log("Error:", error);
    });

METHOD 2: .catch() at each step
promise
    .then(step1, errorHandler1)
    .then(step2, errorHandler2)
    .then(step3, errorHandler3);

METHOD 3: .finally() for cleanup
promise
    .then(success => {})
    .catch(error => {})
    .finally(() => {
        // Runs no matter what - cleanup
    });

METHOD 4: Async/await with try/catch
async function getData() {
    try {
        const data = await promise;
        console.log(data);
    } catch (error) {
        console.log("Error:", error);
    } finally {
        console.log("Cleanup");
    }
}

BEST: Use .catch() or try/catch - single error handler
`);

/**
 * Q7: What is Promise.race()? Give an example.
 */
console.log("\n--- Q7: Promise.race() ---");
console.log(`
Promise.race(): Returns the first promise that settles
(fulfills OR rejects - doesn't matter which)

Returns: The result of the first settled promise

Use case: Timeout, pick fastest response, etc.

Example:
const timeout = new Promise((_, reject) => {
    setTimeout(() => reject("Request timeout"), 5000);
});

const request = fetch(url);

Promise.race([request, timeout])
    .then(response => console.log(response))
    .catch(error => console.log(error));

// If fetch completes first -> success
// If timeout completes first -> error
`);

/**
 * Q8: Explain Promise constructor executor
 */
console.log("\n--- Q8: Promise Executor ---");
console.log(`
Executor: Function passed to Promise constructor
Runs IMMEDIATELY when Promise is created (not when .then() is called)

Syntax:
const promise = new Promise((resolve, reject) => {
    // executor runs immediately
    // resolve: call when operation succeeds
    // reject: call when operation fails
});

Example:
console.log("Before Promise");
const p = new Promise((resolve, reject) => {
    console.log("Executor runs immediately");
    resolve("Done");
});
console.log("After Promise");
p.then(value => console.log(value));

Output:
Before Promise
Executor runs immediately
After Promise
Done
`);

/**
 * Q9: What happens if you don't await an async function?
 */
console.log("\n--- Q9: Not Awaiting Async ---");
console.log(`
If you don't await an async function, it returns a Promise
but code continues without waiting.

Example:
async function getData() {
    return await delay(1000, "Data");
}

// Without await
console.log(getData()); // Logs Promise (not data!)
console.log("This runs immediately");

// With await
async function main() {
    const data = await getData(); // Waits for 1000ms
    console.log(data); // "Data"
}

// With .then()
getData().then(data => console.log(data));

KEY: Always await or .then() if you need the value
`);

/**
 * Q10: How do you implement Promise.all()?
 */
console.log("\n--- Q10: Implement Promise.all() ---");
console.log(`
Promise.all([p1, p2, p3]):
1. Takes array of promises
2. Waits for ALL to fulfill
3. Returns array of results
4. Rejects if ANY promise rejects

Implementation:
function promiseAll(promises) {
    return new Promise((resolve, reject) => {
        const results = [];
        let completed = 0;

        promises.forEach((promise, index) => {
            Promise.resolve(promise) // Convert to Promise
                .then(value => {
                    results[index] = value;
                    completed++;
                    if (completed === promises.length) {
                        resolve(results);
                    }
                })
                .catch(error => reject(error));
        });
    });
}
`);

// ============================================================================
// SECTION 12: PRACTICE PROBLEMS
// ============================================================================

console.log("\n========== SECTION 12: PRACTICE PROBLEMS ==========\n");

console.log(`
PRACTICE PROBLEMS:

1. SEQUENTIAL EXECUTION:
   Create a function that runs 3 async operations in sequence
   (each waits for previous to complete)

2. RETRY LOGIC:
   Create a function that retries an async operation up to 3 times
   if it fails

3. CONCURRENT WITH LIMIT:
   Create a function that runs max 2 async operations at a time
   (process a queue)

4. PROMISE TIMEOUT:
   Create a function that rejects if operation takes more than 5s

5. ALL SETTLED WITH RESULTS:
   Create a function using Promise.allSettled() that logs
   successful and failed operations separately

6. ERROR RECOVERY:
   Create a chain where if step2 fails, use default value

7. DYNAMIC PROMISES:
   Create promises array dynamically and use Promise.all()

8. THROTTLE WITH PROMISES:
   Create a throttled version of an async function

9. BUILD PROMISE.ANY() POLYFILL:
   Implement Promise.any() that resolves with first success
   rejects only if ALL fail

10. RACE CONDITION DEMO:
    Show race condition with multiple promises
    accessing/modifying same variable
`);

console.log("\n========== PROMISES MASTERY COMPLETE ==========\n");
console.log("Review Key Concepts:");
console.log("✓ States: Pending → Fulfilled/Rejected (immutable)");
console.log("✓ .then() chains results, .catch() handles errors");
console.log("✓ Combinators: all, race, allSettled, any");
console.log("✓ Async/await is syntactic sugar over Promises");
console.log("✓ Try/catch for error handling in async functions");
console.log("✓ Always handle errors or use try/catch");
console.log("✓ Sequential vs Parallel execution");
