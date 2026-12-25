import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { IndexPage } from './pages/Index';

const THEME_STORAGE_KEY = 'yn_portfolio_theme';

export default function App() {
  useEffect(() => {
    document.documentElement.classList.remove('dark');
    try {
      window.localStorage.removeItem(THEME_STORAGE_KEY);
    } catch {
      // Ignore storage failures in restricted contexts.
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <IndexPage />
    </MotionConfig>
  );
}
