# DOM, Virtual DOM and Reconciliation in React

## 1. DOM — Document Object Model

The DOM (Document Object Model) is the browser's representation of an HTML document as a **tree of objects (nodes)**.

Consider the following HTML:

```html
<div>
    <h1>Hello</h1>
    <p>Welcome</p>
</div>
```

The browser converts this HTML into a DOM tree, which looks roughly like this:

```text
        div
       /   \
     h1     p
     |      |
   Hello  Welcome
```

### Why does the browser represent HTML as a tree of objects?

Every HTML element is represented as a DOM node with properties and methods that JavaScript can access and manipulate.

For example:

- `className` → Gets or sets the CSS class of an element.
- `innerText` → Gets or sets the visible text of an element.
- `textContent` → Gets or sets the text content of a node.
- `style` → Allows us to manipulate inline CSS styles.

Example:

```javascript
const heading = document.querySelector("h1");

heading.innerText = "Hello React";

heading.className = "title";
```

Here, JavaScript accesses the DOM and modifies the corresponding HTML element.

**In simple words:** The DOM acts as a bridge between HTML and JavaScript, allowing JavaScript to access, read and modify webpage elements.

---

## 2. The Problem and the Solution

### Is manipulating the DOM expensive?

DOM manipulation can be expensive, particularly when updates cause the browser to perform layout calculations and repainting.

Imagine a webpage containing 10,000 elements.

You want to change only one small piece of text.

```html
<div>
    <h1>Hello</h1>
    <p>Welcome</p>
</div>
```

Suppose you want to change `Hello` to `Hi`.

JavaScript can directly update that particular DOM node:

```javascript
document.querySelector("h1").innerText = "Hi";
```

Notice that the browser does not reload the entire page.

However, in complex applications, manually managing DOM updates and keeping the UI synchronized with application data can become difficult.

This is where React helps.

---

## 3. Virtual DOM

The Virtual DOM is a lightweight, in-memory representation of the UI that React uses to determine what needs to change in the actual DOM.

Instead of manually manipulating DOM elements whenever application data changes, React manages UI updates through its rendering and reconciliation process.

### Example

Consider the following initial UI:

```jsx
function App() {
    return (
        <div>
            <h1>Hello</h1>
            <p>Welcome</p>
        </div>
    );
}
```

React creates an internal representation of this UI.

Now imagine the heading changes from `Hello` to `Hi`.

The updated UI becomes:

```jsx
function App() {
    return (
        <div>
            <h1>Hi</h1>
            <p>Welcome</p>
        </div>
    );
}
```

React compares the previous and updated UI representations.

### Previous representation vs Updated representation

```text
OLD TREE                 NEW TREE

div                      div
├── h1                   ├── h1
│   └── Hello            │   └── Hi  <-- Changed
│                        │
└── p                    └── p
    └── Welcome              └── Welcome
                                 ^
                              Unchanged
```

React determines that:

- The `div` is unchanged.
- The `h1` element is unchanged in type, but its text content changed.
- The `p` element and its content are unchanged.

Therefore, React can update only the necessary text in the actual DOM rather than replacing the entire `div` structure.

**Important:** React does not guarantee that it will always make the fewest possible DOM operations. It uses heuristics to efficiently determine updates.

---

## 4. Diffing Algorithm

The Diffing Algorithm is the mechanism React uses to compare the previous rendered tree with the new rendered tree.

Its purpose is to identify the differences between the two trees.

For example:

```text
OLD TREE                 NEW TREE

div                      div
├── h1                   ├── h1
│   └── Hello            │   └── Hi
│                        │
└── p                    └── p
    └── Welcome              └── Welcome
```

React identifies the changed text and prepares the necessary update.

### Important points:

1. React compares the previous and new rendered trees.
2. It identifies which parts of the UI have changed.
3. It determines the necessary updates.
4. It applies the required DOM changes during the commit phase.

**Remember:** The Diffing Algorithm is a part of React's reconciliation process.

---

## 5. Reconciliation

Reconciliation is the process through which React updates the UI when the component's state or props change.

React compares the previous rendered tree with the new rendered tree and determines what changes are required.

It uses the Diffing Algorithm as part of this process.

### Example using useState

```jsx
import { useState } from "react";

function App() {

    const [count, setCount] = useState(0);

    return (
        <div>
            <h1>Counter Application</h1>

            <p>Count: {count}</p>

            <button onClick={() => setCount(count + 1)}>
                Increment
            </button>
        </div>
    );
}

export default App;
```

### What happens when the user clicks Increment?

1. Initially, `count = 0`.
2. User clicks the Increment button.
3. `setCount()` updates the state to `1`.
4. React schedules a re-render of the component.
5. React calculates the new UI representation.
6. Reconciliation determines what changed.
7. React commits the necessary DOM update.

In this example, the displayed count changes from `0` to `1`.

The heading and button do not need to be recreated.

---

## 6. Difference Between Virtual DOM, Diffing and Reconciliation

| Concept | Meaning |
|---|---|
| Real DOM | Browser's actual representation of the HTML document. |
| Virtual DOM | Lightweight in-memory representation of the UI. |
| Diffing | Comparing the previous and new rendered trees. |
| Reconciliation | Process of determining how the UI should be updated based on the differences. |

### How they work together

```text
State / Props Change
        |
        v
React renders the component again
        |
        v
New UI representation is created
        |
        v
Reconciliation
        |
        v
Diffing identifies the differences
        |
        v
React determines necessary updates
        |
        v
Commit Phase
        |
        v
Actual DOM gets updated
```

---

## 7. Interview-ready explanation

If an interviewer asks:

**What is the Virtual DOM, and why does React use it?**

You can explain:

"The Virtual DOM is a lightweight, in-memory representation of the actual DOM.

Whenever a component's state or props change, React renders the component again and creates a new UI representation.

React then compares the previous and new representations using its reconciliation process and determines which changes are required.

Finally, React commits those changes to the actual DOM instead of requiring developers to manually manipulate DOM elements.

This makes UI development more predictable and helps React efficiently manage updates."

---

## 8. Quick Revision

- **DOM:** Browser's representation of an HTML document as a tree of objects.
- **Virtual DOM:** React's lightweight, in-memory representation of the UI.
- **Diffing Algorithm:** Compares previous and new rendered trees to identify differences.
- **Reconciliation:** Determines the updates needed to bring the UI in sync with the latest state and props.
- **Commit Phase:** Applies the required changes to the actual DOM.

**Golden rule:** State changes → Re-render → Reconciliation → Commit → DOM Update.