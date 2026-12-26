import { useState } from "react";

export default function TodoForm({ addTodo }) {

  const [title, setTitle] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim()) return;

    addTodo(title);

    setTitle("");
  }

  return (
    <form onSubmit={handleSubmit}>

      <input
        placeholder="Enter your new task"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button type="submit">
        Add your new task
      </button>

    </form>
  );
}