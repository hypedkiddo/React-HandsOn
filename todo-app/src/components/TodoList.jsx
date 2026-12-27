import React from 'react'

export default function TodoList({ todos, deleteTodo }){
  
        {/* //So whenever there is Javascript in React use {} */}
        {/* The key helps React identify elements across renders so it can reconcile changes efficiently and correctly */}

       return (
    <div>
      {todos.map((todo) => (
        <div>
        <h3 key={todo.id}>{todo.title}</h3>
        <button onClick={()=>deleteTodo(todo.id)}>Delete todo</button>
        </div>
      ))}
    </div>
  );
}
