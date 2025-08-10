import { useState, useEffect, useCallback } from "react";
import dayjs, { Dayjs } from "dayjs";

export interface Todo {
  id: number;
  text: string;
  completed: boolean;
  date: Dayjs;
}

const STORAGE_KEY = "todos";

function parseTodos(raw: any): Todo[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(
      t => typeof t.id === "number" && typeof t.text === "string" && typeof t.completed === "boolean" && typeof t.date === "string"
    )
    .map(t => ({ ...t, date: dayjs(t.date) }))
    .sort((a, b) => a.date.valueOf() - b.date.valueOf());
}

export function useTodosStorage() {
  const [todos, setTodos] = useState<Todo[]>([]);

  // Загрузка из localStorage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setTodos(parseTodos(JSON.parse(saved)));
      } catch {}
    }
  }, []);

  // Сохранение в localStorage
  useEffect(() => {
    const handler = setTimeout(() => {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(
          todos.map(t => ({ ...t, date: t.date.toISOString() }))
        )
      );
    }, 300);
    return () => clearTimeout(handler);
  }, [todos]);

  // Добавить задачу
  const addTodo = useCallback((text: string, date: Dayjs) => {
    setTodos(prev =>
      [...prev, { id: Date.now(), text, completed: false, date }].sort((a, b) => a.date.valueOf() - b.date.valueOf())
    );
  }, []);

  // Редактировать задачу
  const updateTodo = useCallback((id: number, text: string, date: Dayjs) => {
    setTodos(prev =>
      prev.map(t => (t.id === id ? { ...t, text, date } : t)).sort((a, b) => a.date.valueOf() - b.date.valueOf())
    );
  }, []);

  // Переключить completed
  const toggleTodo = useCallback((id: number) => {
    setTodos(prev => prev.map(t => (t.id === id ? { ...t, completed: !t.completed } : t)));
  }, []);

  // Удалить задачу
  const deleteTodo = useCallback((id: number) => {
    setTodos(prev => prev.filter(t => t.id !== id));
  }, []);

  return { todos, addTodo, updateTodo, toggleTodo, deleteTodo };
}
