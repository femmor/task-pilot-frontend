import { Header } from './components';
import { useTheme } from './hooks/useTheme';

const App = () => {
  const { isDarkMode } = useTheme();

  return (
    <div className="min-h-screen" data-theme={isDarkMode ? 'dark' : 'light'}>
      <Header />
    </div>
  );
};

export default App;
