import { useState } from "react";

export default function TodoList() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);

  const addTodo = () => {
    if (!todo.trim()) {
      alert("Enter valid todo");
      return;
    }
    setTodos([...todos, { text: todo, done: false }]);
    setTodo("");
  };

  const toggleTodo = (i) => {
    const updated = [...todos];
    updated[i].done = !updated[i].done;
    setTodos(updated);
  };

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-xl font-bold mb-3">Todo List</h2>

      <div className="flex gap-2 mb-3">
        <input
          className="flex-1 border p-2 rounded"
          placeholder="Add todo"
          value={todo}
          onChange={(e) => setTodo(e.target.value)}
        />
        <button
          onClick={addTodo}
          className="bg-green-500 text-white px-4 rounded"
        >
          Add
        </button>
      </div>

      {todos.map((t, i) => (
        <div key={i} className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={t.done}
            onChange={() => toggleTodo(i)}
          />
          <span className={t.done ? "line-through" : ""}>{t.text}</span>
        </div>
      ))}
    </div>
  );
}