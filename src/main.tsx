import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { ThemeProvider } from './context/ThemeContext';

const appElement = document.querySelector('#app');

if (!appElement) {
  throw new Error('Todo 初始化失败：找不到 #app 容器。');
}

createRoot(appElement).render(
  <StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>
);
