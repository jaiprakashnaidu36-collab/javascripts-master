# JavaScript Built-in Methods & Exceptions Cheat Sheet

A quick-reference guide for full-stack interviews covering built-in **Array**, **String**, and **Object** methods, along with **core JavaScript error types** and **common gotchas**.

---

## 1. Core JavaScript Error Types

| Error Type | What It Means | Common Trigger |
| :--- | :--- | :--- |
| **`ReferenceError`** | Scope resolution failed—the variable doesn't exist or isn't initialized yet. | Accessing an undeclared variable, or using `let`/`const` before declaration. |
| **`TypeError`** | The variable exists, but you performed an invalid operation on its type. | Reading a property of `null`/`undefined`, reassigning `const`, or calling a non-function. |
| **`SyntaxError`** | The JS engine couldn't parse your code before running it. | Missing brackets, invalid JSON in `JSON.parse()`, or `await` outside an `async` function. |
| **`RangeError`** | A value or call depth went outside its allowed limits. | Infinite recursion (`Maximum call stack size exceeded`) or `new Array(-1)`. |
| **`AggregateError`** | Multiple errors wrapped into a single error object. | All promises rejecting inside `Promise.any()`. |

---

## 2. High-Value Exceptions & Gotchas

### 1. Temporal Dead Zone (`let`/`const` vs. `var`)
```js
console.log(a); // undefined (hoisted and initialized to undefined)
var a = 5;

console.log(b); // ReferenceError: Cannot access 'b' before initialization
let b = 10;
```
* **Why:** `let` and `const` are hoisted, but remain uninitialized in the Temporal Dead Zone until execution reaches their declaration line.

### 2. `Cannot read properties of undefined` (`TypeError`)
```js
const user = {};
console.log(user.profile.name);  // TypeError: Cannot read properties of undefined
console.log(user.profile?.name); // undefined (safe with optional chaining)
```
* **Why:** `user.profile` is `undefined`. Accessing a property on `undefined` or `null` throws a `TypeError`.

### 3. Reassigning `const` vs. Mutating `const`
```js
const obj = { a: 1 };
obj.a = 2;      // Works!
obj = { a: 3 }; // TypeError: Assignment to constant variable
```
* **Why:** `const` locks the **memory reference**, not the contents inside the object or array.

### 4. Dynamic Keys: Dot vs. Bracket Notation
```js
const key = "name";
const user = { name: "Jaiprakash", arr: [10, 20, 30] };

console.log(user.key);       // undefined (looks for literal property "key")
console.log(user[key]);      // "Jaiprakash" (evaluates variable `key` -> "name")
console.log(user["arr"][1]); // 20 (correct bracket notation for nested array)
// console.log(user[arr[1]]); // ReferenceError: arr is not defined
```
* **Why:** Dot notation treats what follows as a literal property name. Bracket notation evaluates the expression inside `[]` first in the current scope.

### 5. Reference Equality (`[] === []` is `false`)
```js
console.log([] === []); // false
console.log({} === {}); // false

const a = [1, 2];
const b = a;
console.log(a === b);   // true (same memory address)
```
* **Why:** Objects and arrays are compared by **memory reference**, not by value.

### 6. `NaN` and `typeof null` Traps
```js
console.log(NaN === NaN);       // false
console.log(Number.isNaN(NaN)); // true (preferred over global isNaN)
console.log(typeof null);       // "object" (legacy JS quirk)
```
* **Why:** `NaN` is never equal to itself. Always check for `null` explicitly with `val === null`.

### 7. Losing `this` Context When Extracting a Method
```js
const user = {
  name: "Jaiprakash",
  greet() {
    console.log(this.name);
  }
};

const fn = user.greet;
fn(); // undefined (or TypeError in strict mode)
```
* **Why:** `this` depends on **how a function is called**, not where it is defined. Fix with `user.greet.bind(user)` or `() => user.greet()`.

### 8. Calling a Method on the Wrong Type (`TypeError`)
```js
const num = 1234;
num.split(""); // TypeError: num.split is not a function
```
* **Why:** `.split()` belongs to `String.prototype`, not `Number.prototype`. Always verify `typeof` when handling API responses.

