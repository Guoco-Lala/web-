import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

export default function HomePage() {
  const { theme } = useTheme();

  return (
    <main className="todo-page" data-theme={theme}>
      <section className="todo-panel" aria-labelledby="page-title">
        <h1 id="page-title">Todo 项目首页</h1>
        <p>在这里记录、编辑和筛选待办事项，任务会自动保存在当前浏览器中。</p>
        <nav className="page-nav" aria-label="站内导航">
          <Link to="/todos">进入 Todo 列表</Link>
          <Link to="/archive">Archive 演示</Link>
        </nav>
      </section>
    </main>
  );
}
