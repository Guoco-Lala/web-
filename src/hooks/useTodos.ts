import { useCallback, useState } from 'react';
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

  const toggleTodo = useCallback(
    (id: number) => {
      setTodos((currentTodos) => toggleTodoById(currentTodos, id));
    },
    [setTodos]
  );

  const removeTodo = useCallback(
    (id: number) => {
      setTodos((currentTodos) => deleteTodo(currentTodos, id));
    },
    [setTodos]
  );

  const editTodo = useCallback(
    (id: number, text: string) => {
      setTodos((currentTodos) =>
        currentTodos.map((todo) =>
          todo.id === id ? { ...todo, text: text.trim() } : todo
        )
      );
    },
    [setTodos]
  );

  return { todos, addTodo, toggleTodo, removeTodo, editTodo };
}
