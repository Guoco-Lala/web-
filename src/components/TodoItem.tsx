import { memo } from 'react';
import type { Todo } from '../todo';
import { useTheme } from '../context/ThemeContext';

export interface TodoItemProps {
  todo: Todo;
  onToggle: (id: number) => void;
  onEdit: (id: number, text: string) => void;
  onDelete: (id: number) => void;
}

function TodoItem({ todo, onToggle, onEdit, onDelete }: TodoItemProps) {
  if (import.meta.env.DEV) {
    console.log(`[TodoItem render] id=${todo.id}`);
  }

  const { theme } = useTheme();

  function handleEdit() {
    const editedText = window.prompt('修改任务', todo.text);
    if (editedText === null || editedText.trim() === '') return;
    onEdit(todo.id, editedText);
  }

  return (
    <li
      className={`todo-item theme-${theme}${todo.completed ? ' is-completed' : ''}`}
    >
      <button
        className="todo-toggle"
        type="button"
        aria-pressed={todo.completed}
        aria-label={`${todo.completed ? '取消完成' : '标记完成'}：${todo.text}`}
        onClick={() => onToggle(todo.id)}
      >
        {todo.completed ? '取消完成' : '标记完成'}
      </button>
      <span className="todo-text">{todo.text}</span>
      <button
        className="todo-edit"
        type="button"
        aria-label={`编辑：${todo.text}`}
        onClick={handleEdit}
      >
        编辑
      </button>
      <button
        className="todo-remove"
        type="button"
        aria-label={`删除：${todo.text}`}
        onClick={() => onDelete(todo.id)}
      >
        删除
      </button>
    </li>
  );
}

export default memo(TodoItem);
