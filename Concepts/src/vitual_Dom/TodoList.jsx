import  {  useState } from 'react';

export default function TodoList() {
    const [todos, setTodos] = useState([{ id: 1, text: 'Buy milk' }, { id: 2, text: 'Write blog post' }]);

    const addTodo = () => {
        const newTodo = { id: todos.length + 1, text: 'New task' };
        setTodos([...todos, newTodo]);
    };

    return (
        <div>
            <ul>
                {todos.map(todo => <li key={todo.id}>{todo.text}</li>)}
            </ul>
            <button onClick={addTodo}>Add Todo</button>
        </div>
    );
}

// RECONCILIATION
// │
// ├── Render new UI
// │
// ├── Compare old vs new
// │       │
// │       └── Diffing
// │
// ├── Use keys/type/etc. to identify elements
// │
// └── Determine required DOM changes


// Here we can see that ,Recouncilation is the entire process but diffing algorithm is the part of the process

// A Concise representation of recouncilation is

    // Previous Virtual DOM
    //     +
    // New Virtual DOM
    //     ↓
    //  Compare
    //     ↓
    // Determine changes
    //     ↓
    // Update Real DOM

//When a state update causes a component to render,React creates a new UI representaion of that component and when it does that


// Old UI representation     New UI representation
//         │                         │
//         └───────── Compare ───────┘
//                     ↓
//              "h1 text changed"
//                     ↓
//               Update Real DOM
//                     ↓
//                   <h1>1</h1>


