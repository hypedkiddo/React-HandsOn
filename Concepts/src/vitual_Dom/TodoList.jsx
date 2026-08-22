import  { useState } from 'react';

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