---

## 3. Array Built-in Methods

> **React Rule:** Never mutate state arrays directly. Prefer **non-mutating** methods when updating state.

### Non-Mutating Methods (Return a new array or value)

| Method | Description | Example |
| :--- | :--- | :--- |
| **`map(fn)`** | Transforms every element; returns a new array of the same length. | `[1, 2].map(x => x * 2)` → `[2, 4]` |
| **`filter(fn)`** | Returns a new array with elements that pass the condition. | `[1, 2, 3].filter(x => x > 1)` → `[2, 3]` |
| **`reduce(fn, init)`** | Accumulates all elements into a single value. | `[1, 2, 3].reduce((acc, x) => acc + x, 0)` → `6` |
| **`forEach(fn)`** | Loops over elements (returns `undefined`; cannot `break`). | `[1, 2].forEach(x => console.log(x))` |
| **`find(fn)`** | Returns the **first element** matching a condition (or `undefined`). | `[1, 5, 10].find(x => x > 3)` → `5` |
| **`findIndex(fn)`** | Returns the index of the first matching element (or `-1`). | `[1, 5, 10].findIndex(x => x > 3)` → `1` |
| **`some(fn)`** | Returns `true` if **at least one** element passes. | `[1, 2, 3].some(x => x > 2)` → `true` |
| **`every(fn)`** | Returns `true` if **all** elements pass. | `[1, 2, 3].every(x => x > 0)` → `true` |
| **`includes(val)`** | Checks if an exact value exists in the array. | `[1, 2].includes(2)` → `true` |
| **`indexOf(val)`** | Returns the first index of an exact value (or `-1`). | `["a", "b"].indexOf("b")` → `1` |
| **`slice(start, end)`** | Copies a portion of the array (`end` is excluded). | `[1, 2, 3, 4].slice(1, 3)` → `[2, 3]` |
| **`concat(...arrs)`** | Merges arrays into a new array. | `[1].concat([2, 3])` → `[1, 2, 3]` |
| **`join(sep)`** | Joins all elements into a single string. | `["a", "b"].join("-")` → `"a-b"` |
| **`flat(depth)`** | Flattens nested arrays up to the given depth. | `[1, [2, [3]]].flat(2)` → `[1, 2, 3]` |
| **`flatMap(fn)`** | Runs `map()` followed by `flat(1)`. | `[1, 2].flatMap(x => [x, x * 10])` → `[1, 10, 2, 20]` |
| **`at(index)`** | Gets element at index; supports negative indexing. | `[10, 20, 30].at(-1)` → `30` |

### Mutating Methods (Modify the original array in place)

| Method | Description | Example |
| :--- | :--- | :--- |
| **`push(...items)`** | Adds element(s) to the **end**; returns new length. | `arr.push(4)` |
| **`pop()`** | Removes and returns the **last** element. | `arr.pop()` |
| **`unshift(...items)`** | Adds element(s) to the **start**; returns new length. | `arr.unshift(0)` |
| **`shift()`** | Removes and returns the **first** element. | `arr.shift()` |
| **`splice(start, del, ...items)`** | Removes or inserts elements at any index. | `arr.splice(1, 1, "new")` |
| **`sort(compareFn)`** | Sorts in place. **Gotcha:** sorts as strings by default! | `[10, 2].sort((a, b) => a - b)` → `[2, 10]` |
| **`reverse()`** | Reverses the array in place. | `[1, 2, 3].reverse()` → `[3, 2, 1]` |
| **`fill(val, start, end)`** | Fills elements with a static value. | `new Array(3).fill(0)` → `[0, 0, 0]` |

### Modern Non-Mutating Alternatives (ES2023+)
* **`toSorted(compareFn)`**: Non-mutating version of `sort()`.
* **`toReversed()`**: Non-mutating version of `reverse()`.
* **`toSpliced(start, del, ...items)`**: Non-mutating version of `splice()`.

### Static Array Methods
* **`Array.isArray(val)`**: Reliably checks if a value is an array (`typeof []` is `"object"`).
* **`Array.from(iterable)`**: Converts array-like objects (`Set`, `NodeList`, strings) into real arrays.

