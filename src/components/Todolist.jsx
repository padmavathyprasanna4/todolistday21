import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addTodo,
  deleteTodo,
  toggleComplete,
  clearCompleted,
} from "../features/TodolistSlice";

export default function Todolist() {
  const [text, setText] = useState("");
  const todos = useSelector((state) => state.todos.items);
  const dispatch = useDispatch();

  const handleAdd = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    dispatch(addTodo(text));
    setText("");
  };

  return (
    <div style={{ padding: 24, maxWidth: 520, margin: "40px auto", fontFamily: "Arial" }}>
      <h1>Redux Todo List</h1>

      <form onSubmit={handleAdd} style={{ display: "flex", gap: 10, marginTop: 12 }}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter a task..."
          style={{
            flex: 1,
            padding: "10px 12px",
            borderRadius: 8,
            border: "1px solid #ccc",
          }}
        />
        <button type="submit" style={btnStyle}>
          Add
        </button>
      </form>

      <div style={{ marginTop: 18 }}>
        {todos.length === 0 ? (
          <p style={{ color: "#666" }}>No tasks yet. Add one above.</p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {todos.map((todo) => (
              <li
                key={todo.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 12,
                  padding: "10px 12px",
                  border: "1px solid #ddd",
                  borderRadius: 10,
                  marginBottom: 10,
                }}
              >
                <label style={{ display: "flex", alignItems: "center", gap: 10, flex: 1 }}>
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => dispatch(toggleComplete(todo.id))}
                  />
                  <span
                    style={{
                      textDecoration: todo.completed ? "line-through" : "none",
                      color: todo.completed ? "#777" : "#111",
                      wordBreak: "break-word",
                    }}
                  >
                    {todo.text}
                  </span>
                </label>

                <button
                  onClick={() => dispatch(deleteTodo(todo.id))}
                  style={{ ...btnStyle, borderColor: "#f2b8b5" }}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
        <button onClick={() => dispatch(clearCompleted())} style={btnStyle}>
          Clear Completed
        </button>
        <div style={{ marginLeft: "auto", color: "#555", alignSelf: "center" }}>
          Total: {todos.length} | Done: {todos.filter((t) => t.completed).length}
        </div>
      </div>
    </div>
  );
}

const btnStyle = {
  padding: "10px 12px",
  borderRadius: 8,
  border: "1px solid #ccc",
  background: "white",
  cursor: "pointer",
};
