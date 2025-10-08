import DesignSystemDemo from './components/DesignSystemDemo';
import { ThemeProvider } from './contexts/ThemeProvider';

const App = () => {
  return (
    <ThemeProvider>
      <DesignSystemDemo />
    </ThemeProvider>
  );
};

export default App;
