"use client";

import { FormEvent, useEffect, useState } from "react";

type Todo = {
  id: string;
  text: string;
  done: boolean;
};

const STORAGE_KEY = "simple-todos";

export default function TodoPage() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [text, setText] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Todo[];
        if (Array.isArray(parsed)) setTodos(parsed);
      }
    } catch {
      // Keep an empty list if storage is unreadable.
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [ready, todos]);

  function addTodo(event: FormEvent) {
    event.preventDefault();
    const next = text.trim();
    if (!next) return;
    setTodos((current) => [
      { id: crypto.randomUUID(), text: next, done: false },
      ...current,
    ]);
    setText("");
  }

  function toggle(id: string) {
    setTodos((current) =>
      current.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo,
      ),
    );
  }

  function remove(id: string) {
    setTodos((current) => current.filter((todo) => todo.id !== id));
  }

  const remaining = todos.filter((todo) => !todo.done).length;

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col px-6 py-16">
      <h1 className="font-serif text-4xl tracking-tight">To-do</h1>
      <p className="mt-2 text-muted">
        {ready
          ? remaining === 0
            ? "Nothing left to do."
            : `${remaining} left`
          : "Loading…"}
      </p>

      <form onSubmit={addTodo} className="mt-8 flex gap-2">
        <input
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="What needs doing?"
          aria-label="New to-do"
          className="min-w-0 flex-1 rounded-xl border border-line bg-card px-4 py-3 outline-none"
        />
        <button
          type="submit"
          className="rounded-xl bg-ink px-4 py-3 text-paper"
        >
          Add
        </button>
      </form>

      <ul className="mt-6 flex flex-col gap-2">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className="flex items-center gap-3 rounded-xl border border-line bg-card px-4 py-3"
          >
            <input
              type="checkbox"
              checked={todo.done}
              onChange={() => toggle(todo.id)}
              aria-label={`Mark “${todo.text}” ${todo.done ? "not done" : "done"}`}
              className="size-4 accent-emerald"
            />
            <span
              className={
                todo.done ? "min-w-0 flex-1 text-muted line-through" : "min-w-0 flex-1"
              }
            >
              {todo.text}
            </span>
            <button
              type="button"
              onClick={() => remove(todo.id)}
              aria-label={`Delete “${todo.text}”`}
              className="text-sm text-muted"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}