---

## 4. String Built-in Methods

> **Note:** Strings in JavaScript are **always immutable**. Every method returns a new string.

### Searching

| Method | Description | Example |
| :--- | :--- | :--- |
| **`includes(str)`** | Checks if substring exists. | `"hello".includes("ell")` → `true` |
| **`indexOf(str)`** | First index of substring (or `-1`). | `"hello".indexOf("l")` → `2` |
| **`lastIndexOf(str)`** | Last index of substring (or `-1`). | `"hello".lastIndexOf("l")` → `3` |
| **`startsWith(str)`** | Checks if string starts with substring. | `"app.js".startsWith("app")` → `true` |
| **`endsWith(str)`** | Checks if string ends with substring. | `"app.js".endsWith(".js")` → `true` |

### Extracting & Splitting

| Method | Description | Example |
| :--- | :--- | :--- |
| **`slice(start, end)`** | Extracts a section (supports negative indexes). | `"hello".slice(1, 4)` → `"ell"` |
| **`substring(start, end)`** | Similar to `slice()`, but does not support negative indexes. | `"hello".substring(1, 4)` → `"ell"` |
| **`split(sep)`** | Splits string into an array of substrings. | `"a,b,c".split(",")` → `["a", "b", "c"]` |
| **`at(index)`** | Returns character at index (supports `-1`). | `"hello".at(-1)` → `"o"` |

### Formatting & Transforming

| Method | Description | Example |
| :--- | :--- | :--- |
| **`toLowerCase()`** | Converts string to lowercase. | `"Hi".toLowerCase()` → `"hi"` |
| **`toUpperCase()`** | Converts string to uppercase. | `"Hi".toUpperCase()` → `"HI"` |
| **`trim()`** | Removes whitespace from both ends (`trimStart`, `trimEnd`). | `"  hi  ".trim()` → `"hi"` |
| **`replace(a, b)`** | Replaces the **first** match. | `"a-b-c".replace("-", "_")` → `"a_b-c"` |
| **`replaceAll(a, b)`** | Replaces **all** matches. | `"a-b-c".replaceAll("-", "_")` → `"a_b_c"` |
| **`padStart(len, char)`** | Pads start until string reaches target length (`padEnd`). | `"5".padStart(3, "0")` → `"005"` |
| **`repeat(n)`** | Repeats the string `n` times. | `"ha".repeat(3)` → `"hahaha"` |

---

## 5. Object Built-in Methods

Most object utilities are **static methods** called directly on `Object`.

| Method | Description | Example |
| :--- | :--- | :--- |
| **`Object.keys(obj)`** | Returns an array of the object's own keys. | `Object.keys({ a: 1, b: 2 })` → `["a", "b"]` |
| **`Object.values(obj)`** | Returns an array of the object's own values. | `Object.values({ a: 1, b: 2 })` → `[1, 2]` |
| **`Object.entries(obj)`** | Returns an array of `[key, value]` pairs. | `Object.entries({ a: 1 })` → `[["a", 1]]` |
| **`Object.fromEntries(arr)`** | Converts `[key, value]` pairs back into an object. | `Object.fromEntries([["a", 1]])` → `{ a: 1 }` |
| **`Object.assign(target, src)`** | Shallow-copies properties from `src` into `target`. | `Object.assign({}, a, b)` |
| **`Object.hasOwn(obj, key)`** | Checks if `key` is a direct property (not inherited). | `Object.hasOwn(user, "name")` → `true` |
| **`Object.freeze(obj)`** | Prevents adding, removing, or modifying properties (shallow). | `Object.freeze(config)` |
| **`Object.seal(obj)`** | Prevents adding/removing properties, but allows editing existing ones. | `Object.seal(user)` |
| **`Object.groupBy(arr, fn)`** | Groups an array of objects by a callback return value. | `Object.groupBy(users, u => u.role)` |

### Deep Cloning Objects
* **`structuredClone(obj)`**: Built-in global function that performs a true deep copy (handles nested objects, arrays, `Date`, `Map`, `Set`, etc., unlike `JSON.parse(JSON.stringify(obj))`).