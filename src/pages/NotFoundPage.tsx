import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

export default function NotFoundPage() {
  const { theme } = useTheme();

  return (
    <main className="todo-page" data-theme={theme}>
      <section className="todo-panel" aria-labelledby="page-title">
        <h1 id="page-title">404：页面不存在</h1>
        <nav className="page-nav" aria-label="站内导航">
          <Link to="/">返回首页</Link>
          <Link to="/todos">进入 Todo 列表</Link>
        </nav>
      </section>
    </main>
  );
}
