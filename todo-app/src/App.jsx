import { useState } from "react";
import "./App.css";
import TodoList from "./components/TodoList";
import TodoForm from "./components/TodoForm";


function App() {
  const [todos, setTodos] = useState([
    {
      id: 1,
      title: "Learn React",
      completed: false,
    },
    {
      id: 2,
      title: "Learn Node",
      completed: false,
    },
    {
      id: 3,
      title: "Learn Java",
      completed: false,
    },
  ]);

  function addTodo (title){

    //Recieves title as a prop form TodoForm component
    const newid=crypto.randomUUID(); //Creating an new id for our component
    
    const newItem={
      id:newid,
      title:title,
      completed:false
    }

  setTodos((prevTodos) => [...prevTodos, newItem]);
  }

  function deleteTodo(id) {
    // Your logic here
    const updatedTodos=todos.filter(
      (todo)=>todo.id!==id
    )

    setTodos(updatedTodos);
  }

  return (
    <>
      <TodoForm addTodo={addTodo} />

      <TodoList todos={todos} deleteTodo={deleteTodo} />
    </>
  );
}

export default App;
