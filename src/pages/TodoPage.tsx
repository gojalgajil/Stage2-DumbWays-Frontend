import { useState } from "react";
import type { Todo } from "../utils/types";

export default function TodoPage() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: "Belajar React", completed: false },
    { id: 2, text: "Ngerjain tugas", completed: true },
  ]);

  const toggleTodo = (id: number) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  return (
    <div>
      <h1>To-Do List</h1>

      {todos.map(todo => (
        <div
          key={todo.id}
          onClick={() => toggleTodo(todo.id)}
          style={{
            cursor: "pointer",
            // ✅ Conditional rendering untuk style
            textDecoration: todo.completed ? "line-through" : "none",
            color: todo.completed ? "gray" : "black",
          }}
        >
          {todo.text}
        </div>
      ))}
    </div>
  );
}
