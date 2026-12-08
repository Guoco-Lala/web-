import { useState } from 'react';
import {
  addTodo as appendTodo,
  deleteTodo,
  toggleTodo as toggleTodoById,
  type Todo
} from '../todo';

export function useTodos(initialTodos: Todo[] | (() => Todo[])) {
  const [todos, setTodos] = useState<Todo[]>(initialTodos);

  function addTodo(text: string) {
    setTodos((currentTodos) => {
      const id =
        currentTodos.reduce((max, todo) => Math.max(max, todo.id), 0) + 1;
      return Number.isSafeInteger(id)
        ? appendTodo(currentTodos, text, id)
        : currentTodos;
    });
  }

  function toggleTodo(id: number) {
    setTodos((currentTodos) => toggleTodoById(currentTodos, id));
  }

  function removeTodo(id: number) {
    setTodos((currentTodos) => deleteTodo(currentTodos, id));
  }

  function editTodo(id: number, text: string) {
    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === id ? { ...todo, text: text.trim() } : todo
      )
    );
  }

  return { todos, addTodo, toggleTodo, removeTodo, editTodo };
}
