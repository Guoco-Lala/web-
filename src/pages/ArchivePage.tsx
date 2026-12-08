import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import TodoForm from '../components/TodoForm';
import TodoList from '../components/TodoList';
import { useTheme } from '../context/ThemeContext';
import { useTodos } from '../hooks/useTodos';

export default function ArchivePage() {
  const { theme } = useTheme();
  const { todos, addTodo, toggleTodo, removeTodo, editTodo } = useTodos([]);
  const [text, setText] = useState('');

  function handleAdd(): boolean {
    if (text.trim() === '') return false;
    addTodo(text);
    return true;
  }

  function handleEdit(id: number) {
    const todo = todos.find((item) => item.id === id);
    if (!todo) return;
    const editedText = window.prompt('修改任务', todo.text);
    if (editedText === null || editedText.trim() === '') return;
    editTodo(id, editedText);
  }

  return (
    <main className="todo-page" data-theme={theme}>
      <section className="todo-panel" aria-labelledby="page-title">
        <nav className="page-nav" aria-label="站内导航">
          <NavLink to="/" end>
            首页
          </NavLink>
          <NavLink to="/todos" end>
            Todo 列表
          </NavLink>
          <NavLink to="/archive" end>
            Archive 演示
          </NavLink>
        </nav>
        <h1 id="page-title">Archive 演示</h1>
        <p>演示独立的任务列表。离开页面后，本页任务会清空。</p>
        <TodoForm text={text} onTextChange={setText} onAdd={handleAdd} />
        <TodoList
          todos={todos}
          onToggle={toggleTodo}
          onEdit={handleEdit}
          onDelete={removeTodo}
        />
      </section>
    </main>
  );
}
